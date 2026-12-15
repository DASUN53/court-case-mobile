import { Platform } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import { devicesApi } from '@/src/api/devices';
import { STORAGE_KEYS } from '@/constants/config';
import { deleteStorageItem, getStorageItem, setStorageItem } from '@/src/utils/storage';

type NotificationsModule = typeof import('expo-notifications');

/**
 * Remote push is not available in Expo Go on Android (SDK 53+) and not on web.
 * In those environments we skip loading expo-notifications entirely; chat still
 * works through realtime/polling. A development build enables push.
 */
export function isPushSupported(): boolean {
    if (Platform.OS === 'web') return false;
    const inExpoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;
    if (inExpoGo && Platform.OS === 'android') return false;
    return true;
}

let cached: NotificationsModule | null = null;

export function getNotifications(): NotificationsModule | null {
    if (!isPushSupported()) return null;
    if (!cached) {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        cached = require('expo-notifications') as NotificationsModule;
        cached.setNotificationHandler({
            handleNotification: async () => ({
                shouldPlaySound: true,
                shouldSetBadge: false,
                shouldShowBanner: true,
                shouldShowList: true,
            }),
        });
    }
    return cached;
}

/** Asks for permission, obtains the Expo push token and registers it with the backend. */
export async function registerDeviceForPush(): Promise<string | null> {
    const Notifications = getNotifications();
    if (!Notifications) return null;

    try {
        if (Platform.OS === 'android') {
            await Notifications.setNotificationChannelAsync('default', {
                name: 'Default',
                importance: Notifications.AndroidImportance.MAX,
                lightColor: '#C9A15A',
            });
        }

        const existing = await Notifications.getPermissionsAsync();
        let status = existing.status;
        if (status !== 'granted') {
            status = (await Notifications.requestPermissionsAsync()).status;
        }
        if (status !== 'granted') return null;

        const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
        if (!projectId) return null;

        const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
        await devicesApi.register(token, Platform.OS === 'ios' ? 'ios' : 'android');
        await setStorageItem(STORAGE_KEYS.PUSH_TOKEN, token);
        return token;
    } catch (err) {
        if (__DEV__) console.warn('[push] registration failed:', err);
        return null;
    }
}

/** Removes this device's token from the backend (call before clearing the session on logout). */
export async function unregisterDeviceFromPush(): Promise<void> {
    try {
        const token = await getStorageItem(STORAGE_KEYS.PUSH_TOKEN);
        if (token) {
            await devicesApi.unregister(token);
            await deleteStorageItem(STORAGE_KEYS.PUSH_TOKEN);
        }
    } catch {
        // best effort
    }
}
