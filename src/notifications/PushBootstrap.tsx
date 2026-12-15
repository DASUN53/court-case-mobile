import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { getNotifications, registerDeviceForPush } from './push';

/** Registers the device for push once signed in and routes notification taps to the right screen. */
export function PushBootstrap() {
    const { isAuthenticated, user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (isAuthenticated) registerDeviceForPush();
    }, [isAuthenticated, user?.id]);

    useEffect(() => {
        const Notifications = getNotifications();
        if (!Notifications || !isAuthenticated || !user) return;

        const open = (data: Record<string, unknown> | undefined) => {
            if (data?.type === 'message' && typeof data.conversationId === 'string') {
                const base = user.user_type === 'CLIENT' ? '/(client)/(tabs)/messages' : '/(lawyer)/(tabs)/messages';
                router.push({ pathname: base, params: { conversationId: data.conversationId } } as never);
            }
        };

        const last = Notifications.getLastNotificationResponse();
        if (last) open(last.notification.request.content.data as Record<string, unknown>);

        const sub = Notifications.addNotificationResponseReceivedListener((response) => {
            open(response.notification.request.content.data as Record<string, unknown>);
        });
        return () => sub.remove();
    }, [isAuthenticated, user, router]);

    return null;
}
