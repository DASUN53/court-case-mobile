import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Clock, FileText, ChevronRight } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export function AttentionSection() {
  const router = useRouter();
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: colors.text }]}>Needs your attention</Text>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push('/(lawyer)/(tabs)/cases')}>
          <Text style={[styles.viewAll, { color: colors.accent }]}>View all</Text>
        </TouchableOpacity>
      </View>

      {/* Tasks Box */}
      <View style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {/* Task 1 */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push('/(lawyer)/case-details/2026-145')}
          style={styles.taskItem}>
          <View style={[styles.iconWrap, { backgroundColor: colors.iconBadge }]}>
            <Clock size={16} color={colors.accent} />
          </View>
          <View style={styles.taskContent}>
            <Text style={[styles.taskTitle, { color: colors.text }]}>
              File witness statement
            </Text>
            <Text style={[styles.taskSub, { color: colors.textSecondary }]}>
              Estate Dispute · Due today
            </Text>
          </View>
          <View style={styles.urgentBadge}>
            <Text style={styles.urgentText}>URGENT</Text>
          </View>
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Task 2 */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push('/(lawyer)/(tabs)/messages')}
          style={styles.taskItem}>
          <View style={[styles.iconWrap, { backgroundColor: colors.iconBadge }]}>
            <FileText size={16} color={colors.accent} />
          </View>
          <View style={styles.taskContent}>
            <Text style={[styles.taskTitle, { color: colors.text }]}>
              Document request received
            </Text>
            <Text style={[styles.taskSub, { color: colors.textSecondary }]}>
              Sarah uploaded "Bank statement"
            </Text>
          </View>
          <ChevronRight size={18} color={colors.textMuted} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '600',
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '500',
  },
  box: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 3,
  },
  taskSub: {
    fontSize: 12,
  },
  urgentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E07567',
    backgroundColor: 'rgba(224, 117, 103, 0.12)',
  },
  urgentText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#E07567',
    letterSpacing: 0.8,
  },
  divider: {
    height: 1,
  },
});
