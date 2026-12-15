import React, { useState } from 'react';
import { StatusBar, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { useAppTheme } from '@/src/context/ThemeContext';
import { useConversations } from '@/src/hooks/useConversations';
import { ConversationSummary } from '@/src/api/messages';
import { ConversationList } from './ConversationList';
import { ChatThread } from './ChatThread';

interface Props {
    header?: React.ReactNode;
    listTitle?: string;
    listEyebrow?: string;
}

/** Shared messaging screen for lawyers and clients: conversation list + live thread. */
export function MessagesScreen({ header, listTitle, listEyebrow }: Props) {
    const { colors, isDark } = useAppTheme();
    const { width } = useWindowDimensions();
    const isWide = width >= 768;
    const { conversationId: paramId } = useLocalSearchParams<{ conversationId?: string }>();

    const { data, isLoading, isRefetching, error, refetch } = useConversations();
    const conversations = React.useMemo(() => data?.conversations ?? [], [data]);
    // undefined = nothing chosen yet (fall back to the route param / first thread on wide screens).
    const [picked, setPicked] = useState<string | null | undefined>(undefined);
    const [seenParam, setSeenParam] = useState(paramId);
    if (paramId !== seenParam) {
        // A new deep link (e.g. a tapped push notification) overrides the manual choice.
        setSeenParam(paramId);
        setPicked(undefined);
    }
    const selectedId: string | null =
        picked !== undefined ? picked : (paramId ?? (isWide ? (conversations[0]?.id ?? null) : null));
    const setSelectedId = (id: string | null) => setPicked(id);

    const selected: ConversationSummary | undefined = conversations.find((c) => c.id === selectedId);

    const list = (
        <ConversationList
            conversations={conversations}
            loading={isLoading}
            refreshing={isRefetching}
            error={error ? (error as Error).message : null}
            selectedId={selectedId}
            onSelect={(c) => setSelectedId(c.id)}
            onRefresh={() => refetch()}
            title={listTitle}
            eyebrow={listEyebrow}
        />
    );

    const thread = selectedId ? (
        <ChatThread
            key={selectedId}
            conversationId={selectedId}
            fallbackName={selected?.counterpart.name}
            fallbackCaseNumber={selected?.caseNumber}
            onBack={isWide ? undefined : () => setSelectedId(null)}
        />
    ) : null;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
            <View style={styles.content}>
                {header}
                {isWide ? (
                    <View style={styles.split}>
                        <View style={[styles.sidebar, { borderRightColor: colors.borderSubtle }]}>{list}</View>
                        <View style={styles.chat}>{thread}</View>
                    </View>
                ) : (
                    <View style={styles.fill}>{thread ?? list}</View>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    content: { flex: 1, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 8 },
    split: { flex: 1, flexDirection: 'row', marginTop: 4 },
    sidebar: { width: 330, borderRightWidth: 1, paddingRight: 16 },
    chat: { flex: 1, paddingLeft: 18 },
    fill: { flex: 1 },
});
