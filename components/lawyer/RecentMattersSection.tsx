import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export function RecentMattersSection() {
  const router = useRouter();
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: colors.text }]}>Recent matters</Text>
        <TouchableOpacity activeOpacity={0.7}>
          <Text style={[styles.seeActivity, { color: colors.accent }]}>See activity</Text>
        </TouchableOpacity>
      </View>

      {/* Matter Item */}
      <View style={styles.matterWrapper}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/(lawyer)/case-details/2026-145')}
          style={[styles.matterCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {/* Monogram Badge */}
          <View style={[styles.monogram, { backgroundColor: colors.iconBadge }]}>
            <Text style={[styles.monogramText, { color: colors.accent }]}>ED</Text>
          </View>

          {/* Details */}
          <View style={styles.matterInfo}>
            <Text style={[styles.matterTitle, { color: colors.text }]}>
              Estate Dispute & Inheritance
            </Text>
            <Text style={[styles.matterMeta, { color: colors.textSecondary }]}>
              #2026/145 · Sarah Fernando
            </Text>
            <Text style={[styles.statusTag, { color: colors.accent }]}>
              HEARING SCHEDULED
            </Text>
          </View>
        </TouchableOpacity>

        {/* Floating "+ New" Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.newBtn, { backgroundColor: colors.accent }]}>
          <Plus size={18} color={colors.textOnAccent} strokeWidth={2.5} />
          <Text style={[styles.newBtnText, { color: colors.textOnAccent }]}>New</Text>
        </TouchableOpacity>
      </View>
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
  matterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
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
    elevation: 4,
  },
  newBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
