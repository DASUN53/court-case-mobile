import { Platform } from 'react-native';
import { fetch as expoFetch } from 'expo/fetch';
import { File } from 'expo-file-system';
import { apiClient } from './client';

export type ChatRole = 'LAWYER' | 'CLIENT';

export interface ConversationSummary {
    id: string;
    caseId: string;
    caseNumber: string;
    caseTitle: string;
    counterpart: { id: string; name: string; avatarUrl: string | null };
    lastMessage: string | null;
    lastMessageAt: string | null;
    unreadCount: number;
}

export interface ChatAttachment {
    id: string;
    fileName: string;
    fileType: string;
    fileSize: number | null;
}

export interface ChatMessage {
    id: string;
    conversationId: string;
    senderId: string;
    senderName: string;
    senderRole: 'LAWYER' | 'CLIENT' | 'STAFF';
    content: string;
    createdAt: string;
    isRead: boolean;
    readAt: string | null;
    attachments: ChatAttachment[];
}

export interface ConversationInfo {
    id: string;
    caseId: string;
    caseNumber: string;
    caseTitle: string;
    counterpart: { id: string; name: string };
}

export interface UploadedAttachment {
    key: string;
    fileName: string;
    fileType: string;
    fileSize?: number;
}

export interface PickedFile {
    uri: string;
    name: string;
    mimeType: string;
    size?: number;
}

export const messagesApi = {
    listConversations: async () => {
        const { data } = await apiClient.get<{
            success: boolean;
            role: ChatRole;
            conversations: ConversationSummary[];
            totalUnread: number;
        }>('/messages/conversations');
        return data;
    },

    getMessages: async (conversationId: string, opts: { before?: string; after?: string; limit?: number } = {}) => {
        const { data } = await apiClient.get<{
            success: boolean;
            conversation: ConversationInfo;
            messages: ChatMessage[];
            hasMore: boolean;
        }>(`/messages/conversations/${conversationId}/messages`, { params: opts });
        return data;
    },

    send: async (conversationId: string, content: string, attachments: UploadedAttachment[] = []) => {
        const { data } = await apiClient.post<{ success: boolean; message: ChatMessage }>(
            `/messages/conversations/${conversationId}/messages`,
            { content, attachments }
        );
        return data.message;
    },

    markRead: async (conversationId: string) => {
        await apiClient.post(`/messages/conversations/${conversationId}/read`);
    },

    setTyping: async (conversationId: string, isTyping: boolean) => {
        await apiClient.post(`/messages/conversations/${conversationId}/typing`, { isTyping });
    },

    attachmentUrl: async (attachmentId: string) => {
        const { data } = await apiClient.get<{ success: boolean; url: string; fileName: string; fileType: string }>(
            `/messages/attachments/${attachmentId}/download`
        );
        return data;
    },

    /** Uploads a picked file straight to S3 via a presigned URL and returns the metadata to attach to a message. */
    uploadAttachment: async (conversationId: string, file: PickedFile): Promise<UploadedAttachment> => {
        const safeName = file.name.replace(/[^A-Za-z0-9._-]+/g, '_') || 'file';
        const { data } = await apiClient.post<{ success: boolean; presignedUrl: string; key: string }>('/upload/presign', {
            folder: `messages/${conversationId}`,
            filename: safeName,
            contentType: file.mimeType,
            fileSize: file.size,
        });

        // Native: stream the picked file straight from disk. Web: the picker URI is a blob URL.
        let size = file.size;
        let ok: boolean;
        if (Platform.OS === 'web') {
            const blob = await (await fetch(file.uri)).blob();
            size = size ?? blob.size;
            ok = (await fetch(data.presignedUrl, { method: 'PUT', headers: { 'Content-Type': file.mimeType }, body: blob })).ok;
        } else {
            const local = new File(file.uri);
            size = size ?? local.size;
            ok = (await expoFetch(data.presignedUrl, { method: 'PUT', headers: { 'Content-Type': file.mimeType }, body: local })).ok;
        }
        if (!ok) {
            throw new Error('Upload failed. Please try again.');
        }
        return { key: data.key, fileName: file.name, fileType: file.mimeType, fileSize: size };
    },
};
