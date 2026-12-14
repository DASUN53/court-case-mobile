import React from 'react';
import { ActivityIndicator, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { FileText, Image as ImageIcon } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { ChatAttachment, messagesApi } from '@/src/api/messages';
import { ThreadMessage } from '@/src/hooks/useThread';
import { formatClock, formatFileSize } from '@/src/utils/chatTime';

interface Props {
    message: ThreadMessage;
    isMine: boolean;
    onRetry?: () => void;
}

async function openAttachment(a: ChatAttachment) {
    if (a.id.startsWith('local-')) return;
    try {
        const { url } = await messagesApi.attachmentUrl(a.id);
        const result = await WebBrowser.openBrowserAsync(url).catch(() => null);
        if (!result) await Linking.openURL(url);
    } catch {
        // surfaced by the API client logger in dev
    }
}

export function ChatBubble({ message, isMine, onRetry }: Props) {
    const { colors, isDark } = useAppTheme();

    let status = '';
    if (isMine) {
        if (message.localStatus === 'sending') status = 'Sending…';
        else if (message.localStatus === 'failed') status = 'Failed · tap to retry';
        else status = message.isRead ? 'Read' : 'Sent';
    }

    const body = (
        <View
            style={[
                styles.bubble,
                isMine
                    ? styles.mine
                    : {
                          backgroundColor: isDark ? colors.surface : '#FFFFFF',
                          borderColor: colors.border,
                          borderWidth: 1,
                      },
                message.localStatus === 'failed' && { borderColor: colors.error, borderWidth: 1 },
            ]}>
            {message.attachments.map((a) => (
                <TouchableOpacity
                    key={a.id}
                    activeOpacity={0.8}
                    onPress={() => openAttachment(a)}
                    style={[styles.attachment, { borderColor: isMine ? 'rgba(255,255,255,0.18)' : colors.border }]}>
                    {a.fileType.startsWith('image/') ? (
                        <ImageIcon size={18} color={isMine ? '#E2CA92' : colors.accent} />
                    ) : (
                        <FileText size={18} color={isMine ? '#E2CA92' : colors.accent} />
                    )}
                    <View style={{ flexShrink: 1 }}>
                        <Text numberOfLines={1} style={[styles.fileName, { color: isMine ? '#F4F1EA' : colors.text }]}>
                            {a.fileName}
                        </Text>
                        {!!a.fileSize && (
                            <Text style={[styles.fileMeta, { color: isMine ? '#A1B2A9' : colors.textMuted }]}>
                                {formatFileSize(a.fileSize)}
                            </Text>
                        )}
                    </View>
                </TouchableOpacity>
            ))}
            {!!message.content && (
                <Text style={[styles.text, { color: isMine ? '#F4F1EA' : colors.text }]}>{message.content}</Text>
            )}
            <View style={styles.metaRow}>
                <Text style={[styles.meta, { color: isMine ? '#A1B2A9' : colors.textMuted }]}>
                    {formatClock(message.createdAt)}
                    {status ? ` · ${status}` : ''}
                </Text>
                {message.localStatus === 'sending' && <ActivityIndicator size="small" color="#A1B2A9" style={{ marginLeft: 6 }} />}
            </View>
        </View>
    );

    return (
        <View style={[styles.row, isMine ? styles.rowMine : styles.rowTheirs]}>
            {message.localStatus === 'failed' && onRetry ? (
                <TouchableOpacity activeOpacity={0.8} onPress={onRetry} style={styles.maxW}>
                    {body}
                </TouchableOpacity>
            ) : (
                <View style={styles.maxW}>{body}</View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    row: { marginBottom: 10, flexDirection: 'row' },
    rowMine: { justifyContent: 'flex-end' },
    rowTheirs: { justifyContent: 'flex-start' },
    maxW: { maxWidth: '84%' },
    bubble: { borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10 },
    mine: { backgroundColor: '#1E352B' },
    text: { fontSize: 13.5, lineHeight: 20, marginBottom: 4 },
    attachment: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderWidth: 1,
        borderRadius: 8,
        padding: 8,
        marginBottom: 8,
    },
    fileName: { fontSize: 13, fontWeight: '600' },
    fileMeta: { fontSize: 11 },
    metaRow: { flexDirection: 'row', alignItems: 'center' },
    meta: { fontSize: 10.5 },
});
