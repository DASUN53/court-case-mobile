import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Bell, ChevronRight, MessageCircle, Sun, Upload } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { useAppTheme } from '@/context/ThemeContext';

export default function ClientDashboard() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const c = isDark ? palette.dark : palette.light;
  const initials = user?.full_name?.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'SF';

  return (
    <SafeAreaView style={[s.screen, { backgroundColor: c.bg }]} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={[s.topbar, { borderBottomColor: c.border }]}>
        <View>
          <Text style={[s.kicker, { color: c.gold }]}>WELCOME BACK</Text>
          <Text style={[s.name, { color: c.text }]}>{user?.full_name || 'Sarah Fernando'}</Text>
        </View>
        <View style={s.topActions}>
          <TouchableOpacity accessibilityLabel="Toggle theme" onPress={toggleTheme} style={[s.roundButton, { borderColor: c.border }]}><Sun size={18} color={c.gold} /></TouchableOpacity>
          <TouchableOpacity accessibilityLabel="Notifications" onPress={() => router.push('/(client)/(tabs)/messages' as never)} style={[s.roundButton, { borderColor: c.border }]}><Bell size={18} color={c.text} /></TouchableOpacity>
          <TouchableOpacity accessibilityLabel="Sign out" onPress={logout} style={[s.avatarSmall, { backgroundColor: c.green }]}><Text style={[s.avatarText, { color: c.text }]}>{initials}</Text></TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <Text style={[s.sectionLabel, { color: c.muted }]}>YOUR MATTER AT A GLANCE</Text>

        <TouchableOpacity activeOpacity={0.85} onPress={() => router.push('/(client)/case-tracking/1' as never)} style={[s.caseCard, { backgroundColor: c.surface, borderColor: c.border }]}>
          <View style={[s.stageBadge, { backgroundColor: c.badge }]}><Text style={[s.stageText, { color: c.gold }]}>CURRENT STAGE · EVIDENCE</Text></View>
          <Text style={[s.caseTitle, { color: c.text }]}>Estate Dispute &amp; Inheritance</Text>
          <Text style={[s.caseId, { color: c.muted }]}>Case #2026/145</Text>
          <View style={s.progressRow}>{[0, 1, 2, 3, 4].map((step) => <View key={step} style={[s.progress, { backgroundColor: step < 2 ? c.green : step === 2 ? c.gold : c.track }]} />)}</View>
          <View style={[s.statusBox, { backgroundColor: c.surfaceAlt }]}>
            <Text style={[s.statusTitle, { color: c.text }]}>What’s happening now</Text>
            <Text style={[s.statusCopy, { color: c.muted }]}>Your lawyer is preparing witness documents before the next court appearance.</Text>
          </View>
        </TouchableOpacity>

        <Text style={[s.heading, { color: c.text }]}>Next court appearance</Text>
        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/(client)/(tabs)/appointments' as never)} style={[s.actionCard, { backgroundColor: c.surface, borderColor: c.border }]}>
          <View style={[s.dateTile, { backgroundColor: c.green }]}><Text style={[s.dateNumber, { color: c.text }]}>18</Text><Text style={[s.dateMonth, { color: c.muted }]}>AUG</Text></View>
          <View style={s.flexOne}><Text style={[s.actionTitle, { color: c.text }]}>District Court of Colombo</Text><Text style={[s.smallCopy, { color: c.muted }]}>Tuesday · 9:30 AM</Text><Text style={[s.goldCopy, { color: c.gold }]}>Your attendance is required</Text></View>
          <ChevronRight size={20} color={c.text} />
        </TouchableOpacity>

        <Text style={[s.heading, { color: c.text }]}>Action required</Text>
        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/(client)/(tabs)/appointments' as never)} style={[s.actionCard, { backgroundColor: c.surface, borderColor: c.border }]}>
          <View style={[s.uploadTile, { backgroundColor: c.badge }]}><Upload size={19} color={c.gold} /></View>
          <View style={s.flexOne}><Text style={[s.actionTitle, { color: c.text }]}>Upload proof of residence</Text><Text style={[s.smallCopy, { color: c.muted }]}>Requested by John Perera · Due 20 Aug</Text></View>
          <ChevronRight size={20} color={c.text} />
        </TouchableOpacity>

        <View style={s.sectionHeader}><Text style={[s.heading, s.noMargin, { color: c.text }]}>Recent updates</Text><TouchableOpacity onPress={() => router.push('/(client)/(tabs)/appointments' as never)}><Text style={[s.viewAll, { color: c.gold }]}>View all</Text></TouchableOpacity></View>
        <TouchableOpacity onPress={() => router.push('/(client)/(tabs)/appointments' as never)} style={s.updateRow}>
          <View style={[s.timeline, { borderColor: c.border }]}><View style={[s.dot, { borderColor: c.gold, backgroundColor: c.bg }]} /></View>
          <View style={s.updateContent}><Text style={[s.actionTitle, { color: c.text }]}>Hearing date confirmed</Text><Text style={[s.smallCopy, { color: c.muted }]}>18 August at District Court of Colombo</Text><Text style={[s.timestamp, { color: c.muted }]}>Yesterday, 3:42 PM</Text></View>
        </TouchableOpacity>

        <View style={[s.lawyerRow, { borderTopColor: c.border }]}>
          <View style={[s.lawyerAvatar, { backgroundColor: c.avatar }]}><Text style={[s.avatarText, { color: c.avatarText }]}>JP</Text></View>
          <View style={s.flexOne}><Text style={[s.lawyerKicker, { color: c.gold }]}>YOUR ATTORNEY-AT-LAW</Text><Text style={[s.lawyerName, { color: c.text }]}>John Perera</Text><Text style={[s.smallCopy, { color: c.muted }]}>Perera &amp; Associates</Text></View>
          <TouchableOpacity accessibilityLabel="Message your lawyer" onPress={() => router.push('/(client)/(tabs)/messages' as never)} style={[s.messageButton, { borderColor: c.border }]}><MessageCircle size={19} color={c.text} /></TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const palette = {
  dark: { bg: '#121411', surface: '#1D201D', surfaceAlt: '#252824', border: '#343833', text: '#F1EFE9', muted: '#A3A49D', gold: '#D5B16A', green: '#20392E', badge: '#332D20', track: '#3B3E39', avatar: '#DED5C0', avatarText: '#514735' },
  light: { bg: '#F7F5EF', surface: '#FFFFFF', surfaceAlt: '#F1EFE8', border: '#DDD9CE', text: '#252620', muted: '#77786F', gold: '#A7813D', green: '#DDE9E0', badge: '#F2EBDD', track: '#D8D7CF', avatar: '#DED5C0', avatarText: '#514735' },
};

const s = StyleSheet.create({
  screen: { flex: 1 },
  topbar: { height: 77, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: StyleSheet.hairlineWidth },
  kicker: { fontSize: 9, letterSpacing: 2, fontWeight: '700', marginBottom: 5 },
  name: { fontFamily: 'Georgia', fontSize: 20 },
  topActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  roundButton: { width: 39, height: 39, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  avatarSmall: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 11, fontWeight: '700' },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32 },
  sectionLabel: { fontSize: 9, letterSpacing: 2.1, fontWeight: '600', marginBottom: 15 },
  caseCard: { borderWidth: 1, padding: 20, marginBottom: 25 },
  stageBadge: { alignSelf: 'flex-start', paddingHorizontal: 7, paddingVertical: 5, marginBottom: 20 },
  stageText: { fontSize: 8, letterSpacing: 1.2, fontWeight: '600' },
  caseTitle: { fontFamily: 'Georgia', fontSize: 26, lineHeight: 32, marginBottom: 4 },
  caseId: { fontSize: 11, marginBottom: 21 },
  progressRow: { flexDirection: 'row', gap: 4, marginBottom: 16 },
  progress: { flex: 1, height: 3 },
  statusBox: { paddingHorizontal: 13, paddingVertical: 12 },
  statusTitle: { fontSize: 11, fontWeight: '700', marginBottom: 7 },
  statusCopy: { fontSize: 11, lineHeight: 17 },
  heading: { fontFamily: 'Georgia', fontSize: 20, marginBottom: 10 },
  actionCard: { minHeight: 80, borderWidth: 1, paddingHorizontal: 13, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 25 },
  dateTile: { width: 48, height: 53, alignItems: 'center', justifyContent: 'center' },
  dateNumber: { fontFamily: 'Georgia', fontSize: 14 },
  dateMonth: { fontSize: 8, letterSpacing: 1, marginTop: 1 },
  flexOne: { flex: 1 },
  actionTitle: { fontSize: 12, fontWeight: '700', marginBottom: 5 },
  smallCopy: { fontSize: 9, lineHeight: 14 },
  goldCopy: { fontSize: 9, marginTop: 3 },
  uploadTile: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 11 },
  noMargin: { marginBottom: 0 },
  viewAll: { fontSize: 10, textDecorationLine: 'underline' },
  updateRow: { flexDirection: 'row', minHeight: 91 },
  timeline: { width: 20, borderLeftWidth: 1, marginLeft: 4 },
  dot: { width: 10, height: 10, borderRadius: 5, borderWidth: 1.5, position: 'absolute', left: -5.5, top: 1 },
  updateContent: { paddingLeft: 0, paddingBottom: 12 },
  timestamp: { fontSize: 8, marginTop: 5 },
  lawyerRow: { borderTopWidth: 1, paddingTop: 21, flexDirection: 'row', alignItems: 'center', gap: 10 },
  lawyerAvatar: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  lawyerKicker: { fontSize: 7, letterSpacing: 1 },
  lawyerName: { fontFamily: 'Georgia', fontSize: 14, marginVertical: 3 },
  messageButton: { width: 39, height: 39, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
