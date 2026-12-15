import { useQuery } from '@tanstack/react-query';
import { messagesApi } from '@/src/api/messages';
import { useAuth } from '@/src/context/AuthContext';
import { useRealtime } from '@/src/realtime/RealtimeContext';

export function useConversations() {
    const { isAuthenticated, user } = useAuth();
    const { connected } = useRealtime();
    const enabled = isAuthenticated && (user?.user_type === 'LAWYER' || user?.user_type === 'CLIENT');

    return useQuery({
        queryKey: ['conversations'],
        queryFn: messagesApi.listConversations,
        enabled,
        // Live updates arrive over Pusher; poll only while it is unavailable.
        refetchInterval: connected ? false : 15000,
    });
}

export function useUnreadMessageCount(): number {
    const { data } = useConversations();
    return data?.totalUnread ?? 0;
}
