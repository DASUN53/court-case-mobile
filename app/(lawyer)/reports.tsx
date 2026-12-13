import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BarChart3, CheckCircle2, FileCheck2, Scale } from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaNavHeader } from '@/components/lawyer/JudiciaNavHeader';

type ReportPeriod = 'month' | 'quarter' | 'year';

interface PeriodData {
  label: string;
  activeMatters: number;
  hearings: number;
  timelyFilings: string;
  closedCases: number;
  breakdown: { area: string; count: number; percent: number }[];
  highlights: { title: string; caseNo: string; status: string }[];
}

const REPORT_METRICS: Record<ReportPeriod, PeriodData> = {
  month: {
    label: 'Current Month Summary',
    activeMatters: 12,
    hearings: 9,
    timelyFilings: '97%',
    closedCases: 3,
    breakdown: [
      { area: 'District Court · Civil & Estate', count: 5, percent: 82 },
      { area: 'Court of Appeal · Writs & Appeals', count: 3, percent: 60 },
      { area: 'Commercial High Court', count: 2, percent: 45 },
      { area: 'Arbitration & Advisory', count: 2, percent: 40 },
    ],
    highlights: [
      {
        title: 'Interim Stay Order Granted',
        caseNo: 'Case #2026/145 · Estate Dispute',
        status: 'Completed',
      },
      {
        title: 'Amended Plaint & Witness List Accepted',
        caseNo: 'Case #2026/098 · Fernando v. Silva',
        status: 'Filed on time',
      },
    ],
  },
  quarter: {
    label: 'Last 3 Months Performance',
    activeMatters: 18,
    hearings: 28,
    timelyFilings: '96%',
    closedCases: 9,
    breakdown: [
      { area: 'District Court · Civil & Estate', count: 8, percent: 88 },
      { area: 'Court of Appeal · Writs & Appeals', count: 4, percent: 55 },
      { area: 'Commercial High Court', count: 4, percent: 55 },
      { area: 'Arbitration & Advisory', count: 2, percent: 30 },
    ],
    highlights: [
      {
        title: 'Commercial Lease Settlement Ratified',
        caseNo: 'Case #2026/174 · Arbitration',
        status: 'Settled',
      },
      {
        title: 'Surveyor Commission Issued',
        caseNo: 'Case #2026/212 · Land Partition',
        status: 'Completed',
      },
    ],
  },
  year: {
    label: 'Annual Practice Overview (2026)',
    activeMatters: 42,
    hearings: 94,
    timelyFilings: '98%',
    closedCases: 31,
    breakdown: [
      { area: 'District Court · Civil & Estate', count: 19, percent: 90 },
      { area: 'Court of Appeal · Writs & Appeals', count: 10, percent: 65 },
      { area: 'Commercial High Court', count: 8, percent: 50 },
      { area: 'Arbitration & Advisory', count: 5, percent: 35 },
    ],
    highlights: [
      {
        title: 'Supreme Court Special Leave Granted',
        caseNo: 'Case #2026/041 · Constitutional Appeal',
        status: 'Milestone',
      },
      {
        title: 'Zero Missed Registry Deadlines',
        caseNo: 'Perera & Associates Compliance',
        status: '100% Record',
      },
    ],
  },
};

export default function PracticeReportsScreen() {
  const { colors, isDark } = useAppTheme();
  const [period, setPeriod] = useState<ReportPeriod>('month');
  const data = REPORT_METRICS[period];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <JudiciaNavHeader />

        <View style={styles.titleSection}>
          <Text style={[styles.eyebrow, { color: colors.accent }]}>
            ANALYTICS & PERFORMANCE
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>
            Practice reports
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {data.label} · Perera & Associates
          </Text>
        </View>

        {/* Period Filter Pills */}
        <View style={styles.periodRow}>
          {(
            [
              { key: 'month', label: 'This Month' },
              { key: 'quarter', label: 'Quarter' },
              { key: 'year', label: 'Year 2026' },
            ] as const
          ).map((item) => {
            const active = period === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.8}
                onPress={() => setPeriod(item.key)}
                style={[
                  styles.periodPill,
                  {
                    backgroundColor: active
                      ? colors.buttonPrimary
                      : isDark
                        ? colors.surface
                        : '#FFFFFF',
                    borderColor: active ? colors.buttonPrimary : colors.border,
                  },
                ]}>
                <Text
                  style={[
                    styles.periodText,
                    {
                      color: active
                        ? colors.buttonPrimaryText
                        : colors.textSecondary,
                    },
                  ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Hero KPI Card */}
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: isDark ? '#162820' : '#1E352B',
              borderColor: isDark ? '#233F32' : '#2A4A3C',
            },
          ]}>
          <View style={styles.heroHeader}>
            <Text style={styles.heroTag}>CHAMBERS SCORECARD</Text>
            <BarChart3 size={18} color="#D4AD66" strokeWidth={2} />
          </View>

          <View style={styles.kpiGrid}>
            <View style={styles.kpiCell}>
              <Text style={styles.kpiValue}>{data.activeMatters}</Text>
              <Text style={styles.kpiLabel}>Active Matters</Text>
            </View>
            <View style={styles.kpiCell}>
              <Text style={styles.kpiValue}>{data.hearings}</Text>
              <Text style={styles.kpiLabel}>Hearings</Text>
            </View>
            <View style={styles.kpiCell}>
              <Text style={styles.kpiValue}>{data.timelyFilings}</Text>
              <Text style={styles.kpiLabel}>On-Time Filings</Text>
            </View>
            <View style={styles.kpiCell}>
              <Text style={styles.kpiValue}>{data.closedCases}</Text>
              <Text style={styles.kpiLabel}>Concluded</Text>
            </View>
          </View>
        </View>

        {/* Docket Distribution */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Matters by court & practice area
          </Text>
          <View
            style={[
              styles.cardBox,
              {
                backgroundColor: isDark ? colors.surface : '#FFFFFF',
                borderColor: colors.border,
              },
            ]}>
            {data.breakdown.map((row, idx) => (
              <View
                key={row.area}
                style={[
                  styles.barRow,
                  idx < data.breakdown.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: colors.borderSubtle,
                  },
                ]}>
                <View style={styles.barTop}>
                  <View style={styles.barLabelRow}>
                    <Scale size={14} color={colors.accent} strokeWidth={2} />
                    <Text style={[styles.barLabel, { color: colors.text }]}>
                      {row.area}
                    </Text>
                  </View>
                  <Text style={[styles.barCount, { color: colors.accent }]}>
                    {row.count} cases
                  </Text>
                </View>
                <View
                  style={[
                    styles.track,
                    { backgroundColor: isDark ? '#26241E' : '#EFEAE1' },
                  ]}>
                  <View
                    style={[
                      styles.fill,
                      {
                        width: `${row.percent}%`,
                        backgroundColor: colors.accent,
                      },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Key Outcomes */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Key filing & court milestones
          </Text>
          {data.highlights.map((item) => (
            <View
              key={item.title}
              style={[
                styles.milestoneCard,
                {
                  backgroundColor: isDark ? colors.surface : '#FFFFFF',
                  borderColor: colors.border,
                },
              ]}>
              <View
                style={[
                  styles.milestoneIcon,
                  { backgroundColor: colors.accentSoft },
                ]}>
                <FileCheck2 size={18} color={colors.accent} strokeWidth={2} />
              </View>
              <View style={styles.milestoneBody}>
                <Text style={[styles.milestoneTitle, { color: colors.text }]}>
                  {item.title}
                </Text>
                <Text
                  style={[
                    styles.milestoneSub,
                    { color: colors.textSecondary },
                  ]}>
                  {item.caseNo}
                </Text>
              </View>
              <View style={styles.statusTag}>
                <CheckCircle2 size={12} color={colors.success} strokeWidth={2.2} />
                <Text style={[styles.statusText, { color: colors.success }]}>
                  {item.status}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  titleSection: {
    marginTop: 8,
    marginBottom: 16,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.6,
    marginBottom: 4,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 30,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13.5,
  },
  periodRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  periodPill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  periodText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  heroCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 18,
    marginBottom: 22,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroTag: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#A7BDB2',
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 14,
  },
  kpiCell: {
    width: '50%',
  },
  kpiValue: {
    fontFamily: 'serif',
    fontSize: 26,
    fontWeight: '700',
    color: '#D4AD66',
    marginBottom: 2,
  },
  kpiLabel: {
    fontSize: 12,
    color: '#E5EDE8',
  },
  sectionBlock: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontFamily: 'serif',
    fontSize: 19,
    fontWeight: '600',
    marginBottom: 12,
  },
  cardBox: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  barRow: {
    paddingVertical: 14,
    gap: 8,
  },
  barTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  barLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  barLabel: {
    fontSize: 13.5,
    fontWeight: '500',
  },
  barCount: {
    fontSize: 12,
    fontWeight: '700',
  },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  },
  milestoneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    padding: 14,
    gap: 12,
    marginBottom: 10,
  },
  milestoneIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  milestoneBody: {
    flex: 1,
    gap: 2,
  },
  milestoneTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  milestoneSub: {
    fontSize: 12,
  },
  statusTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
});
