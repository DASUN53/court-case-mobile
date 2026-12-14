import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export function DashboardMetrics() {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Metric 1 */}
      <View style={styles.metricBox}>
        <Text style={[styles.number, { color: colors.text }]}>12</Text>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Active matters</Text>
      </View>

      <View style={[styles.verticalDivider, { backgroundColor: colors.border }]} />

      {/* Metric 2 */}
      <View style={styles.metricBox}>
        <Text style={[styles.number, { color: colors.text }]}>3</Text>
        <Text style={[styles.label, { color: colors.textSecondary }]}>This week</Text>
      </View>

      <View style={[styles.verticalDivider, { backgroundColor: colors.border }]} />

      {/* Metric 3 */}
      <View style={styles.metricBox}>
        <Text style={[styles.number, { color: '#E07567' }]}>4</Text>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Tasks due</Text>
      </View>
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
