import React, { useEffect, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CheckCircle2, X } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { PreviousMonthSummary } from '@/src/data/lawyerScheduleData';

export interface MonthSummaryModalProps {
  visible: boolean;
  onClose: () => void;
  summaries: PreviousMonthSummary[];
}

export function MonthSummaryModal({
  visible,
  onClose,
  summaries,
}: MonthSummaryModalProps) {
  const { colors, isDark } = useAppTheme();
  const [selectedId, setSelectedId] = useState<string>(summaries[0]?.id ?? '');

  useEffect(() => {
    if (visible && summaries.length > 0 && !summaries.some((s) => s.id === selectedId)) {
      setSelectedId(summaries[0].id);
    }
  }, [visible, summaries, selectedId]);

  const activeSummary =
    summaries.find((s) => s.id === selectedId) ?? summaries[0];

  if (!activeSummary) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
            },
          ]}>
          {/* Top Modal Header */}
          <View style={styles.headerRow}>
            <View>
              <Text style={[styles.eyebrow, { color: colors.accent }]}>
                ARCHIVE & SUMMARY
              </Text>
              <Text style={[styles.title, { color: colors.text }]}>
                Previous Months Works
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={onClose}
              style={[
                styles.closeBtn,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}>
              <X size={18} color={colors.text} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {/* Month Selector Tabs */}
          <View style={styles.monthTabsRow}>
            {summaries.map((month) => {
              const active = month.id === activeSummary.id;
              return (
                <TouchableOpacity
                  key={month.id}
                  activeOpacity={0.8}
                  onPress={() => setSelectedId(month.id)}
                  style={[
                    styles.monthTab,
                    {
                      backgroundColor: active
                        ? isDark
                          ? '#221E15'
                          : '#1E352B'
                        : colors.surface,
                      borderColor: active ? colors.accent : colors.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.monthTabText,
                      {
                        color: active
                          ? isDark
                            ? '#D4AD66'
                            : '#FFFFFF'
                          : colors.textSecondary,
                      },
                    ]}>
                    {month.shortLabel}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollBody}>
            {/* Small Monthly Summary Card */}
            <View
              style={[
                styles.summaryHero,
                {
                  backgroundColor: isDark ? '#162820' : '#1E352B',
                  borderColor: isDark ? '#233F32' : '#2A4A3C',
                },
              ]}>
              <View style={styles.heroTopRow}>
                <Text style={styles.heroMonthTitle}>
                  {activeSummary.monthLabel}
                </Text>
                <View style={styles.ratePill}>
                  <CheckCircle2 size={12} color="#86EFAC" strokeWidth={2.2} />
                  <Text style={styles.rateText}>
                    {activeSummary.completionRate} on-time
                  </Text>
                </View>
              </View>

              <View style={styles.metricsRow}>
                <View style={styles.metricBox}>
                  <Text style={styles.metricNumber}>
                    {activeSummary.hearingsCount}
                  </Text>
                  <Text style={styles.metricLabel}>Hearings</Text>
                </View>
                <View style={styles.metricDivider} />
                <View style={styles.metricBox}>
                  <Text style={styles.metricNumber}>
                    {activeSummary.consultationsCount}
                  </Text>
                  <Text style={styles.metricLabel}>Consultations</Text>
                </View>
                <View style={styles.metricDivider} />
                <View style={styles.metricBox}>
                  <Text style={styles.metricNumber}>
                    {activeSummary.filingsCount}
                  </Text>
                  <Text style={styles.metricLabel}>Filings</Text>
                </View>
              </View>

              <Text style={styles.highlightNote}>
                {activeSummary.highlightNote}
              </Text>
            </View>

            {/* Full Works List for That Month */}
            <Text style={[styles.worksHeading, { color: colors.text }]}>
              Completed Works in {activeSummary.monthLabel}
            </Text>

            {activeSummary.works.map((work) => (
              <View
                key={work.id}
                style={[
                  styles.workCard,
                  {
                    backgroundColor: isDark ? colors.surface : '#FFFFFF',
                    borderColor: colors.border,
                  },
                ]}>
                <View
                  style={[
                    styles.dateBadge,
                    {
                      backgroundColor: isDark ? colors.iconBadge : '#F5F2EB',
                    },
                  ]}>
                  <Text style={[styles.dateBadgeText, { color: colors.accent }]}>
                    {work.dateLabel}
                  </Text>
                </View>

                <View style={styles.workMeta}>
                  <Text style={[styles.workCategory, { color: colors.accent }]}>
                    {work.category} · Case {work.caseNumber}
                  </Text>
                  <Text style={[styles.workTitle, { color: colors.text }]}>
                    {work.title}
                  </Text>
                  <Text
                    style={[
                      styles.workOutcome,
                      { color: colors.textSecondary },
                    ]}>
                    {work.outcome}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '86%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderWidth: 1,
    borderBottomWidth: 0,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 22,
    fontWeight: '600',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthTabsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  monthTab: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  monthTabText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  scrollBody: {
    paddingBottom: 16,
  },
  summaryHero: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  heroMonthTitle: {
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '600',
    color: '#FAF8F5',
  },
  ratePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(134, 239, 172, 0.14)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rateText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#86EFAC',
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricBox: {
    flex: 1,
    alignItems: 'center',
  },
  metricDivider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
  },
  metricNumber: {
    fontFamily: 'serif',
    fontSize: 22,
    fontWeight: '700',
    color: '#D4AD66',
    marginBottom: 2,
  },
  metricLabel: {
    fontSize: 11,
    color: '#CBD5CE',
  },
  highlightNote: {
    fontSize: 12,
    lineHeight: 17,
    color: '#A7BDB2',
  },
  worksHeading: {
    fontFamily: 'serif',
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 12,
  },
  workCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 10,
    borderWidth: 1,
    padding: 14,
    gap: 12,
    marginBottom: 10,
  },
  dateBadge: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateBadgeText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  workMeta: {
    flex: 1,
    gap: 3,
  },
  workCategory: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  workTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  workOutcome: {
    fontSize: 12,
    lineHeight: 17,
  },
});
