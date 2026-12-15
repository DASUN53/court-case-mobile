import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppTheme } from '@/src/context/ThemeContext';
import { useLawyerCases } from '@/src/context/LawyerCasesContext';

export function DashboardMetrics() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { metrics } = useLawyerCases();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}>
      {/* Metric 1: Active Matters */}
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={() => router.push('/(lawyer)/(tabs)/cases')}
        style={styles.metricBox}>
        <Text style={[styles.number, { color: colors.text }]}>
          {metrics.activeMatters}
        </Text>
        <Text style={[styles.label, { color: colors.textSecondary }]}>
          Active matters
        </Text>
      </TouchableOpacity>

      <View style={[styles.verticalDivider, { backgroundColor: colors.border }]} />

      {/* Metric 2: This Week (synced with Calendar) */}
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={() => router.push('/(lawyer)/(tabs)/calendar')}
        style={styles.metricBox}>
        <Text style={[styles.number, { color: colors.text }]}>
          {metrics.thisWeekEvents}
        </Text>
        <Text style={[styles.label, { color: colors.textSecondary }]}>
          This week
        </Text>
      </TouchableOpacity>

      <View style={[styles.verticalDivider, { backgroundColor: colors.border }]} />

      {/* Metric 3: Tasks Due (synced with Calendar deadlines) */}
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={() => router.push('/(lawyer)/(tabs)/calendar')}
        style={styles.metricBox}>
        <Text style={[styles.number, { color: '#E07567' }]}>
          {metrics.tasksDue}
        </Text>
        <Text style={[styles.label, { color: colors.textSecondary }]}>
          Tasks due
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 8,
    marginBottom: 24,
  },
  metricBox: {
    flex: 1,
    alignItems: 'flex-start',
    paddingHorizontal: 12,
  },
  verticalDivider: {
    width: 1,
    height: '70%',
    alignSelf: 'center',
  },
  number: {
    fontFamily: 'serif',
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 4,
  },
  label: {
    fontSize: 11.5,
  },
});
