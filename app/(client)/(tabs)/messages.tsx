import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as DocumentPicker from 'expo-document-picker';
import { ArrowDownToLine, ArrowUp, Bell, FileText, Plus, Sun } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { useAppTheme } from '@/context/ThemeContext';

type Message = { id: string; sender: 'lawyer' | 'client'; kind: 'text' | 'file'; content: string; time: string; detail?: string };

const initialMessages: Message[] = [
  { id: '1', sender: 'lawyer', kind: 'text', content: 'Good morning. The hearing has been confirmed for 18 August at 9:30 AM.', time: '9:12 AM' },
  { id: '2', sender: 'client', kind: 'text', content: 'Thank you. I’ll be there. I have also prepared the requested document.', time: '9:18 AM · Delivered' },
  { id: '3', sender: 'client', kind: 'file', content: 'Notice of hearing.pdf', time: 'PDF · 284 KB' },
];

export default function ClientMessagesScreen() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');
  const c = isDark ? palette.dark : palette.light;
  const initials = user?.full_name?.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'SF';

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: `${Date.now()}`, sender: 'client', kind: 'text', content: text, time: 'Now · Delivered' }]);
    setDraft('');
  };

  const addAttachment = async () => {
    const result = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: false });
    if (result.canceled) return;
    const file = result.assets[0];
    if (!file) return;
    const size = file.size ? `${Math.round(file.size / 1024)} KB` : 'File attached';
    setMessages((current) => [...current, { id: `${Date.now()}`, sender: 'client', kind: 'file', content: file.name, time: `${file.mimeType?.split('/')[1]?.toUpperCase() ?? 'FILE'} · ${size}` }]);
  };

  return (
    <SafeAreaView style={[s.screen, { backgroundColor: c.bg }]} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={[s.topbar, { borderBottomColor: c.border }]}>
        <View><Text style={[s.kicker, { color: c.gold }]}>WELCOME BACK</Text><Text style={[s.clientName, { color: c.text }]}>{user?.full_name || 'Sarah Fernando'}</Text></View>
        <View style={s.topActions}>
          <TouchableOpacity accessibilityLabel="Toggle theme" onPress={toggleTheme} style={[s.roundButton, { borderColor: c.border }]}><Sun size={18} color={c.gold} /></TouchableOpacity>
          <TouchableOpacity accessibilityLabel="Notifications" style={[s.roundButton, { borderColor: c.border }]}><Bell size={18} color={c.text} /></TouchableOpacity>
          <View style={[s.avatarSmall, { backgroundColor: c.green }]}><Text style={[s.avatarText, { color: c.text }]}>{initials}</Text></View>
        </View>
      </View>

      <KeyboardAvoidingView style={s.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={0}>
        <View style={[s.conversationHeader, { borderBottomColor: c.border }]}>
          <View style={[s.lawyerAvatar, { backgroundColor: c.avatar }]}><Text style={[s.lawyerInitials, { color: c.avatarText }]}>JP</Text></View>
          <View style={s.flex}><Text style={[s.lawyerName, { color: c.text }]}>John Perera</Text><Text style={[s.caseSubtitle, { color: c.muted }]}>Case #2026/145 · Secure correspondence</Text></View>
        </View>

        <ScrollView style={s.messages} contentContainerStyle={s.messageContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <Text style={[s.todayLabel, { color: c.muted }]}>TODAY</Text>
          {messages.map((message) => message.kind === 'file' ? (
            <TouchableOpacity key={message.id} activeOpacity={0.8} onPress={() => Alert.alert('Attachment', `${message.content} is attached to this conversation.`)} style={[s.fileCard, { backgroundColor: c.surface, borderColor: c.border }]}>
              <FileText size={17} color={c.text} />
              <View style={s.flex}><Text style={[s.fileName, { color: c.text }]} numberOfLines={1}>{message.content}</Text><Text style={[s.fileMeta, { color: c.muted }]}>{message.time}</Text></View>
              <ArrowDownToLine size={17} color={c.text} />
            </TouchableOpacity>
          ) : (
            <View key={message.id} style={[s.messageBubble, message.sender === 'client' ? [s.clientBubble, { backgroundColor: c.green }] : [s.lawyerBubble, { backgroundColor: c.surface, borderColor: c.border }]]}>
              <Text style={[s.messageText, { color: c.text }]}>{message.content}</Text>
              <Text style={[s.messageTime, { color: c.muted }]}>{message.time}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={[s.composer, { backgroundColor: c.surface, borderColor: c.border }]}>
          <TouchableOpacity accessibilityLabel="Attach a file" onPress={addAttachment} style={s.attachButton}><Plus size={18} color={c.text} /></TouchableOpacity>
          <TextInput value={draft} onChangeText={setDraft} placeholder="Write a message..." placeholderTextColor={c.muted} style={[s.input, { color: c.text }]} multiline maxLength={1000} onSubmitEditing={sendMessage} blurOnSubmit={false} />
          <TouchableOpacity accessibilityLabel="Send message" onPress={sendMessage} disabled={!draft.trim()} style={[s.sendButton, { backgroundColor: c.gold, opacity: draft.trim() ? 1 : 0.88 }]}><ArrowUp size={19} color={c.onGold} /></TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const palette = {
  dark: { bg: '#121411', surface: '#1D201D', border: '#343833', text: '#F1EFE9', muted: '#A3A49D', gold: '#D5B16A', onGold: '#171711', green: '#20392E', avatar: '#DED5C0', avatarText: '#514735' },
  light: { bg: '#F7F5EF', surface: '#FFFFFF', border: '#DDD9CE', text: '#252620', muted: '#77786F', gold: '#A7813D', onGold: '#FFFFFF', green: '#DDE9E0', avatar: '#DED5C0', avatarText: '#514735' },
};

const s = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  topbar: { height: 86, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: StyleSheet.hairlineWidth },
  kicker: { fontSize: 9, letterSpacing: 2, fontWeight: '700', marginBottom: 5 },
  clientName: { fontFamily: 'Georgia', fontSize: 20 },
  topActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  roundButton: { width: 39, height: 39, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  avatarSmall: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 11, fontWeight: '700' },
  conversationHeader: { minHeight: 78, marginHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1 },
  lawyerAvatar: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  lawyerInitials: { fontSize: 11, fontWeight: '600' },
  lawyerName: { fontFamily: 'Georgia', fontSize: 15, marginBottom: 3 },
  caseSubtitle: { fontSize: 8 },
  messages: { flex: 1 },
  messageContent: { paddingHorizontal: 20, paddingTop: 26, paddingBottom: 18 },
  todayLabel: { fontSize: 8, textAlign: 'center', marginBottom: 26 },
  messageBubble: { maxWidth: '100%', paddingHorizontal: 12, paddingTop: 11, paddingBottom: 9, marginBottom: 9 },
  lawyerBubble: { alignSelf: 'flex-start', width: '100%', borderWidth: 1 },
  clientBubble: { alignSelf: 'flex-end', width: '84%' },
  messageText: { fontSize: 11, lineHeight: 17 },
  messageTime: { fontSize: 7, marginTop: 6 },
  fileCard: { minHeight: 47, borderWidth: 1, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 11, marginTop: 1, marginBottom: 8 },
  fileName: { fontSize: 9, fontWeight: '700', marginBottom: 3 },
  fileMeta: { fontSize: 7 },
  composer: { minHeight: 48, marginHorizontal: 20, marginTop: 8, marginBottom: 16, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 8, paddingRight: 4 },
  attachButton: { width: 27, height: 38, alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, maxHeight: 90, minHeight: 40, fontSize: 11, paddingHorizontal: 5, paddingTop: 11, paddingBottom: 8, textAlignVertical: 'center' },
  sendButton: { width: 35, height: 35, alignItems: 'center', justifyContent: 'center' },
});
