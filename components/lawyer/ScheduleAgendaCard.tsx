import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface ScheduleAgendaCardProps {
  time: string;
  category: 'HEARING' | 'CONSULTATION' | string;
  title: string;
  subtitle?: string;
  meta: string;
  onPress?: () => void;
}

export function ScheduleAgendaCard({
  time,
  category,
  title,
  subtitle,
  meta,
  onPress,
}: ScheduleAgendaCardProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <View style={styles.row}>
      {/* Time Column */}
      <View style={styles.timeCol}>
        <Text style={[styles.timeText, { color: colors.textSecondary }]}>{time}</Text>
      </View>

      {/* Card with Left Accent Bar */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={[
          styles.card,
          {
            backgroundColor: isDark ? colors.surface : '#FFFFFF',
            borderColor: colors.border,
            shadowColor: '#000',
            shadowOpacity: isDark ? 0 : 0.03,
            shadowRadius: 6,
            elevation: isDark ? 0 : 2,
          },
        ]}>
        {/* Left Vertical Gold Bar */}
        <View style={[styles.accentBar, { backgroundColor: colors.accent }]} />

        {/* Content */}
        <View style={styles.content}>
          <Text style={[styles.categoryTag, { color: colors.accent }]}>
            {category}
          </Text>

          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>

          {subtitle && (
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          )}

          <Text style={[styles.meta, { color: colors.textMuted }]}>{meta}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
    gap: 12,
  },
  timeCol: {
    width: 44,
    paddingTop: 14,
    alignItems: 'flex-start',
  },
  timeText: {
    fontSize: 13,
    fontWeight: '500',
  },
  card: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 88,
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3.5,
  },
  content: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    paddingLeft: 16,
  },
  categoryTag: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 12.5,
    marginBottom: 4,
  },
  meta: {
    fontSize: 11.5,
  },
});
