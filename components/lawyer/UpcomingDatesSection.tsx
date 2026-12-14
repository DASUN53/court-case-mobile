import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CalendarArrowUp } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import {
  LawyerAgendaWork,
  parseDateKey,
} from '@/src/data/lawyerScheduleData';

export interface UpcomingDatesSectionProps {
  works: LawyerAgendaWork[];
  onSelectDate: (dateKey: string) => void;
}

export function UpcomingDatesSection({
  works,
  onSelectDate,
}: UpcomingDatesSectionProps) {
  const { colors, isDark } = useAppTheme();

  if (works.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={[styles.heading, { color: colors.text }]}>
          Upcoming dates
        </Text>
        <Text style={[styles.countLabel, { color: colors.textMuted }]}>
          Tap a date to view
        </Text>
      </View>

      {works.map((work) => {
        const dateObj = parseDateKey(work.dateKey);
        const monthShort = dateObj
          .toLocaleDateString('en-US', { month: 'short' })
          .toUpperCase();
        const dayNum = dateObj.getDate();

        return (
          <TouchableOpacity
            key={work.id}
            activeOpacity={0.82}
            onPress={() => onSelectDate(work.dateKey)}
            style={[
              styles.card,
              {
                backgroundColor: isDark ? colors.surface : '#FFFFFF',
                borderColor: colors.border,
              },
            ]}>
            <View
              style={[
                styles.dateBadge,
                {
                  backgroundColor: isDark ? colors.iconBadge : '#1E352B',
                },
              ]}>
              <Text
                style={[
                  styles.dateMonth,
                  { color: isDark ? colors.accent : '#D4AD66' },
                ]}>
                {monthShort}
              </Text>
              <Text style={styles.dateDay}>{dayNum}</Text>
            </View>

            <View style={styles.infoCol}>
              <Text style={[styles.category, { color: colors.accent }]}>
                {work.category} · {work.time}
              </Text>
              <Text
                numberOfLines={1}
                style={[styles.title, { color: colors.text }]}>
                {work.title}
              </Text>
              <Text
                numberOfLines={1}
                style={[styles.meta, { color: colors.textSecondary }]}>
                {work.meta}
              </Text>
            </View>

            <CalendarArrowUp
              size={17}
              color={colors.accent}
              strokeWidth={1.8}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  heading: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '600',
  },
  countLabel: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    padding: 13,
    gap: 12,
    marginBottom: 10,
  },
  dateBadge: {
    width: 46,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateMonth: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1,
  },
  dateDay: {
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '700',
    color: '#FAF8F5',
  },
  infoCol: {
    flex: 1,
    gap: 2,
  },
  category: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
  },
  meta: {
    fontSize: 11.5,
  },
});
