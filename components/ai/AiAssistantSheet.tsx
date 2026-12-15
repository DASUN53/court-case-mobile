import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUp, Sparkles, Square, X } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { AiAction, AiCase, AiDocument, AiLanguage, aiApi } from '@/src/api/ai';

interface Msg {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    refused?: boolean;
}

const LANGUAGES: { value: AiLanguage; label: string }[] = [
    { value: 'auto', label: 'Auto' },
    { value: 'en', label: 'English' },
    { value: 'si', label: 'සිංහල' },
    { value: 'ta', label: 'தமிழ்' },
];

const SUGGESTIONS = [
    'When is my next hearing?',
    'What documents are on this case?',
    'What stage is this case at?',
];

let counter = 0;
const nextId = () => `m-${Date.now()}-${counter++}`;

interface Props {
    visible: boolean;
    onClose: () => void;
}

export function AiAssistantSheet({ visible, onClose }: Props) {
    const { colors, isDark } = useAppTheme();
    const [messages, setMessages] = useState<Msg[]>([]);
    const [input, setInput] = useState('');
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState<string | null>(null);
    const [cases, setCases] = useState<AiCase[]>([]);
    const [caseId, setCaseId] = useState('');
    const [docs, setDocs] = useState<AiDocument[]>([]);
    const [documentId, setDocumentId] = useState('');
    const [language, setLanguage] = useState<AiLanguage>('auto');
    const [conversationId, setConversationId] = useState<string | null>(null);
    const [loadingHistory, setLoadingHistory] = useState(false);
    const loaded = useRef(false);
    const abortRef = useRef<AbortController | null>(null);
    const listRef = useRef<FlatList<Msg>>(null);

    // Load cases and the latest conversation the first time the sheet opens.
    useEffect(() => {
        if (!visible || loaded.current) return;
        loaded.current = true;
        setLoadingHistory(true);
        Promise.all([aiApi.listCases().catch(() => []), aiApi.latestConversation().catch(() => null)])
            .then(([c, h]) => {
                setCases(c);
                if (c.length === 1) setCaseId(c[0].id);
                if (h?.conversationId) {
                    setConversationId(h.conversationId);
                    setMessages(
                        h.messages.map((m) => ({ id: String(m.id), role: m.role, content: m.content, refused: m.refused }))
                    );
                }
            })
            .finally(() => setLoadingHistory(false));
    }, [visible]);

    // Documents of the selected case (for "summarize a document").
    useEffect(() => {
        if (!caseId) return;
        let cancelled = false;
        aiApi
            .caseDocuments(caseId)
            .then((d) => !cancelled && setDocs(d))
            .catch(() => {});
        return () => {
            cancelled = true;
        };
    }, [caseId]);

    const send = useCallback(
        async (text: string, action: AiAction = 'chat') => {
            const message = text.trim();
            if (!message || busy) return;
            setBusy(true);
            setStatus('Connecting…');
            const assistantId = nextId();
            setMessages((m) => [
                ...m,
                { id: nextId(), role: 'user', content: message },
                { id: assistantId, role: 'assistant', content: '' },
            ]);
            const patch = (fn: (m: Msg) => Msg) =>
                setMessages((all) => all.map((m) => (m.id === assistantId ? fn(m) : m)));

            const controller = new AbortController();
            abortRef.current = controller;
            try {
                const cid = await aiApi.streamChat(
                    { message, action, language, caseId, documentId, conversationId },
                    {
                        onStatus: setStatus,
                        onToken: (t) => {
                            setStatus(null);
                            patch((m) => ({ ...m, content: m.content + t }));
                        },
                        onDone: (info) => patch((m) => ({ ...m, refused: info.refused })),
                        onError: (err) => patch((m) => ({ ...m, content: m.content || err })),
                    },
                    controller.signal
                );
                if (cid) setConversationId(cid);
            } catch (err) {
                if ((err as Error).name !== 'AbortError') {
                    patch((m) => ({ ...m, content: m.content || 'Connection lost. Please try again.' }));
                }
            } finally {
                setBusy(false);
                setStatus(null);
                abortRef.current = null;
            }
        },
        [busy, caseId, conversationId, documentId, language]
    );

    const submit = () => {
        const t = input;
        setInput('');
        void send(t);
    };

    const selectCase = (id: string) => {
        setCaseId(id);
        setDocs([]);
        setDocumentId('');
    };

    const newChat = () => {
        abortRef.current?.abort();
        setMessages([]);
        setConversationId(null);
    };

    const chip = (active: boolean) => ({
        backgroundColor: active ? colors.buttonPrimary : colors.surface,
        borderColor: active ? colors.buttonPrimary : colors.border,
    });
    const chipText = (active: boolean) => ({ color: active ? colors.buttonPrimaryText : colors.textSecondary });

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View style={styles.headerLeft}>
                            <View style={[styles.logo, { backgroundColor: colors.accentSoft }]}>
                                <Sparkles size={18} color={colors.accent} />
                            </View>
                            <View>
                                <Text style={[styles.title, { color: colors.text }]}>Case Assistant</Text>
                                <Text style={[styles.subtitle, { color: colors.textMuted }]}>Answers from your own case records</Text>
                            </View>
                        </View>
                        <View style={styles.headerRight}>
                            {messages.length > 0 && (
                                <TouchableOpacity onPress={newChat} style={[styles.pill, chip(false)]}>
                                    <Text style={[styles.pillText, chipText(false)]}>New chat</Text>
                                </TouchableOpacity>
                            )}
                            <TouchableOpacity
                                onPress={onClose}
                                style={[styles.closeBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
                                accessibilityLabel="Close assistant">
                                <X size={18} color={colors.text} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Language */}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
                        {LANGUAGES.map((l) => (
                            <TouchableOpacity
                                key={l.value}
                                onPress={() => setLanguage(l.value)}
                                style={[styles.pill, chip(language === l.value)]}>
                                <Text style={[styles.pillText, chipText(language === l.value)]}>{l.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    {/* Case picker */}
                    {cases.length > 0 && (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
                            {cases.map((c) => (
                                <TouchableOpacity
                                    key={c.id}
                                    onPress={() => selectCase(caseId === c.id ? '' : c.id)}
                                    style={[styles.pill, chip(caseId === c.id)]}>
                                    <Text style={[styles.pillText, chipText(caseId === c.id)]} numberOfLines={1}>
                                        {c.caseNumber}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    )}

                    {/* Messages */}
                    {loadingHistory ? (
                        <View style={styles.center}>
                            <ActivityIndicator color={colors.accent} />
                        </View>
                    ) : (
                        <FlatList
                            ref={listRef}
                            data={messages}
                            keyExtractor={(m) => m.id}
                            contentContainerStyle={styles.list}
                            keyboardShouldPersistTaps="handled"
                            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
                            ListEmptyComponent={
                                <View style={styles.empty}>
                                    <Text style={[styles.emptyTitle, { color: colors.text }]}>Ask about your case</Text>
                                    <Text style={[styles.emptyBody, { color: colors.textSecondary }]}>
                                        I can explain case status, hearings and documents in plain language. I can&apos;t give legal advice or
                                        predict outcomes.
                                    </Text>
                                    <View style={styles.suggestions}>
                                        {SUGGESTIONS.map((s) => (
                                            <TouchableOpacity
                                                key={s}
                                                onPress={() => send(s)}
                                                style={[styles.suggestion, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                                                <Text style={{ color: colors.text, fontSize: 13 }}>{s}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </View>
                            }
                            renderItem={({ item }) => {
                                const mine = item.role === 'user';
                                return (
                                    <View style={[styles.msgRow, mine ? styles.mineRow : styles.theirRow]}>
                                        <View
                                            style={[
                                                styles.bubble,
                                                mine
                                                    ? { backgroundColor: '#1E352B' }
                                                    : {
                                                          backgroundColor: isDark ? colors.surface : '#FFFFFF',
                                                          borderWidth: 1,
                                                          borderColor: item.refused ? colors.accent : colors.border,
                                                      },
                                            ]}>
                                            {item.content ? (
                                                <Text style={{ color: mine ? '#F4F1EA' : colors.text, fontSize: 14, lineHeight: 21 }}>
                                                    {item.content}
                                                </Text>
                                            ) : (
                                                <ActivityIndicator size="small" color={colors.accent} />
                                            )}
                                            {item.refused && (
                                                <Text style={[styles.refusedNote, { color: colors.accent }]}>
                                                    Legal advice isn&apos;t available here. Please consult your lawyer.
                                                </Text>
                                            )}
                                        </View>
                                    </View>
                                );
                            }}
                        />
                    )}

                    {status && <Text style={[styles.status, { color: colors.textSecondary }]}>{status}</Text>}

                    {/* Summaries */}
                    {caseId !== '' && (
                        <View style={styles.actions}>
                            <TouchableOpacity
                                disabled={busy}
                                onPress={() => send('Give me a plain-language summary of this case.', 'case_summary')}
                                style={[styles.pill, chip(false), busy && styles.disabled]}>
                                <Text style={[styles.pillText, chipText(false)]}>Summarize case</Text>
                            </TouchableOpacity>
                            {docs.length > 0 && (
                                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRowInline}>
                                    {docs.map((d) => (
                                        <TouchableOpacity
                                            key={d.id}
                                            disabled={busy}
                                            onPress={() => {
                                                setDocumentId(d.id);
                                                void send(`Summarize the document "${d.name}" in simple language.`, 'document_summary');
                                            }}
                                            style={[styles.pill, chip(documentId === d.id), busy && styles.disabled]}>
                                            <Text style={[styles.pillText, chipText(documentId === d.id)]} numberOfLines={1}>
                                                {d.name}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            )}
                        </View>
                    )}

                    {/* Composer */}
                    <View style={[styles.composer, { backgroundColor: isDark ? colors.surface : '#FFFFFF', borderColor: colors.border }]}>
                        <TextInput
                            value={input}
                            onChangeText={setInput}
                            placeholder="Ask a question about your case…"
                            placeholderTextColor={colors.textMuted}
                            style={[styles.input, { color: colors.text }]}
                            multiline
                            maxLength={2000}
                            editable={!busy}
                        />
                        {busy ? (
                            <TouchableOpacity
                                onPress={() => abortRef.current?.abort()}
                                style={[styles.sendBtn, { backgroundColor: colors.surfaceSelected }]}
                                accessibilityLabel="Stop">
                                <Square size={14} color={colors.text} fill={colors.text} />
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity
                                onPress={submit}
                                style={[styles.sendBtn, { backgroundColor: '#C59B4D' }]}
                                accessibilityLabel="Send">
                                <ArrowUp size={18} color="#14120E" strokeWidth={2.4} />
                            </TouchableOpacity>
                        )}
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, paddingHorizontal: 16 },
    flex: { flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    logo: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
    title: { fontFamily: 'serif', fontSize: 19, fontWeight: '600' },
    subtitle: { fontSize: 11.5 },
    closeBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
    chipRow: { gap: 8, paddingBottom: 8 },
    chipRowInline: { gap: 8, paddingLeft: 8 },
    pill: { borderWidth: 1, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6, maxWidth: 200 },
    pillText: { fontSize: 12, fontWeight: '600' },
    disabled: { opacity: 0.5 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    list: { flexGrow: 1, paddingVertical: 8 },
    empty: { alignItems: 'center', paddingTop: 36, paddingHorizontal: 12 },
    emptyTitle: { fontFamily: 'serif', fontSize: 21, fontWeight: '600', marginBottom: 6 },
    emptyBody: { textAlign: 'center', lineHeight: 20, fontSize: 13.5, marginBottom: 18 },
    suggestions: { gap: 8, alignSelf: 'stretch' },
    suggestion: { borderWidth: 1, borderRadius: 10, padding: 12 },
    msgRow: { flexDirection: 'row', marginBottom: 10 },
    mineRow: { justifyContent: 'flex-end' },
    theirRow: { justifyContent: 'flex-start' },
    bubble: { maxWidth: '88%', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10 },
    refusedNote: { fontSize: 11.5, marginTop: 8, fontWeight: '600' },
    status: { fontSize: 12, fontStyle: 'italic', marginBottom: 6 },
    actions: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
    composer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 8,
        gap: 10,
        marginBottom: 8,
    },
    input: { flex: 1, fontSize: 14, maxHeight: 110, paddingVertical: 4 },
    sendBtn: { width: 36, height: 36, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
});
