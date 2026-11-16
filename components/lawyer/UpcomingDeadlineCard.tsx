import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Clock } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface UpcomingDeadlineCardProps {
  title: string;
  dueDate: string;
  caseNumber: string;
  onPress?: () => void;
}

export function UpcomingDeadlineCard({
  title,
  dueDate,
  caseNumber,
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
});
