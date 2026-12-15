import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar } from 'lucide-react-native';
import { useLawyerCases } from '@/src/context/LawyerCasesContext';

export function UpNextHearingCard() {
  const router = useRouter();
  const { nextHearingDateText } = useLawyerCases();

  return (
    <View style={styles.card}>
      {/* Top Row: Label & Status Badge */}
      <View style={styles.topRow}>
        <Text style={styles.upNextLabel}>UP NEXT</Text>
        <View style={styles.confirmedBadge}>
          <View style={styles.confirmedDot} />
          <Text style={styles.confirmedText}>Confirmed</Text>
        </View>
      </View>

      {/* Case Title */}
      <Text style={styles.caseTitle}>
        Estate Dispute &{'\n'}Inheritance
      </Text>

      {/* Court & Case Info */}
      <Text style={styles.caseMeta}>Case #2026/145 · District Court of Colombo</Text>

      <View style={styles.divider} />

      {/* Bottom Row: Date & Action */}
      <View style={styles.bottomRow}>
        <View style={styles.dateInfo}>
          <Calendar size={18} color="#D4AD66" strokeWidth={2} />
          <View>
            <Text style={styles.dayText}>Tomorrow</Text>
            <Text style={styles.timeText}>{nextHearingDateText}</Text>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/(lawyer)/case-details/2026-145')}
          style={styles.viewBriefBtn}>
          <Text style={styles.viewBriefText}>View brief</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#162820',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1F3A2E',
    padding: 18,
    marginTop: 14,
    marginBottom: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  upNextLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#D4AD66',
  },
  confirmedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(212, 173, 102, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  confirmedDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D4AD66',
  },
  confirmedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#E5D6B8',
  },
  caseTitle: {
    fontFamily: 'serif',
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '600',
    color: '#F4F1EA',
    marginBottom: 8,
  },
  caseMeta: {
    fontSize: 12.5,
    color: '#A1B2A9',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 14,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F4F1EA',
  },
  timeText: {
    fontSize: 11.5,
    color: '#A1B2A9',
    marginTop: 2,
  },
  viewBriefBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 173, 102, 0.35)',
    backgroundColor: 'rgba(20, 36, 28, 0.6)',
  },
  viewBriefText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#F4F1EA',
  },
});
