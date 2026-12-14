import { fetch as streamFetch } from 'expo/fetch';
import { apiClient, resolveApiBaseUrl } from './client';
import { STORAGE_KEYS } from '@/constants/config';
import { getStorageItem } from '@/src/utils/storage';

export type AiAction = 'chat' | 'case_summary' | 'document_summary';
export type AiLanguage = 'auto' | 'en' | 'si' | 'ta';

export interface AiCase {
    id: string;
    caseNumber: string;
    title: string;
    status: string;
    judicialStage: string | null;
}

export interface AiDocument {
    id: string;
    name: string;
}

export interface AiStoredMessage {
    id: number | string;
    role: 'user' | 'assistant';
    content: string;
    refused: boolean;
}

export interface StreamHandlers {
    onStatus?: (message: string) => void;
    onToken: (text: string) => void;
    onDone?: (info: { refused: boolean; intent: string | null; caseNumber: string | null }) => void;
    onError?: (message: string) => void;
}

export const aiApi = {
    listCases: async (): Promise<AiCase[]> => {
        const { data } = await apiClient.get<{ success: boolean; cases: AiCase[] }>('/ai/cases');
        return data.cases ?? [];
    },

    latestConversation: async (): Promise<{ conversationId: string | null; messages: AiStoredMessage[] }> => {
        const { data } = await apiClient.get<{ success: boolean; conversationId: string | null; messages: AiStoredMessage[] }>(
            '/ai/conversations'
        );
        return { conversationId: data.conversationId, messages: data.messages ?? [] };
    },

    caseDocuments: async (caseId: string): Promise<AiDocument[]> => {
        const { data } = await apiClient.get<{ success: boolean; documents: AiDocument[] }>(
            `/ai/cases/${encodeURIComponent(caseId)}/context`
        );
        return (data.documents ?? []).map((d) => ({ id: d.id, name: d.name }));
    },

    /**
     * Streams an answer from /api/ai/chat (server-sent events). Returns the conversation id
     * (new or existing) so follow-up questions continue the same conversation.
     */
    streamChat: async (
        body: {
            message: string;
            action: AiAction;
            language: AiLanguage;
            caseId?: string;
            documentId?: string;
            conversationId?: string | null;
        },
        handlers: StreamHandlers,
        signal?: AbortSignal
    ): Promise<string | null> => {
        const [base, token] = await Promise.all([resolveApiBaseUrl(), getStorageItem(STORAGE_KEYS.AUTH_TOKEN)]);

        const res = await streamFetch(`${base}/ai/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'text/event-stream',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify({
                message: body.message,
                action: body.action,
                language: body.language,
                caseId: body.caseId || undefined,
                documentId: body.action === 'document_summary' && body.documentId ? body.documentId : undefined,
                conversationId: body.conversationId || undefined,
            }),
            signal,
        });

        if (!res.ok || !res.body) {
            const err = (await res.json().catch(() => null)) as { error?: string } | null;
            handlers.onError?.(err?.error || 'The AI assistant is unavailable right now.');
            return null;
        }

        const conversationId = res.headers.get('X-Conversation-Id');
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        const handleFrame = (frame: string) => {
            const line = frame.split('\n').find((l) => l.startsWith('data: '));
            if (!line) return;
            try {
                const evt = JSON.parse(line.slice(6));
                if (evt.type === 'status') handlers.onStatus?.(evt.message);
                else if (evt.type === 'token') handlers.onToken(evt.text);
                else if (evt.type === 'done')
                    handlers.onDone?.({
                        refused: Boolean(evt.refused),
                        intent: evt.intent ?? null,
                        caseNumber: evt.case_number ?? null,
                    });
                else if (evt.type === 'error') handlers.onError?.(evt.message);
            } catch {
                // skip malformed frame
            }
        };

        for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            let idx: number;
            while ((idx = buffer.indexOf('\n\n')) !== -1) {
                handleFrame(buffer.slice(0, idx));
                buffer = buffer.slice(idx + 2);
            }
        }
        if (buffer.trim()) handleFrame(buffer);

        return conversationId;
    },
};
