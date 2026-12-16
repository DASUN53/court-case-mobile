import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { Bell, Check, ChevronDown, ChevronRight, FileText, Search, Sun, Upload, Users } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { useAppTheme } from '@/context/ThemeContext';

type CaseFilter = 'Case #2026/145' | 'All cases';
const documentItems = [
  { id: 'hearing-notice', title: 'Notice of hearing', date: 'Added 16 Aug', size: '284 KB', shared: 'Shared with client', caseId: 'Case #2026/145' },
  { id: 'affidavit', title: 'Affidavit — Sarah Fernando', date: 'Added 12 Aug', size: '1.2 MB', shared: 'Shared with you', caseId: 'Case #2026/145' },
];

export default function ClientDocumentsScreen() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const [query, setQuery] = useState('');
  const [caseFilter, setCaseFilter] = useState<CaseFilter>('Case #2026/145');
  const [showCaseOptions, setShowCaseOptions] = useState(false);
  const [selectedFile, setSelectedFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const c = isDark ? palette.dark : palette.light;
  const initials = user?.full_name?.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'SF';
  const visibleDocuments = useMemo(() => documentItems.filter((item) => (caseFilter === 'All cases' || item.caseId === caseFilter) && item.title.toLowerCase().includes(query.trim().toLowerCase())), [caseFilter, query]);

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

        {selectedFile ? (
          <View style={[s.readyCard, { backgroundColor: c.surface, borderColor: c.border }]}>
            <View style={[s.successCircle, { backgroundColor: c.successBg }]}><Check size={19} color={c.success} /></View>
            <Text style={[s.readyTitle, { color: c.text }]}>{submitted ? 'Document submitted' : 'Document ready'}</Text>
            <Text style={[s.readySubtitle, { color: c.muted }]}>{submitted ? 'Your proof of residence has been submitted to John Perera.' : 'Proof of residence is linked to Case #2026/145.'}</Text>
            <View style={s.readyFileRow}>
              <FileText size={17} color={c.text} />
              <View style={s.readyFileDetails}><Text numberOfLines={1} style={[s.readyFileName, { color: c.text }]}>{selectedFile.name}</Text><Text style={[s.readyFileMeta, { color: c.muted }]}>{selectedFile.size ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB` : 'PDF'} · Ready to submit</Text></View>
              <Text style={[s.readyPercent, { color: c.text }]}>100%</Text>
            </View>
            <TouchableOpacity activeOpacity={0.85} onPress={() => setSubmitted(true)} style={[s.submitButton, { backgroundColor: c.gold }]}><Text style={[s.submitText, { color: c.onGold }]}>{submitted ? 'Submitted to John Perera' : 'Submit to John Perera'}</Text></TouchableOpacity>
            <TouchableOpacity onPress={chooseDocument} style={s.replaceFile}><Text style={[s.replaceFileText, { color: c.muted }]}>Choose a different PDF</Text></TouchableOpacity>
          </View>
        ) : <>

        <View style={[s.searchBox, { backgroundColor: c.surface, borderColor: c.border }]}><Search size={17} color={c.muted} /><TextInput value={query} onChangeText={setQuery} placeholder="Search documents" placeholderTextColor={c.muted} style={[s.searchInput, { color: c.text }]} returnKeyType="search" /></View>

        <View style={s.metaRow}>
          <TouchableOpacity onPress={() => setShowCaseOptions((visible) => !visible)} style={[s.casePicker, { backgroundColor: c.surface, borderColor: c.border }]}><Text style={[s.casePickerText, { color: c.text }]}>{caseFilter}</Text><ChevronDown size={12} color={c.text} /></TouchableOpacity>
          <Text style={[s.count, { color: c.muted }]}>4 documents</Text>
        </View>
        {showCaseOptions ? <View style={[s.caseOptions, { backgroundColor: c.surface, borderColor: c.border }]}>{(['Case #2026/145', 'All cases'] as CaseFilter[]).map((option) => <TouchableOpacity key={option} onPress={() => { setCaseFilter(option); setShowCaseOptions(false); }} style={s.caseOption}><Text style={[s.casePickerText, { color: c.text }]}>{option}</Text></TouchableOpacity>)}</View> : null}

        <TouchableOpacity activeOpacity={0.85} onPress={chooseDocument} style={[s.requestCard, { backgroundColor: c.green }]}>
          <Upload size={18} color={c.text} />
          <View style={s.flexOne}><Text style={[s.requestTitle, { color: c.text }]}>Proof of residence requested</Text><Text style={[s.requestDue, { color: c.muted }]}>Due 20 August 2026</Text></View>
          <Text style={[s.uploadLabel, { color: c.gold }]}>Upload</Text>
        </TouchableOpacity>

        <Text style={[s.monthTitle, { color: c.text }]}>August 2026</Text>
        <View style={[s.documentList, { borderColor: c.border, backgroundColor: c.surface }]}>
          {visibleDocuments.map((item, index) => <TouchableOpacity key={item.id} activeOpacity={0.8} onPress={() => Alert.alert('Document preview', `${item.title} · PDF`)} style={[s.documentRow, index > 0 && { borderTopColor: c.border, borderTopWidth: 1 }]}>
            <View style={[s.pdfTile, { backgroundColor: c.badge }]}><Text style={[s.pdfText, { color: c.gold }]}>PDF</Text></View>
            <View style={s.docDetails}><Text style={[s.docTitle, { color: c.text }]} numberOfLines={1}>{item.title}</Text><Text style={[s.docMeta, { color: c.muted }]}>{item.date} · {item.size}</Text><View style={s.sharedLine}><Users size={11} color={c.greenText} /><Text style={[s.sharedText, { color: c.greenText }]}>{item.shared}</Text></View></View>
            <ChevronRight size={19} color={c.text} style={s.downloadIcon} />
          </TouchableOpacity>)}
          {visibleDocuments.length === 0 ? <View style={s.emptyState}><FileText size={20} color={c.muted} /><Text style={[s.docMeta, { color: c.muted }]}>No documents match your search.</Text></View> : null}
        </View>
        </>}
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
  readyCard: { minHeight: 312, borderWidth: 1, alignItems: 'center', paddingHorizontal: 18, paddingTop: 28, paddingBottom: 16, marginTop: 13 },
  successCircle: { width: 50, height: 50, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  readyTitle: { fontFamily: 'Georgia', fontSize: 22, marginBottom: 5 },
  readySubtitle: { fontSize: 10, textAlign: 'center', lineHeight: 15 },
  readyFileRow: { width: '100%', minHeight: 47, flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 19, marginBottom: 14 },
  readyFileDetails: { flex: 1 },
  readyFileName: { fontSize: 10, fontWeight: '700', marginBottom: 4 },
  readyFileMeta: { fontSize: 8 },
  readyPercent: { fontSize: 10, fontWeight: '700' },
  submitButton: { width: '100%', height: 51, borderRadius: 2, alignItems: 'center', justifyContent: 'center' },
  submitText: { fontSize: 14, fontWeight: '700' },
  replaceFile: { paddingVertical: 10, paddingHorizontal: 12 },
  replaceFileText: { fontSize: 9, textDecorationLine: 'underline' },
  searchBox: { height: 45, borderWidth: 1, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 13 },
  searchInput: { flex: 1, height: '100%', fontSize: 12, paddingVertical: 0 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 21 },
  casePicker: { minHeight: 30, borderWidth: 1, paddingHorizontal: 9, flexDirection: 'row', alignItems: 'center', gap: 5 },
  casePickerText: { fontSize: 9 },
  count: { fontSize: 9 },
  caseOptions: { borderWidth: 1, marginTop: -16, marginBottom: 16 },
  caseOption: { paddingHorizontal: 10, paddingVertical: 10 },
  requestCard: { minHeight: 56, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 27 },
  flexOne: { flex: 1 },
  requestTitle: { fontSize: 10, fontWeight: '700', marginBottom: 3 },
  requestDue: { fontSize: 8 },
  uploadLabel: { fontSize: 9 },
  monthTitle: { fontFamily: 'Georgia', fontSize: 18, marginBottom: 10 },
  documentList: { borderWidth: 1 },
  documentRow: { minHeight: 73, paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 11 },
  pdfTile: { width: 38, height: 44, alignItems: 'center', justifyContent: 'center' },
  pdfText: { fontSize: 8, fontWeight: '600' },
  docDetails: { flex: 1, justifyContent: 'center' },
  docTitle: { fontSize: 10, fontWeight: '700', marginBottom: 5 },
  docMeta: { fontSize: 8, marginBottom: 3 },
  sharedLine: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  sharedText: { fontSize: 8 },
  downloadIcon: { transform: [{ rotate: '90deg' }] },
  emptyState: { minHeight: 76, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
