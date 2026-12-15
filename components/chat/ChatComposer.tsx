import React, { useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { ArrowUp, FileText, Plus, X } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { PickedFile } from '@/src/api/messages';
import { formatFileSize } from '@/src/utils/chatTime';

const MAX_BYTES = 25 * 1024 * 1024;
const MAX_FILES = 5;
const ALLOWED = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
];

function guessMime(name: string, given?: string | null): string {
    if (given && ALLOWED.includes(given)) return given;
    const ext = name.split('.').pop()?.toLowerCase();
    switch (ext) {
        case 'pdf': return 'application/pdf';
        case 'doc': return 'application/msword';
        case 'docx': return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        case 'png': return 'image/png';
        case 'gif': return 'image/gif';
        case 'webp': return 'image/webp';
        default: return 'image/jpeg';
    }
}

interface Props {
    onSend: (text: string, files: PickedFile[]) => void;
    onChangeText?: (text: string) => void;
}

export function ChatComposer({ onSend, onChangeText }: Props) {
    const { colors, isDark } = useAppTheme();
    const [text, setText] = useState('');
    const [files, setFiles] = useState<PickedFile[]>([]);

    const addFile = (file: PickedFile) => {
        if (!ALLOWED.includes(file.mimeType)) {
            Alert.alert('Unsupported file', 'Attach a PDF, Word document or image.');
            return;
        }
        if (file.size && file.size > MAX_BYTES) {
            Alert.alert('File too large', 'Attachments can be up to 25 MB.');
            return;
        }
        setFiles((prev) => (prev.length >= MAX_FILES ? prev : [...prev, file]));
    };

    const pickPhoto = async () => {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
            Alert.alert('Permission needed', 'Allow photo access to attach images.');
            return;
        }
        const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
        if (res.canceled || !res.assets[0]) return;
        const a = res.assets[0];
        const name = a.fileName ?? `photo-${Date.now()}.jpg`;
        addFile({ uri: a.uri, name, mimeType: guessMime(name, a.mimeType), size: a.fileSize });
    };

    const pickDocument = async () => {
        const res = await DocumentPicker.getDocumentAsync({
            type: ALLOWED,
            copyToCacheDirectory: true,
        });
        if (res.canceled || !res.assets[0]) return;
        const a = res.assets[0];
        addFile({ uri: a.uri, name: a.name, mimeType: guessMime(a.name, a.mimeType), size: a.size });
    };

    const openAttachMenu = () => {
        if (Platform.OS === 'web') {
            pickDocument();
            return;
        }
        Alert.alert('Attach', undefined, [
            { text: 'Photo library', onPress: pickPhoto },
            { text: 'Document (PDF, Word)', onPress: pickDocument },
            { text: 'Cancel', style: 'cancel' },
        ]);
    };

    const submit = () => {
        if (!text.trim() && files.length === 0) return;
        onSend(text, files);
        setText('');
        setFiles([]);
        onChangeText?.('');
    };

    return (
        <View>
            {files.length > 0 && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
                    {files.map((f, i) => (
                        <View key={`${f.uri}-${i}`} style={[styles.chip, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <FileText size={14} color={colors.accent} />
                            <Text numberOfLines={1} style={[styles.chipText, { color: colors.text }]}>
                                {f.name}
                                {f.size ? ` · ${formatFileSize(f.size)}` : ''}
                            </Text>
                            <TouchableOpacity
                                onPress={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                                accessibilityLabel={`Remove ${f.name}`}>
                                <X size={14} color={colors.textSecondary} />
                            </TouchableOpacity>
                        </View>
                    ))}
                </ScrollView>
            )}
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor: isDark ? colors.surface : '#FFFFFF',
                        borderColor: colors.border,
                    },
                ]}>
                <TouchableOpacity onPress={openAttachMenu} style={styles.attachBtn} accessibilityRole="button" accessibilityLabel="Attach file">
                    <Plus size={20} color={colors.textSecondary} strokeWidth={2} />
                </TouchableOpacity>
                <TextInput
                    value={text}
                    onChangeText={(t) => {
                        setText(t);
                        onChangeText?.(t);
                    }}
                    placeholder="Write a message.."
                    placeholderTextColor={colors.textMuted}
                    style={[styles.input, { color: colors.text }]}
                    multiline
                    maxLength={4000}
                />
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={submit}
                    style={[styles.sendBtn, { backgroundColor: '#C59B4D' }]}
                    accessibilityRole="button"
                    accessibilityLabel="Send message">
                    <ArrowUp size={18} color="#14120E" strokeWidth={2.4} />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        minHeight: 52,
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        gap: 10,
        marginTop: 10,
        marginBottom: 8,
    },
    attachBtn: { padding: 4 },
    input: { flex: 1, fontSize: 14, maxHeight: 110, paddingVertical: 4 },
    sendBtn: { width: 36, height: 36, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
    chips: { gap: 8, paddingTop: 8 },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 6,
        maxWidth: 240,
    },
    chipText: { fontSize: 12, flexShrink: 1 },
});
