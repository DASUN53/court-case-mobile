import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { ChatMessage, ConversationInfo, PickedFile, messagesApi } from '@/src/api/messages';
import { useAuth } from '@/src/context/AuthContext';
import { conversationChannel, useRealtime } from '@/src/realtime/RealtimeContext';

export type ThreadMessage = ChatMessage & { localStatus?: 'sending' | 'failed' };

type Draft = { content: string; files: PickedFile[] };

const PAGE = 50;
const POLL_MS = 5000;

function merge(prev: ThreadMessage[], incoming: ThreadMessage[]): ThreadMessage[] {
    const map = new Map<string, ThreadMessage>();
    for (const m of prev) map.set(m.id, m);
    for (const m of incoming) map.set(m.id, { ...map.get(m.id), ...m });
    return Array.from(map.values()).sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
}

export function useThread(conversationId: string | null) {
    const { user } = useAuth();
    const { pusher, connected } = useRealtime();
    const queryClient = useQueryClient();
    const meId = user?.id ?? '';

    const [info, setInfo] = useState<ConversationInfo | null>(null);
    const [messages, setMessages] = useState<ThreadMessage[]>([]);
    const [loading, setLoading] = useState(Boolean(conversationId));
    const [error, setError] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState(false);
    const [typingName, setTypingName] = useState<string | null>(null);

    const drafts = useRef(new Map<string, Draft>());
    const pendingSends = useRef(0);
    const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const typingSentAt = useRef(0);
    const typingClear = useRef<ReturnType<typeof setTimeout> | null>(null);
    const readInFlight = useRef(false);
    const messagesRef = useRef<ThreadMessage[]>([]);
    messagesRef.current = messages;

    const refreshConversations = useCallback(
        () => queryClient.invalidateQueries({ queryKey: ['conversations'] }),
        [queryClient]
    );

    const markReadIfNeeded = useCallback(async () => {
        if (!conversationId || readInFlight.current) return;
        const unread = messagesRef.current.some((m) => m.senderId !== meId && !m.isRead && !m.localStatus);
        if (!unread) return;
        readInFlight.current = true;
        try {
            await messagesApi.markRead(conversationId);
            setMessages((prev) => prev.map((m) => (m.senderId !== meId ? { ...m, isRead: true } : m)));
            refreshConversations();
        } catch {
            // Non-critical; retried on the next incoming message.
        } finally {
            readInFlight.current = false;
        }
    }, [conversationId, meId, refreshConversations]);

    // Initial load
    useEffect(() => {
        // Consumers key this hook's component by conversationId, so state starts clean for each thread.
        if (!conversationId) return;

        let cancelled = false;
        messagesApi
            .getMessages(conversationId, { limit: PAGE })
            .then((res) => {
                if (cancelled) return;
                setInfo(res.conversation);
                setMessages(res.messages);
                setHasMore(res.hasMore);
            })
            .catch((e: Error) => !cancelled && setError(e.message))
            .finally(() => !cancelled && setLoading(false));
        return () => {
            cancelled = true;
        };
    }, [conversationId]);

    // Mark the other party's messages as read whenever new ones arrive while the thread is open.
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- syncs read state with the server
        if (messages.length > 0) markReadIfNeeded();
    }, [messages, markReadIfNeeded]);

    // Realtime subscription
    useEffect(() => {
        if (!pusher || !conversationId) return;
        const channel = pusher.subscribe(conversationChannel(conversationId));

        channel.bind('new-message', (evt: ChatMessage & { createdAtIso?: string }) => {
            if (evt.senderId === meId && pendingSends.current > 0) return; // HTTP response will deliver it
            const msg: ThreadMessage = {
                id: evt.id,
                conversationId: evt.conversationId,
                senderId: evt.senderId,
                senderName: evt.senderName,
                senderRole: evt.senderRole,
                content: evt.content,
                createdAt: evt.createdAtIso ?? new Date().toISOString(),
                isRead: false,
                readAt: null,
                attachments: evt.attachments ?? [],
            };
            setMessages((prev) => merge(prev, [msg]));
            if (evt.senderId !== meId) setTypingName(null);
            refreshConversations();
        });

        channel.bind('messages-read', (evt: { readerId: string; readAt: string }) => {
            if (evt.readerId === meId) return;
            setMessages((prev) =>
                prev.map((m) => (m.senderId === meId && !m.isRead ? { ...m, isRead: true, readAt: evt.readAt } : m))
            );
        });

        channel.bind('typing', (evt: { userId: string; name: string; isTyping: boolean }) => {
            if (evt.userId === meId) return;
            if (typingClear.current) clearTimeout(typingClear.current);
            if (evt.isTyping) {
                setTypingName(evt.name);
                typingClear.current = setTimeout(() => setTypingName(null), 5000);
            } else {
                setTypingName(null);
            }
        });

        return () => {
            channel.unbind_all();
            pusher.unsubscribe(conversationChannel(conversationId));
            if (typingClear.current) clearTimeout(typingClear.current);
        };
    }, [pusher, conversationId, meId, refreshConversations]);

    // Polling fallback (Pusher not configured, or offline) and catch-up when the app returns to foreground.
    useEffect(() => {
        if (!conversationId) return;

        const poll = async () => {
            const real = messagesRef.current.filter((m) => !m.localStatus);
            const last = real[real.length - 1];
            try {
                const res = await messagesApi.getMessages(
                    conversationId,
                    last ? { after: last.createdAt } : { limit: PAGE }
                );
                if (res.messages.length > 0) {
                    setMessages((prev) => merge(prev, res.messages));
                    refreshConversations();
                }
            } catch {
                // keep polling quietly
            }
        };

        const timer = !connected ? setInterval(poll, POLL_MS) : null;
        const sub = AppState.addEventListener('change', (state) => {
            if (state === 'active') poll();
        });
        return () => {
            if (timer) clearInterval(timer);
            sub.remove();
        };
    }, [conversationId, connected, refreshConversations]);

    const loadOlder = useCallback(async () => {
        if (!conversationId || !hasMore) return;
        const first = messagesRef.current.find((m) => !m.localStatus);
        if (!first) return;
        try {
            const res = await messagesApi.getMessages(conversationId, { before: first.createdAt, limit: PAGE });
            setMessages((prev) => merge(prev, res.messages));
            setHasMore(res.hasMore);
        } catch {
            // ignore; user can scroll again
        }
    }, [conversationId, hasMore]);

    const deliver = useCallback(
        async (tempId: string, draft: Draft) => {
            if (!conversationId) return;
            pendingSends.current += 1;
            setMessages((prev) => prev.map((m) => (m.id === tempId ? { ...m, localStatus: 'sending' } : m)));
            try {
                const uploaded = [];
                for (const f of draft.files) {
                    uploaded.push(await messagesApi.uploadAttachment(conversationId, f));
                }
                const sent = await messagesApi.send(conversationId, draft.content, uploaded);
                drafts.current.delete(tempId);
                setMessages((prev) => merge(prev.filter((m) => m.id !== tempId), [sent]));
                refreshConversations();
            } catch {
                setMessages((prev) => prev.map((m) => (m.id === tempId ? { ...m, localStatus: 'failed' } : m)));
            } finally {
                pendingSends.current -= 1;
            }
        },
        [conversationId, refreshConversations]
    );

    const send = useCallback(
        (content: string, files: PickedFile[] = []) => {
            const text = content.trim();
            if (!conversationId || (!text && files.length === 0)) return;
            const tempId = `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
            const draft: Draft = { content: text, files };
            drafts.current.set(tempId, draft);
            const optimistic: ThreadMessage = {
                id: tempId,
                conversationId,
                senderId: meId,
                senderName: user?.full_name ?? 'You',
                senderRole: user?.user_type === 'CLIENT' ? 'CLIENT' : 'LAWYER',
                content: text,
                createdAt: new Date().toISOString(),
                isRead: false,
                readAt: null,
                attachments: files.map((f, i) => ({
                    id: `${tempId}-${i}`,
                    fileName: f.name,
                    fileType: f.mimeType,
                    fileSize: f.size ?? null,
                })),
                localStatus: 'sending',
            };
            setMessages((prev) => merge(prev, [optimistic]));
            stopTyping();
            deliver(tempId, draft);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [conversationId, meId, user?.full_name, user?.user_type, deliver]
    );

    const retry = useCallback(
        (tempId: string) => {
            const draft = drafts.current.get(tempId);
            if (draft) deliver(tempId, draft);
        },
        [deliver]
    );

    function stopTyping() {
        if (typingTimer.current) clearTimeout(typingTimer.current);
        typingTimer.current = null;
        if (typingSentAt.current && conversationId) {
            typingSentAt.current = 0;
            messagesApi.setTyping(conversationId, false).catch(() => {});
        }
    }

    /** Call on every keystroke: sends a throttled "typing" signal and a trailing "stopped" signal. */
    const notifyTyping = useCallback(
        (text: string) => {
            if (!conversationId || !pusher) return;
            if (!text) {
                stopTyping();
                return;
            }
            const now = Date.now();
            if (now - typingSentAt.current > 3000) {
                typingSentAt.current = now;
                messagesApi.setTyping(conversationId, true).catch(() => {});
            }
            if (typingTimer.current) clearTimeout(typingTimer.current);
            typingTimer.current = setTimeout(stopTyping, 2500);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [conversationId, pusher]
    );

    useEffect(() => () => stopTyping(), []); // eslint-disable-line react-hooks/exhaustive-deps

    return useMemo(
        () => ({ info, messages, loading, error, hasMore, typingName, send, retry, loadOlder, notifyTyping, meId }),
        [info, messages, loading, error, hasMore, typingName, send, retry, loadOlder, notifyTyping, meId]
    );
}
