import { apiClient } from './client';

export const devicesApi = {
    register: async (expoToken: string, platform: 'ios' | 'android' | 'web') => {
        await apiClient.post('/devices', { expoToken, platform });
    },
    unregister: async (expoToken: string) => {
        await apiClient.delete('/devices', { data: { expoToken } });
    },
};
