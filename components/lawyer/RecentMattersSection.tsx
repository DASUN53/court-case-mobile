import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { useLawyerCases } from '@/src/context/LawyerCasesContext';
import { AddNewCaseModal } from './AddNewCaseModal';

function getTitleMonogram(title: string): string {
  const words = title.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return title.slice(0, 2).toUpperCase();
}

export function RecentMattersSection() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { cases } = useLawyerCases();
  const [addModalVisible, setAddModalVisible] = useState(false);

  const recentCases = cases.slice(0, 2);

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: colors.text }]}>Recent matters</Text>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push('/(lawyer)/(tabs)/cases')}>
          <Text style={[styles.seeActivity, { color: colors.accent }]}>
            See activity
          </Text>
        </TouchableOpacity>
      </View>

      {/* Matter Items + Floating "+ New" Button */}
      <View style={styles.matterWrapper}>
        <View style={styles.listGap}>
          {recentCases.map((matter) => (
            <TouchableOpacity
              key={matter.id}
              activeOpacity={0.8}
              onPress={() => router.push(`/(lawyer)/case-details/${matter.id}`)}
              style={[
                styles.matterCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}>
              <View
                style={[styles.monogram, { backgroundColor: colors.iconBadge }]}>
                <Text style={[styles.monogramText, { color: colors.accent }]}>
                  {getTitleMonogram(matter.title)}
                </Text>
              </View>

              <View style={styles.matterInfo}>
                <Text
                  numberOfLines={1}
                  style={[styles.matterTitle, { color: colors.text }]}>
                  {matter.title}
                </Text>
                <Text
                  numberOfLines={1}
                  style={[styles.matterMeta, { color: colors.textSecondary }]}>
                  {matter.caseNumber} · {matter.clientName}
                </Text>
                <Text style={[styles.statusTag, { color: colors.accent }]}>
                  {matter.status}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Floating "+ New" Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setAddModalVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Add new case manually"
          style={[styles.newBtn, { backgroundColor: colors.accent }]}>
          <Plus size={18} color={colors.textOnAccent} strokeWidth={2.5} />
          <Text style={[styles.newBtnText, { color: colors.textOnAccent }]}>
            New
          </Text>
        </TouchableOpacity>
      </View>

      <AddNewCaseModal
        visible={addModalVisible}
        onClose={() => setAddModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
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
  seeActivity: {
    fontSize: 13,
    fontWeight: '500',
  },
  matterWrapper: {
    position: 'relative',
  },
  listGap: {
    gap: 10,
  },
  matterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    paddingRight: 96,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  monogram: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: {
    fontFamily: 'serif',
    fontSize: 16,
    fontWeight: '700',
  },
  matterInfo: {
    flex: 1,
  },
  matterTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 3,
  },
  matterMeta: {
    fontSize: 12,
    marginBottom: 6,
  },
  statusTag: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  newBtn: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  newBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
