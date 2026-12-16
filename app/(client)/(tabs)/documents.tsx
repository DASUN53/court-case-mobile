import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { Bell, Check, Sun, Upload } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { useAppTheme } from '@/context/ThemeContext';

export default function ClientDocumentsScreen() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const [selectedFile, setSelectedFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const c = isDark ? palette.dark : palette.light;
  const initials = user?.full_name?.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'SF';

  const chooseDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({ type: 'application/pdf', copyToCacheDirectory: false });
    if (!result.canceled) {
      setSelectedFile(result.assets[0] ?? null);
      setSubmitted(false);
    }
  };

  return (
    <SafeAreaView style={[s.screen, { backgroundColor: c.bg }]} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={[s.topbar, { borderBottomColor: c.border }]}>
        <View><Text style={[s.kicker, { color: c.gold }]}>WELCOME BACK</Text><Text style={[s.name, { color: c.text }]}>{user?.full_name || 'Sarah Fernando'}</Text></View>
        <View style={s.topActions}>
          <TouchableOpacity accessibilityLabel="Toggle theme" onPress={toggleTheme} style={[s.roundButton, { borderColor: c.border }]}><Sun size={18} color={c.gold} /></TouchableOpacity>
          <TouchableOpacity accessibilityLabel="Notifications" onPress={() => router.push('/(client)/(tabs)/messages' as never)} style={[s.roundButton, { borderColor: c.border }]}><Bell size={18} color={c.text} /></TouchableOpacity>
          <View style={[s.avatarSmall, { backgroundColor: c.green }]}><Text style={[s.avatarText, { color: c.text }]}>{initials}</Text></View>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={[s.kicker, s.pageKicker, { color: c.gold }]}>SHARED WITH YOU</Text>
        <View style={s.titleRow}><Text style={[s.pageTitle, { color: c.text }]}>Documents</Text><TouchableOpacity accessibilityLabel={selectedFile ? 'Document selected' : 'Upload a PDF'} onPress={chooseDocument} style={[s.uploadButton, { backgroundColor: c.gold }]}>{selectedFile ? <Check size={20} color={c.onGold} /> : <Upload size={20} color={c.onGold} />}</TouchableOpacity></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const palette = {
  dark: { bg: '#121411', surface: '#1D201D', border: '#343833', text: '#F1EFE9', muted: '#A3A49D', gold: '#D5B16A', onGold: '#171711', green: '#20392E', greenText: '#718C77', badge: '#332D20', successBg: '#DCE9E0', success: '#486B53' },
  light: { bg: '#F7F5EF', surface: '#FFFFFF', border: '#DDD9CE', text: '#252620', muted: '#77786F', gold: '#A7813D', onGold: '#FFFFFF', green: '#DDE9E0', greenText: '#55775D', badge: '#F2EBDD', successBg: '#DCE9E0', success: '#486B53' },
};

const s = StyleSheet.create({
  screen: { flex: 1 },
  topbar: { height: 77, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: StyleSheet.hairlineWidth },
  kicker: { fontSize: 9, letterSpacing: 2, fontWeight: '700' },
  name: { fontFamily: 'Georgia', fontSize: 20, marginTop: 4 },
  topActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  roundButton: { width: 39, height: 39, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  avatarSmall: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 11, fontWeight: '700' },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32 },
  pageKicker: { marginBottom: 4 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 },
  pageTitle: { fontFamily: 'Georgia', fontSize: 37, lineHeight: 44 },
  uploadButton: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
