import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export type CaseFilterType = 'active' | 'pending' | 'scheduled';

interface CaseFilterPillsProps {
  selectedFilter: CaseFilterType;
  onSelectFilter: (filter: CaseFilterType) => void;
  counts?: {
    active?: number;
    pending?: number;
    scheduled?: number;
  };
}

export function CaseFilterPills({
  selectedFilter,
  onSelectFilter,
  counts = { active: 12, pending: 3, scheduled: 5 },
}: CaseFilterPillsProps) {
  const { colors, isDark } = useAppTheme();

  const filters: { key: CaseFilterType; label: string; count: number }[] = [
    { key: 'active', label: 'Active', count: counts.active ?? 12 },
    { key: 'pending', label: 'Pending', count: counts.pending ?? 3 },
    { key: 'scheduled', label: 'Scheduled', count: counts.scheduled ?? 5 },
  ];

  return (
    <View style={styles.container}>
      {filters.map((item) => {
        const isSelected = selectedFilter === item.key;

        // Active pill styles
        const activeBg = isDark ? colors.accent : '#1E352B';
        const activeTextColor = isDark ? colors.textOnAccent : '#FFFFFF';

        // Inactive pill styles
        const inactiveBg = isDark ? colors.surface : '#FFFFFF';
        const inactiveTextColor = colors.textSecondary;

        return (
          <TouchableOpacity
            key={item.key}
            activeOpacity={0.8}
            onPress={() => onSelectFilter(item.key)}
            style={[
              styles.pill,
              {
                backgroundColor: isSelected ? activeBg : inactiveBg,
                borderColor: isSelected ? activeBg : colors.border,
              },
            ]}>
            <Text
              style={[
                styles.pillText,
                {
                  color: isSelected ? activeTextColor : inactiveTextColor,
                  fontWeight: isSelected ? '700' : '500',
                },
              ]}>
              {item.label} · {item.count}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 6,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 12,
  },
});
