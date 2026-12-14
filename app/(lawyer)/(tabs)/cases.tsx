import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Plus } from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import { CaseSearchBar } from '@/components/lawyer/CaseSearchBar';
import { CaseFilterPills, CaseFilterType } from '@/components/lawyer/CaseFilterPills';
import { LawyerCaseCard, LawyerCaseCardProps } from '@/components/lawyer/LawyerCaseCard';

const SAMPLE_CASES: LawyerCaseCardProps[] = [
  {
    id: '2026-145',
    caseNumber: '#2026/145',
    status: 'HEARING SCHEDULED',
    title: 'Estate Dispute & Inheritance',
    court: 'District Court of Colombo',
    clientName: 'Sarah Fernando',
    clientInitials: 'SF',
    dateLabel: 'Next hearing',
    dateValue: '18 Aug 2026, 9:30 AM',
  },
  {
    id: '2026-098',
    caseNumber: '#2026/098',
    status: 'ACTIVE · REVIEW',
    title: 'Fernando v. Silva',
    court: 'Court of Appeal, Colombo',
    dateLabel: 'Filing deadline',
    dateValue: '24 Aug 2026',
  },
];

export default function LawyerCasesScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<CaseFilterType>('active');

  const filteredCases = useMemo(() => {
    return SAMPLE_CASES.filter((c) => {
      const matchesSearch =
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.court.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.clientName && c.clientName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        c.caseNumber.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesSearch;
    });
  }, [searchQuery]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <LawyerDashboardHeader lawyerName="John Perera" initials="JP" />

        {/* Section Heading & Circular Add Button */}
        <View style={styles.titleRow}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.accent }]}>
              MATTER MANAGEMENT
            </Text>
            <Text style={[styles.screenTitle, { color: colors.text }]}>Cases</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/(lawyer)/case-details/new')}
            style={[
              styles.addBtn,
              {
                backgroundColor: isDark ? colors.accent : '#1C1917',
              },
            ]}>
            <Plus
              size={20}
              color={isDark ? colors.textOnAccent : '#FFFFFF'}
              strokeWidth={2.4}
            />
          </TouchableOpacity>
        </View>

        {/* Search Input Bar */}
        <CaseSearchBar value={searchQuery} onChangeText={setSearchQuery} />

        {/* Filter Pills */}
        <CaseFilterPills
          selectedFilter={selectedFilter}
          onSelectFilter={setSelectedFilter}
          counts={{ active: 12, pending: 3, scheduled: 5 }}
        />

        {/* Case Cards List */}
        <View style={styles.casesList}>
          {filteredCases.map((item) => (
            <LawyerCaseCard
              key={item.id}
              {...item}
              onPress={() => router.push(`/(lawyer)/case-details/${item.id}`)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 28,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginBottom: 4,
  },
  screenTitle: {
    fontFamily: 'serif',
    fontSize: 32,
    fontWeight: '600',
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  casesList: {
    marginTop: 4,
  },
});
