import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Bell, BriefcaseBusiness, CalendarDays, Search, Sun } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { useAppTheme } from '@/context/ThemeContext';

type CaseStatus = 'Active' | 'Pending' | 'Scheduled';
type CaseItem = { id: string; title: string; court: string; status: CaseStatus; statusLabel: string; nextLabel: string; nextDate: string; lawyer?: string; initials?: string };
const cases: CaseItem[] = [
  { id: '#2026/145', title: 'Estate Dispute & Inheritance', court: 'District Court of Colombo', status: 'Active', statusLabel: 'HEARING SCHEDULED', nextLabel: 'Next hearing', nextDate: '18 Aug 2026, 9:30 AM', lawyer: 'John Perera', initials: 'JP' },
  { id: '#2026/098', title: 'Fernando v. Silva', court: 'Court of Appeal, Colombo', status: 'Active', statusLabel: 'ACTIVE · REVIEW', nextLabel: 'Filing deadline', nextDate: '24 Aug 2026' },
  { id: '#2026/077', title: 'Property Boundary Matter', court: 'District Court of Gampaha', status: 'Pending', statusLabel: 'DOCUMENT REVIEW', nextLabel: 'Status update', nextDate: 'Awaiting review' },
  { id: '#2026/062', title: 'Commercial Lease Dispute', court: 'Commercial High Court, Colombo', status: 'Scheduled', statusLabel: 'HEARING SCHEDULED', nextLabel: 'Next hearing', nextDate: '02 Sep 2026, 10:00 AM' },
];

export default function ClientCasesScreen() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const [filter, setFilter] = useState<CaseStatus>('Active');
  const [query, setQuery] = useState('');
  const c = isDark ? palette.dark : palette.light;
  const initials = user?.full_name?.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'SF';
  const visibleCases = useMemo(() => cases.filter((item) => item.status === filter && `${item.title} ${item.court} ${item.id}`.toLowerCase().includes(query.trim().toLowerCase())), [filter, query]);
  const counts: Record<CaseStatus, number> = { Active: 12, Pending: 3, Scheduled: 5 };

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
        <Text style={[s.kicker, s.pageKicker, { color: c.gold }]}>YOUR LEGAL MATTERS</Text>
        <Text style={[s.pageTitle, { color: c.text }]}>My Cases</Text>

        <View style={[s.searchBox, { backgroundColor: c.surface, borderColor: c.border }]}>
          <Search size={17} color={c.muted} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Search by case, client or court" placeholderTextColor={c.muted} style={[s.searchInput, { color: c.text }]} returnKeyType="search" />
        </View>

        <View style={s.filters}>{(['Active', 'Pending', 'Scheduled'] as CaseStatus[]).map((status) => {
          const selected = filter === status;
          return <TouchableOpacity key={status} onPress={() => setFilter(status)} style={[s.filter, { backgroundColor: selected ? c.gold : 'transparent', borderColor: selected ? c.gold : c.border }]}><Text style={[s.filterText, { color: selected ? c.onGold : c.text }]}>{status} · {counts[status]}</Text></TouchableOpacity>;
        })}</View>

        {visibleCases.length > 0 ? visibleCases.map((item) => (
          <TouchableOpacity key={item.id} activeOpacity={0.82} onPress={() => router.push(`/(client)/case-tracking/${encodeURIComponent(item.id)}` as never)} style={[s.caseCard, { backgroundColor: c.surface, borderColor: c.border }]}>
            <View style={s.cardTop}><View style={[s.statusBadge, { backgroundColor: c.badge }]}><Text style={[s.statusText, { color: c.gold }]}>{item.statusLabel}</Text></View><Text style={[s.caseId, { color: c.muted }]}>{item.id}</Text></View>
            <Text style={[s.caseTitle, { color: c.text }]}>{item.title}</Text>
            <Text style={[s.court, { color: c.muted }]}>{item.court}</Text>
            {item.lawyer ? <View style={s.lawyerRow}><View style={[s.lawyerAvatar, { backgroundColor: c.avatar }]}><Text style={[s.lawyerInitials, { color: c.avatarText }]}>{item.initials}</Text></View><View><Text style={[s.lawyerLabel, { color: c.muted }]}>ATTORNEY-AT-LAW</Text><Text style={[s.lawyerName, { color: c.text }]}>{item.lawyer}</Text></View></View> : null}
            <View style={[s.cardFooter, { borderTopColor: c.border }]}><View style={s.dateDescription}><CalendarDays size={17} color={c.text} /><Text style={[s.footerLabel, { color: c.muted }]}>{item.nextLabel}</Text></View><Text style={[s.footerDate, { color: c.text }]}>{item.nextDate}</Text></View>
          </TouchableOpacity>
        )) : <View style={[s.emptyState, { borderColor: c.border }]}><BriefcaseBusiness size={22} color={c.muted} /><Text style={[s.emptyTitle, { color: c.text }]}>No matching cases</Text><Text style={[s.court, { color: c.muted }]}>Try another filter or search term.</Text></View>}
      </ScrollView>
    </SafeAreaView>
  );
}

const palette = {
  dark: { bg: '#121411', surface: '#1D201D', border: '#343833', text: '#F1EFE9', muted: '#A3A49D', gold: '#D5B16A', onGold: '#171711', green: '#20392E', badge: '#332D20', avatar: '#DED5C0', avatarText: '#514735' },
  light: { bg: '#F7F5EF', surface: '#FFFFFF', border: '#DDD9CE', text: '#252620', muted: '#77786F', gold: '#A7813D', onGold: '#FFFFFF', green: '#DDE9E0', badge: '#F2EBDD', avatar: '#DED5C0', avatarText: '#514735' },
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
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 30 },
  pageKicker: { marginBottom: 3 },
  pageTitle: { fontFamily: 'Georgia', fontSize: 37, lineHeight: 45, marginBottom: 14 },
  searchBox: { height: 45, borderWidth: 1, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 13 },
  searchInput: { flex: 1, height: '100%', fontSize: 12, paddingVertical: 0 },
  filters: { flexDirection: 'row', gap: 7, marginBottom: 19 },
  filter: { minHeight: 30, paddingHorizontal: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  filterText: { fontSize: 9 },
  caseCard: { borderWidth: 1, paddingHorizontal: 16, paddingTop: 15, marginBottom: 12 },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  statusBadge: { paddingHorizontal: 7, paddingVertical: 6 },
  statusText: { fontSize: 8, letterSpacing: 1, fontWeight: '600' },
  caseId: { fontSize: 8 },
  caseTitle: { fontFamily: 'Georgia', fontSize: 18, lineHeight: 24, marginBottom: 2 },
  court: { fontSize: 10, lineHeight: 15 },
  lawyerRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 15, marginBottom: 14 },
  lawyerAvatar: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  lawyerInitials: { fontSize: 11, fontWeight: '600' },
  lawyerLabel: { fontSize: 7, letterSpacing: 0.7, marginBottom: 3 },
  lawyerName: { fontSize: 9, fontWeight: '600' },
  cardFooter: { minHeight: 48, borderTopWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  dateDescription: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  footerLabel: { fontSize: 9 },
  footerDate: { fontSize: 8, fontWeight: '600' },
  emptyState: { minHeight: 160, borderWidth: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  emptyTitle: { fontFamily: 'Georgia', fontSize: 18 },
});
