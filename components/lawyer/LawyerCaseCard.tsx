import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Calendar } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { CaseStatusBadge, CaseStatusVariant } from '@/components/lawyer/CaseStatusBadge';

export interface LawyerCaseCardProps {
  id: string;
  caseNumber: string;
  status: CaseStatusVariant;
  title: string;
  court: string;
  clientName?: string;
  clientInitials?: string;
  dateLabel: string;
  dateValue: string;
  onPress?: () => void;
}

export function LawyerCaseCard({
  caseNumber,
  status,
  title,
  court,
  clientName,
  clientInitials,
  dateLabel,
  dateValue,
  onPress,
}: LawyerCaseCardProps) {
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
          shadowOpacity: isDark ? 0 : 0.04,
          shadowRadius: 8,
          elevation: isDark ? 0 : 2,
        },
      ]}>
      {/* Top Row: Status Badge & Case Number */}
      <View style={styles.topRow}>
        <CaseStatusBadge status={status} />
        <Text style={[styles.caseNumber, { color: colors.textMuted }]}>
          {caseNumber}
        </Text>
      </View>

      {/* Case Title & Court */}
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.court, { color: colors.textSecondary }]}>{court}</Text>

      {/* Optional Client Info Row */}
      {clientName && (
        <View style={styles.clientRow}>
          <View
            style={[
              styles.avatar,
              {
                backgroundColor: isDark ? '#2E2A22' : '#E5DECE',
              },
            ]}>
            <Text
              style={[
                styles.avatarText,
                { color: isDark ? '#D4AD66' : '#1C1917' },
              ]}>
              {clientInitials || clientName.substring(0, 2).toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={[styles.clientLabel, { color: colors.textMuted }]}>
              CLIENT
            </Text>
            <Text style={[styles.clientName, { color: colors.text }]}>
              {clientName}
            </Text>
          </View>
        </View>
      )}

      {/* Subtle Divider */}
      <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />

      {/* Bottom Schedule Row */}
      <View style={styles.bottomRow}>
        <View style={styles.scheduleLeft}>
          <Calendar size={16} color={colors.accent} strokeWidth={2} />
          <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>
            {dateLabel}
          </Text>
        </View>
        <Text style={[styles.dateValue, { color: colors.text }]}>{dateValue}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  caseNumber: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontFamily: 'serif',
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '600',
    marginBottom: 4,
  },
  court: {
    fontSize: 13,
    marginBottom: 14,
  },
  clientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '700',
  },
  clientLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 2,
  },
  clientName: {
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginBottom: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scheduleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateLabel: {
    fontSize: 12,
  },
  dateValue: {
    fontSize: 12.5,
    fontWeight: '600',
  },
});
