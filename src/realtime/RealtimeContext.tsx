import React, { createContext, useContext, useEffect, useState } from 'react';
import Pusher from './PusherClient';
import { useQueryClient } from '@tanstack/react-query';
import { PUSHER_CONFIG } from '@/constants/config';
import { resolveApiBaseUrl } from '@/src/api/client';
import { useAuth } from '@/src/context/AuthContext';

interface RealtimeContextValue {
    /** Null when Pusher keys are not configured: callers fall back to polling. */
    pusher: Pusher | null;
    connected: boolean;
}

const RealtimeContext = createContext<RealtimeContextValue>({ pusher: null, connected: false });

export const conversationChannel = (conversationId: string) => `private-conversation-${conversationId}`;
export const userChannel = (userId: string) => `private-user-${userId}`;

export function RealtimeProvider({ children }: { children: React.ReactNode }) {
    const { token, user } = useAuth();
    const queryClient = useQueryClient();
    const [pusher, setPusher] = useState<Pusher | null>(null);
    const [connected, setConnected] = useState(false);

    const userId = user?.id;
    const enabled = Boolean(token && userId && PUSHER_CONFIG.key);

    useEffect(() => {
        if (!enabled || !token || !userId) return;

        let cancelled = false;
        let client: Pusher | null = null;

        (async () => {
            const base = await resolveApiBaseUrl();
            if (cancelled) return;

            client = new Pusher(PUSHER_CONFIG.key, {
                cluster: PUSHER_CONFIG.cluster,
                channelAuthorization: {
                    endpoint: `${base}/pusher/auth`,
                    transport: 'ajax',
                    headers: { Authorization: `Bearer ${token}` },
                },
            });

            client.connection.bind('state_change', (states: { current: string }) => {
                setConnected(states.current === 'connected');
            });

            // Per-user channel keeps the conversation list and unread badges fresh.
            const own = client.subscribe(userChannel(userId));
            own.bind('conversation-updated', () => {
                queryClient.invalidateQueries({ queryKey: ['conversations'] });
            });

            setPusher(client);
        })();

        return () => {
            cancelled = true;
            setConnected(false);
            setPusher(null);
            if (client) {
                client.unsubscribe(userChannel(userId));
                client.disconnect();
            }
        };
    }, [enabled, token, userId, queryClient]);

    return <RealtimeContext.Provider value={{ pusher: enabled ? pusher : null, connected: enabled && connected }}>{children}</RealtimeContext.Provider>;
}

export const useRealtime = () => useContext(RealtimeContext);
