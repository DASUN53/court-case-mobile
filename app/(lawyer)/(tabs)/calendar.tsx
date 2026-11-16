import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import { CalendarDayStrip } from '@/components/lawyer/CalendarDayStrip';
import { ScheduleAgendaCard } from '@/components/lawyer/ScheduleAgendaCard';
import { UpcomingDeadlineCard } from '@/components/lawyer/UpcomingDeadlineCard';

export default function LawyerCalendarScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();
  const [selectedDay, setSelectedDay] = useState(18);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <LawyerDashboardHeader lawyerName="John Perera" initials="JP" />

        {/* Schedule Title */}
        <View style={styles.titleSection}>
          <Text style={[styles.eyebrow, { color: colors.accent }]}>SCHEDULE</Text>
          <Text style={[styles.monthTitle, { color: colors.text }]}>August 2026</Text>
        </View>

        {/* 5-Day Calendar Strip */}
        <CalendarDayStrip
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
        />

        {/* Selected Day Agenda */}
        <View style={styles.agendaSection}>
          <Text style={[styles.sectionHeading, { color: colors.text }]}>
            Tuesday, 18 August
          </Text>

          {/* Agenda Item 1: Court Hearing */}
          <ScheduleAgendaCard
            time="9:30"
            category="HEARING"
            title="Estate Dispute & Inheritance"
            subtitle="District Court of Colombo"
            meta="Case #2026/145 · Courtroom 4"
            onPress={() => router.push('/(lawyer)/case-details/2026-145')}
          />

          {/* Agenda Item 2: Consultation */}
          <ScheduleAgendaCard
            time="2:00"
            category="CONSULTATION"
            title="Nimal Jayasinghe"
            meta="Chambers · 45 min"
            onPress={() => router.push('/(lawyer)/(tabs)/messages')}
          />
        </View>

        {/* Upcoming Deadlines */}
        <View style={styles.deadlinesSection}>
          <Text style={[styles.sectionHeading, { color: colors.text }]}>
            Upcoming deadlines
          </Text>

          <UpcomingDeadlineCard
            title="File witness statement"
            dueDate="20 August"
            caseNumber="#2026/145"
            onPress={() => router.push('/(lawyer)/case-details/2026-145')}
          />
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
  titleSection: {
    marginTop: 14,
    marginBottom: 16,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginBottom: 4,
  },
  monthTitle: {
    fontFamily: 'serif',
    fontSize: 32,
    fontWeight: '600',
  },
  agendaSection: {
    marginBottom: 20,
  },
  sectionHeading: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 14,
  },
  deadlinesSection: {
    marginTop: 8,
  },
});
