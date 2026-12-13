import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight, Clock } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface UpcomingDeadlineCardProps {
  title: string;
  dueDate: string;
  caseNumber: string;
  relativeTag?: string;
  onPress?: () => void;
}

export function UpcomingDeadlineCard({
  title,
  dueDate,
  caseNumber,
  relativeTag,
  onPress,
}: UpcomingDeadlineCardProps) {
  const { colors, isDark } = useAppTheme();

  return (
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
      {/* Clock Icon Badge */}
      <View
        style={[
          styles.iconWrap,
          {
            backgroundColor: isDark ? colors.iconBadge : '#F5F2EB',
          },
        ]}>
        <Clock size={18} color={colors.accent} strokeWidth={2} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>
          Due {dueDate} · Case {caseNumber}
        </Text>
      </View>

      {/* Relative Due Tag & Chevron */}
      <View style={styles.rightCol}>
        {relativeTag && (
          <View
            style={[
              styles.tagPill,
              {
                backgroundColor: isDark
                  ? 'rgba(212, 173, 102, 0.14)'
                  : '#F7EEDB',
              },
            ]}>
            <Text style={[styles.tagText, { color: colors.accent }]}>
              {relativeTag}
            </Text>
          </View>
        )}
        <ChevronRight size={16} color={colors.textMuted} strokeWidth={1.8} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    gap: 14,
    marginBottom: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 14.5,
    fontWeight: '700',
    marginBottom: 4,
  },
  meta: {
    fontSize: 12,
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tagPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
