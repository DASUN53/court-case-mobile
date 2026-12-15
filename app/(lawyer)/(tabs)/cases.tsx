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
import { Briefcase, Plus } from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { useLawyerCases } from '@/src/context/LawyerCasesContext';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import { CaseSearchBar } from '@/components/lawyer/CaseSearchBar';
import {
  CaseFilterPills,
  CaseFilterType,
} from '@/components/lawyer/CaseFilterPills';
import { LawyerCaseCard } from '@/components/lawyer/LawyerCaseCard';
import { AddNewCaseModal } from '@/components/lawyer/AddNewCaseModal';

export default function LawyerCasesScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();
  const { cases } = useLawyerCases();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] =
    useState<CaseFilterType>('active');
  const [addModalVisible, setAddModalVisible] = useState(false);

  const counts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matchSearch = (c: (typeof cases)[number]) =>
      !query ||
      c.title.toLowerCase().includes(query) ||
      c.court.toLowerCase().includes(query) ||
      (c.clientName && c.clientName.toLowerCase().includes(query)) ||
      c.caseNumber.toLowerCase().includes(query);

    return {
      active: cases.filter((c) => c.category === 'active' && matchSearch(c))
        .length,
      pending: cases.filter((c) => c.category === 'pending' && matchSearch(c))
        .length,
      scheduled: cases.filter(
        (c) => c.category === 'scheduled' && matchSearch(c)
      ).length,
    };
  }, [cases, searchQuery]);

  const filteredCases = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return cases.filter((c) => {
      if (c.category !== selectedFilter) {
        return false;
      }

      if (!query) return true;

      return (
        c.title.toLowerCase().includes(query) ||
        c.court.toLowerCase().includes(query) ||
        (c.clientName && c.clientName.toLowerCase().includes(query)) ||
        c.caseNumber.toLowerCase().includes(query)
      );
    });
  }, [cases, searchQuery, selectedFilter]);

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
            onPress={() => setAddModalVisible(true)}
            accessibilityRole="button"
            accessibilityLabel="Add new case manually"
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

        {/* Dynamic Filter Pills */}
        <CaseFilterPills
          selectedFilter={selectedFilter}
          onSelectFilter={setSelectedFilter}
          counts={counts}
        />

        {/* Case Cards List */}
        <View style={styles.casesList}>
          {filteredCases.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                {
                  backgroundColor: isDark ? colors.surface : '#FFFFFF',
                  borderColor: colors.border,
                },
              ]}>
              <Briefcase size={24} color={colors.accent} strokeWidth={1.8} />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                No {selectedFilter} cases found
              </Text>
              <Text
                style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                Try clearing your search or switching to another case status filter.
              </Text>
            </View>
          ) : (
            filteredCases.map((item) => (
              <LawyerCaseCard
                key={item.id}
                {...item}
                onPress={() => router.push(`/(lawyer)/case-details/${item.id}`)}
              />
            ))
          )}
        </View>
      </ScrollView>

      <AddNewCaseModal
        visible={addModalVisible}
        onClose={() => setAddModalVisible(false)}
        initialCategory={selectedFilter}
        onCreated={(created) => setSelectedFilter(created.category)}
      />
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
  emptyCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  emptyTitle: {
    fontFamily: 'serif',
    fontSize: 17,
    fontWeight: '600',
    marginTop: 4,
  },
  emptySubtitle: {
    fontSize: 12.5,
    textAlign: 'center',
  },
});
