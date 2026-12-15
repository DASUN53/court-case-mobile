import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useLawyerCases } from '@/src/context/LawyerCasesContext';

export function UpNextHearingCard() {
  const router = useRouter();
  const { dailyTasks } = useLawyerCases();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [dailyTasks.length]);

  const safeIndex =
    dailyTasks.length > 0 ? activeIndex % dailyTasks.length : 0;
  const activeTask = dailyTasks[safeIndex];

  if (!activeTask) {
    return null;
  }

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? dailyTasks.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % dailyTasks.length);
  };

  return (
    <View style={styles.card}>
      {/* Top Row: Daily Task Label, Stepper Controls & Status Badge */}
      <View style={styles.topRow}>
        <Text style={styles.upNextLabel}>{activeTask.badgeLabel}</Text>

        <View style={styles.topRightActions}>
          {dailyTasks.length > 1 && (
            <View style={styles.stepperRow}>
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handlePrev}
                accessibilityLabel="Previous daily task"
                style={styles.stepBtn}>
                <ChevronLeft size={14} color="#D4AD66" strokeWidth={2.2} />
              </TouchableOpacity>
              <Text style={styles.stepCount}>
                {safeIndex + 1}/{dailyTasks.length}
              </Text>
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handleNext}
                accessibilityLabel="Next daily task"
                style={styles.stepBtn}>
                <ChevronRight size={14} color="#D4AD66" strokeWidth={2.2} />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.confirmedBadge}>
            <View style={styles.confirmedDot} />
            <Text style={styles.confirmedText}>{activeTask.statusText}</Text>
          </View>
        </View>
      </View>

      {/* Case / Task Title */}
      <Text style={styles.caseTitle}>{activeTask.title}</Text>

      {/* Court & Case Info */}
      <Text style={styles.caseMeta}>{activeTask.meta}</Text>

      <View style={styles.divider} />

      {/* Bottom Row: Date & Action */}
      <View style={styles.bottomRow}>
        <View style={styles.dateInfo}>
          <Calendar size={18} color="#D4AD66" strokeWidth={2} />
          <View>
            <Text style={styles.dayText}>{activeTask.dayLabel}</Text>
            <Text style={styles.timeText}>{activeTask.timeLabel}</Text>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push(activeTask.route as any)}
          style={styles.viewBriefBtn}>
          <Text style={styles.viewBriefText}>{activeTask.ctaLabel}</Text>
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
    gap: 8,
  },
  upNextLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.6,
    color: '#D4AD66',
    flexShrink: 1,
  },
  topRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 14,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  stepBtn: {
    padding: 2,
  },
  stepCount: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#CBD5CE',
    minWidth: 22,
    textAlign: 'center',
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
