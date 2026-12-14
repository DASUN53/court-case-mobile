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
import { CalendarDays, History } from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import {
  CalendarDayItem,
  CalendarDayStrip,
} from '@/components/lawyer/CalendarDayStrip';
import { ScheduleAgendaCard } from '@/components/lawyer/ScheduleAgendaCard';
import { UpcomingDeadlineCard } from '@/components/lawyer/UpcomingDeadlineCard';
import { UpcomingDatesSection } from '@/components/lawyer/UpcomingDatesSection';
import { MonthSummaryModal } from '@/components/lawyer/MonthSummaryModal';
import {
  addDays,
  buildLawyerAgendaWorks,
  buildLawyerDeadlines,
  buildPreviousMonthsSummaries,
  formatDateKey,
  getFullDayHeading,
  getMonthYearLabel,
  getStartOfDay,
  getWeekdayShort,
  parseDateKey,
} from '@/src/data/lawyerScheduleData';

function getRelativeDayTag(selectedKey: string, targetKey: string): string {
  const start = parseDateKey(selectedKey).getTime();
  const end = parseDateKey(targetKey).getTime();
  const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  return `In ${diffDays} days`;
}

export default function LawyerCalendarScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();

  const today = useMemo(() => getStartOfDay(new Date()), []);
  const todayKey = useMemo(() => formatDateKey(today), [today]);

  const [windowOffset, setWindowOffset] = useState(0);
  const [selectedDateKey, setSelectedDateKey] = useState(todayKey);
  const [summaryModalVisible, setSummaryModalVisible] = useState(false);

  const allWorks = useMemo(() => buildLawyerAgendaWorks(today), [today]);
  const allDeadlines = useMemo(() => buildLawyerDeadlines(today), [today]);
  const previousMonths = useMemo(
    () => buildPreviousMonthsSummaries(today),
    [today]
  );

  // Build visible 5-day window starting from today + windowOffset
  const visibleDays: CalendarDayItem[] = useMemo(() => {
    const eventKeys = new Set([
      ...allWorks.map((w) => w.dateKey),
      ...allDeadlines.map((d) => d.dateKey),
    ]);

    return Array.from({ length: 5 }, (_, idx) => {
      const date = addDays(today, windowOffset + idx);
      const key = formatDateKey(date);
      return {
        dateKey: key,
        dayName: getWeekdayShort(date),
        dayNumber: date.getDate(),
        isToday: key === todayKey,
        hasEvent: eventKeys.has(key),
      };
    });
  }, [today, todayKey, windowOffset, allWorks, allDeadlines]);

  const selectedDateObj = useMemo(
    () => parseDateKey(selectedDateKey),
    [selectedDateKey]
  );

  const dayWorks = useMemo(
    () => allWorks.filter((work) => work.dateKey === selectedDateKey),
    [allWorks, selectedDateKey]
  );

  const upcomingDeadlines = useMemo(
    () => allDeadlines.filter((dl) => dl.dateKey >= selectedDateKey),
    [allDeadlines, selectedDateKey]
  );

  const upcomingDatesWorks = useMemo(
    () => allWorks.filter((work) => work.dateKey > selectedDateKey).slice(0, 4),
    [allWorks, selectedDateKey]
  );

  const handleSelectDateAndSyncWindow = (targetKey: string) => {
    setSelectedDateKey(targetKey);
    const diffDays = Math.round(
      (parseDateKey(targetKey).getTime() - today.getTime()) /
        (1000 * 60 * 60 * 24)
    );
    if (diffDays < windowOffset || diffDays >= windowOffset + 5) {
      setWindowOffset(diffDays);
    }
  };

  const handleShiftDays = (delta: number) => {
    setWindowOffset((prev) => prev + delta);
  };

  const handleJumpToday = () => {
    setWindowOffset(0);
    setSelectedDateKey(todayKey);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <LawyerDashboardHeader lawyerName="John Perera" initials="JP" />

        {/* Schedule Title Row with Previous Months Summary Icon Button */}
        <View style={styles.titleRow}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.accent }]}>
              SCHEDULE
            </Text>
            <Text style={[styles.monthTitle, { color: colors.text }]}>
              {getMonthYearLabel(selectedDateObj)}
            </Text>
          </View>

          <View style={styles.titleActions}>
            {(windowOffset !== 0 || selectedDateKey !== todayKey) && (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleJumpToday}
                style={[
                  styles.todayPill,
                  {
                    backgroundColor: colors.accentSoft,
                    borderColor: colors.accent,
                  },
                ]}>
                <Text style={[styles.todayPillText, { color: colors.accent }]}>
                  Today
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setSummaryModalVisible(true)}
              accessibilityLabel="View previous months works summary"
              style={[
                styles.historyBtn,
                {
                  backgroundColor: isDark ? colors.surface : '#FFFFFF',
                  borderColor: colors.border,
                },
              ]}>
              <History size={17} color={colors.accent} strokeWidth={2} />
              <Text style={[styles.historyBtnText, { color: colors.text }]}>
                Prev Months
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Real-Date 5-Day Strip */}
        <CalendarDayStrip
          selectedDateKey={selectedDateKey}
          onSelectDate={setSelectedDateKey}
          days={visibleDays}
          onShiftDays={handleShiftDays}
        />

        {/* Selected Day Works */}
        <View style={styles.agendaSection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionHeading, { color: colors.text }]}>
              {getFullDayHeading(selectedDateObj)}
            </Text>
            <Text style={[styles.workCountText, { color: colors.textMuted }]}>
              {dayWorks.length} {dayWorks.length === 1 ? 'work' : 'works'}
            </Text>
          </View>

          {dayWorks.length === 0 ? (
            <View
              style={[
                styles.emptyDayCard,
                {
                  backgroundColor: isDark ? colors.surface : '#FFFFFF',
                  borderColor: colors.border,
                },
              ]}>
              <CalendarDays size={22} color={colors.accent} strokeWidth={1.8} />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                No scheduled works for this date
              </Text>
              <Text
                style={[styles.emptySub, { color: colors.textSecondary }]}>
                Select a highlighted date or view upcoming dates below.
              </Text>
            </View>
          ) : (
            dayWorks.map((item) => (
              <ScheduleAgendaCard
                key={item.id}
                time={item.time}
                category={item.category}
                title={item.title}
                subtitle={item.subtitle}
                meta={item.meta}
                onPress={() => router.push(item.route as any)}
              />
            ))
          )}
        </View>

        {/* Upcoming Scheduled Dates */}
        <UpcomingDatesSection
          works={upcomingDatesWorks}
          onSelectDate={handleSelectDateAndSyncWindow}
        />

        {/* Upcoming Dates & Deadlines */}
        <View style={styles.deadlinesSection}>
          <Text style={[styles.sectionHeading, { color: colors.text }]}>
            Upcoming deadlines
          </Text>

          {upcomingDeadlines.length === 0 ? (
            <View
              style={[
                styles.emptyDayCard,
                {
                  backgroundColor: isDark ? colors.surface : '#FFFFFF',
                  borderColor: colors.border,
                },
              ]}>
              <Text
                style={[styles.emptySub, { color: colors.textSecondary }]}>
                All upcoming deadlines beyond this date are clear.
              </Text>
            </View>
          ) : (
            upcomingDeadlines.map((dl) => (
              <UpcomingDeadlineCard
                key={dl.id}
                title={dl.title}
                dueDate={dl.dueDateLabel}
                caseNumber={dl.caseNumber}
                relativeTag={getRelativeDayTag(selectedDateKey, dl.dateKey)}
                onPress={() => router.push(dl.route as any)}
              />
            ))
          )}
        </View>
      </ScrollView>

      {/* Previous Months Works Summary Modal */}
      <MonthSummaryModal
        visible={summaryModalVisible}
        onClose={() => setSummaryModalVisible(false)}
        summaries={previousMonths}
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
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 16,
    gap: 10,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginBottom: 4,
  },
  monthTitle: {
    fontFamily: 'serif',
    fontSize: 28,
    fontWeight: '600',
  },
  titleActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  todayPill: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
  },
  todayPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  historyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
  },
  historyBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  agendaSection: {
    marginBottom: 20,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionHeading: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '600',
  },
  workCountText: {
    fontSize: 12,
    fontWeight: '500',
  },
  emptyDayCard: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 22,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    fontFamily: 'serif',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  emptySub: {
    fontSize: 12.5,
    textAlign: 'center',
  },
  deadlinesSection: {
    marginTop: 8,
    gap: 12,
  },
});
