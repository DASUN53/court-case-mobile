import React, { useMemo } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { useThread, ThreadMessage } from '@/src/hooks/useThread';
import { ChatRecipientBanner } from '@/components/lawyer/ChatRecipientBanner';
import { ChatBubble } from './ChatBubble';
import { ChatComposer } from './ChatComposer';
import { formatDayLabel, getInitials } from '@/src/utils/chatTime';

type Row = { kind: 'day'; key: string; label: string } | { kind: 'msg'; key: string; message: ThreadMessage };

interface Props {
    conversationId: string;
    /** Fallback header info from the list while the thread loads. */
    fallbackName?: string;
    fallbackCaseNumber?: string;
    onBack?: () => void;
}

export function ChatThread({ conversationId, fallbackName, fallbackCaseNumber, onBack }: Props) {
    const { colors } = useAppTheme();
    const t = useThread(conversationId);

    // Ascending rows with day separators, then reversed for an inverted list (newest at the bottom).
    const rows = useMemo(() => {
        const out: Row[] = [];
        let lastDay = '';
        for (const m of t.messages) {
            const label = formatDayLabel(m.createdAt);
            const day = new Date(m.createdAt).toDateString();
            if (day !== lastDay) {
                out.push({ kind: 'day', key: `day-${day}`, label });
                lastDay = day;
            }
            out.push({ kind: 'msg', key: m.id, message: m });
        }
        return out.reverse();
    }, [t.messages]);

    const name = t.info?.counterpart.name ?? fallbackName ?? 'Conversation';
    const caseNumber = t.info?.caseNumber ?? fallbackCaseNumber;

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
            <ChatRecipientBanner
                name={name}
                initials={getInitials(name)}
                caseNumber={caseNumber}
                showBackButton={!!onBack}
                onBack={onBack}
            />

            {t.loading && t.messages.length === 0 ? (
                <View style={styles.center}>
                    <ActivityIndicator color={colors.accent} />
                </View>
            ) : t.error && t.messages.length === 0 ? (
                <View style={styles.center}>
                    <Text style={{ color: colors.textSecondary, textAlign: 'center' }}>{t.error}</Text>
                </View>
            ) : (
                <FlatList
                    data={rows}
                    inverted
                    keyExtractor={(r) => r.key}
                    onEndReached={t.loadOlder}
                    onEndReachedThreshold={0.3}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.list}
                    ListHeaderComponent={
                        t.typingName ? (
                            <Text style={[styles.typing, { color: colors.textSecondary }]}>{t.typingName} is typing…</Text>
                        ) : undefined
                    }
                    ListEmptyComponent={
                        <Text style={[styles.empty, { color: colors.textMuted }]}>
                            No messages yet. Say hello to start the conversation.
                        </Text>
                    }
                    renderItem={({ item }) =>
                        item.kind === 'day' ? (
                            <View style={styles.dayWrap}>
                                <Text style={[styles.day, { color: colors.textMuted }]}>{item.label}</Text>
                            </View>
                        ) : (
                            <ChatBubble
                                message={item.message}
                                isMine={item.message.senderId === t.meId}
                                onRetry={() => t.retry(item.message.id)}
                            />
                        )
                    }
                />
            )}

            <ChatComposer onSend={t.send} onChangeText={t.notifyTyping} />
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
    list: { paddingTop: 8, paddingBottom: 8 },
    dayWrap: { alignItems: 'center', marginVertical: 12 },
    day: { fontSize: 10.5, fontWeight: '700', letterSpacing: 1.2 },
    typing: { fontSize: 12, fontStyle: 'italic', marginBottom: 8 },
    empty: { textAlign: 'center', marginTop: 40, transform: [{ scaleY: -1 }] },
});
