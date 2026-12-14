import React, { useMemo } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import { UpNextHearingCard } from '@/components/lawyer/UpNextHearingCard';
import { DashboardMetrics } from '@/components/lawyer/DashboardMetrics';
import { AttentionSection } from '@/components/lawyer/AttentionSection';
import { RecentMattersSection } from '@/components/lawyer/RecentMattersSection';

export default function LawyerDashboardScreen() {
  const { colors, isDark } = useAppTheme();

  const formattedToday = useMemo(() => {
    const now = new Date();
    const dayName = now.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
    const day = now.getDate();
    const month = now.toLocaleDateString('en-US', { month: 'long' }).toUpperCase();
    const year = now.getFullYear();
    return `${dayName} · ${day} ${month} ${year}`;
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Greeting & Actions */}
        <LawyerDashboardHeader lawyerName="John Perera" initials="JP" />

        {/* Date Subtitle */}
        <Text style={[styles.dateText, { color: colors.textSecondary }]}>
          {formattedToday}
        </Text>

        {/* Hero Card: Up Next Hearing */}
        <UpNextHearingCard />

        {/* 3 Metrics: Active matters, This week, Tasks due */}
        <DashboardMetrics />

        {/* Needs your attention: Urgent tasks & document alerts */}
        <AttentionSection />

        {/* Recent matters: Case list card & + New CTA */}
        <RecentMattersSection />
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
    paddingBottom: 24,
  },
  dateText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginTop: 4,
    marginBottom: 4,
  },
});
