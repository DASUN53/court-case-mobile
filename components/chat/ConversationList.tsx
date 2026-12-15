import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Search } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { ConversationSummary } from '@/src/api/messages';
import { formatListStamp, getInitials } from '@/src/utils/chatTime';

interface Props {
    conversations: ConversationSummary[];
    loading: boolean;
    refreshing: boolean;
    error?: string | null;
    selectedId: string | null;
    onSelect: (conversation: ConversationSummary) => void;
    onRefresh: () => void;
    title?: string;
    eyebrow?: string;
}

export function ConversationList({
    conversations,
    loading,
    refreshing,
    error,
    selectedId,
    onSelect,
    onRefresh,
    title = 'Chats',
    eyebrow = 'CASE CORRESPONDENCE',
}: Props) {
    const { colors, isDark } = useAppTheme();
    const [q, setQ] = useState('');
    const [unreadOnly, setUnreadOnly] = useState(false);

    const filtered = useMemo(() => {
        const needle = q.trim().toLowerCase();
        return conversations.filter((c) => {
            if (unreadOnly && c.unreadCount === 0) return false;
            if (!needle) return true;
            return (
                c.counterpart.name.toLowerCase().includes(needle) ||
                c.caseNumber.toLowerCase().includes(needle) ||
                c.caseTitle.toLowerCase().includes(needle) ||
                (c.lastMessage ?? '').toLowerCase().includes(needle)
            );
        });
    }, [conversations, q, unreadOnly]);

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <View>
                    <Text style={[styles.eyebrow, { color: colors.accent }]}>{eyebrow}</Text>
                    <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
                </View>
                <View style={styles.pills}>
                    {(['All', 'Unread'] as const).map((label) => {
                        const active = (label === 'Unread') === unreadOnly;
                        return (
                            <TouchableOpacity
                                key={label}
                                onPress={() => setUnreadOnly(label === 'Unread')}
                                style={[
                                    styles.pill,
                                    {
                                        backgroundColor: active ? colors.buttonPrimary : colors.surface,
                                        borderColor: active ? colors.buttonPrimary : colors.border,
                                    },
                                ]}>
                                <Text style={{ color: active ? colors.buttonPrimaryText : colors.textSecondary, fontSize: 12, fontWeight: '600' }}>
                                    {label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>

            <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Search size={16} color={colors.textMuted} />
                <TextInput
                    value={q}
                    onChangeText={setQ}
                    placeholder="Search by name, case or message"
                    placeholderTextColor={colors.textMuted}
                    style={[styles.searchInput, { color: colors.text }]}
                />
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator color={colors.accent} />
                </View>
            ) : (
                <FlatList
                    data={filtered}
                    keyExtractor={(c) => c.id}
                    showsVerticalScrollIndicator={false}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accent} />}
                    ListEmptyComponent={
                        <Text style={[styles.empty, { color: colors.textSecondary }]}>
                            {error ?? (unreadOnly ? 'No unread conversations.' : 'No conversations yet. They appear once a case has a lawyer and a client.')}
                        </Text>
                    }
                    renderItem={({ item }) => {
                        const selected = item.id === selectedId;
                        return (
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => onSelect(item)}
                                style={[
                                    styles.item,
                                    {
                                        backgroundColor: selected ? colors.surfaceSelected : colors.surface,
                                        borderColor: selected ? colors.borderSelected : colors.borderSubtle,
                                    },
                                ]}>
                                <View style={[styles.avatar, { backgroundColor: isDark ? '#2E2A22' : '#E5DECE' }]}>
                                    <Text style={{ color: colors.accent, fontWeight: '700' }}>{getInitials(item.counterpart.name)}</Text>
                                </View>
                                <View style={styles.itemBody}>
                                    <View style={styles.itemTop}>
                                        <Text numberOfLines={1} style={[styles.name, { color: colors.text }]}>
                                            {item.counterpart.name}
                                        </Text>
                                        <Text style={[styles.stamp, { color: item.unreadCount ? colors.accent : colors.textMuted }]}>
                                            {formatListStamp(item.lastMessageAt)}
                                        </Text>
                                    </View>
                                    <Text numberOfLines={1} style={[styles.caseLine, { color: colors.accent }]}>
                                        {item.caseNumber}
                                    </Text>
                                    <View style={styles.itemTop}>
                                        <Text
                                            numberOfLines={1}
                                            style={[
                                                styles.preview,
                                                { color: item.unreadCount ? colors.text : colors.textSecondary, fontWeight: item.unreadCount ? '600' : '400' },
                                            ]}>
                                            {item.lastMessage ?? item.caseTitle}
                                        </Text>
                                        {item.unreadCount > 0 && (
                                            <View style={[styles.badge, { backgroundColor: colors.accent }]}>
                                                <Text style={{ color: colors.textOnAccent, fontSize: 11, fontWeight: '700' }}>
                                                    {item.unreadCount > 99 ? '99+' : item.unreadCount}
                                                </Text>
                                            </View>
                                        )}
                                    </View>
                                </View>
                            </TouchableOpacity>
                        );
                    }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 8, marginBottom: 12 },
    eyebrow: { fontSize: 10.5, fontWeight: '700', letterSpacing: 1.4 },
    title: { fontFamily: 'serif', fontSize: 26, fontWeight: '600' },
    pills: { flexDirection: 'row', gap: 6 },
    pill: { borderWidth: 1, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 },
    search: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, height: 42, marginBottom: 12 },
    searchInput: { flex: 1, fontSize: 14 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    empty: { textAlign: 'center', marginTop: 48, paddingHorizontal: 24, lineHeight: 20 },
    item: { flexDirection: 'row', gap: 12, borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 8 },
    avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
    itemBody: { flex: 1, gap: 2 },
    itemTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
    name: { flex: 1, fontSize: 15, fontWeight: '600' },
    stamp: { fontSize: 11 },
    caseLine: { fontSize: 11.5, fontWeight: '600' },
    preview: { flex: 1, fontSize: 13 },
    badge: { minWidth: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
});
