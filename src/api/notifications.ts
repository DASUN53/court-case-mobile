import { apiClient } from './client';

export interface AppNotification {
    id: string;
    category: string;
    priority: string;
    title: string;
    body: string;
    caseNumber: string | null;
    data: Record<string, unknown>;
    isRead: boolean;
    createdAt: string;
}

export const notificationsApi = {
    list: async (opts: { unreadOnly?: boolean; limit?: number } = {}) => {
        const { data } = await apiClient.get<{ success: boolean; unreadCount: number; notifications: AppNotification[] }>(
            '/notifications',
            { params: opts }
        );
        return data;
    },
    markRead: async (ids: string[]) => {
        await apiClient.post('/notifications/read', { ids });
    },
    markAllRead: async () => {
        await apiClient.post('/notifications/read', { all: true });
    },
};
