import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Calendar, FileText, User, MapPin, Upload } from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaNavHeader } from '@/components/lawyer/JudiciaNavHeader';
import { CaseStatusBadge } from '@/components/lawyer/CaseStatusBadge';

export default function CaseDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, isDark } = useAppTheme();

  const caseId = id || '2026-145';
  const isEstateCase = caseId.includes('145');

  const caseData = {
    caseNumber: isEstateCase ? '#2026/145' : `#${caseId}`,
    status: isEstateCase ? 'HEARING SCHEDULED' : 'ACTIVE · REVIEW',
    title: isEstateCase
      ? 'Estate Dispute & Inheritance'
      : 'Fernando v. Silva',
    court: isEstateCase
      ? 'District Court of Colombo'
      : 'Court of Appeal, Colombo',
    courtroom: isEstateCase ? 'Courtroom 4' : 'Bench 2',
    clientName: isEstateCase ? 'Sarah Fernando' : 'D. Fernando',
    clientInitials: isEstateCase ? 'SF' : 'DF',
    nextHearing: isEstateCase ? '18 Aug 2026, 9:30 AM' : '24 Aug 2026',
    filingDeadline: '20 Aug 2026',
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Navigation Header with Back Button & Theme Toggle */}
        <JudiciaNavHeader onBack={() => router.back()} />

        {/* Status Badge & Case Number */}
        <View style={styles.topMetaRow}>
          <CaseStatusBadge status={caseData.status} />
          <Text style={[styles.caseNumber, { color: colors.textMuted }]}>
            {caseData.caseNumber}
          </Text>
        </View>

        {/* Case Title */}
        <Text style={[styles.title, { color: colors.text }]}>{caseData.title}</Text>

        {/* Court Information */}
        <View style={styles.courtRow}>
          <MapPin size={15} color={colors.accent} strokeWidth={2} />
          <Text style={[styles.courtText, { color: colors.textSecondary }]}>
            {caseData.court} · {caseData.courtroom}
          </Text>
        </View>

        {/* Hearing Schedule Box */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDark ? colors.surface : '#FFFFFF',
              borderColor: colors.border,
            },
          ]}>
          <View style={styles.cardHeader}>
            <Calendar size={18} color={colors.accent} strokeWidth={2} />
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Hearing Schedule
            </Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>
              Next hearing date
            </Text>
            <Text style={[styles.rowValue, { color: colors.text }]}>
              {caseData.nextHearing}
            </Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>
              Next filing deadline
            </Text>
            <Text style={[styles.rowValue, { color: colors.text }]}>
              {caseData.filingDeadline}
            </Text>
          </View>
        </View>

        {/* Client Details Box */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDark ? colors.surface : '#FFFFFF',
              borderColor: colors.border,
            },
          ]}>
          <View style={styles.cardHeader}>
            <User size={18} color={colors.accent} strokeWidth={2} />
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Client Information
            </Text>
          </View>
          <View style={styles.clientInfoRow}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: isDark ? '#2E2A22' : '#E5DECE' },
              ]}>
              <Text
                style={[
                  styles.avatarText,
                  { color: isDark ? '#D4AD66' : '#1C1917' },
                ]}>
                {caseData.clientInitials}
              </Text>
            </View>
            <View>
              <Text style={[styles.clientName, { color: colors.text }]}>
                {caseData.clientName}
              </Text>
              <Text style={[styles.clientRole, { color: colors.textSecondary }]}>
                Primary Respondent
              </Text>
            </View>
          </View>
        </View>

        {/* Case Documents Box */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDark ? colors.surface : '#FFFFFF',
              borderColor: colors.border,
            },
          ]}>
          <View style={styles.cardHeader}>
            <FileText size={18} color={colors.accent} strokeWidth={2} />
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Key Documents
            </Text>
          </View>
          <View style={styles.docItem}>
            <FileText size={16} color={colors.textMuted} />
            <Text style={[styles.docName, { color: colors.text }]}>
              Witness_Statement_Draft.pdf
            </Text>
          </View>
          <View style={styles.docItem}>
            <FileText size={16} color={colors.textMuted} />
            <Text style={[styles.docName, { color: colors.text }]}>
              Bank_Statement_Affidavit.pdf
            </Text>
          </View>
        </View>

        {/* Action Button: Upload Document */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.actionBtn, { backgroundColor: colors.buttonPrimary }]}>
          <Upload size={18} color={colors.buttonPrimaryText} strokeWidth={2.2} />
          <Text style={[styles.actionBtnText, { color: colors.buttonPrimaryText }]}>
            Upload Document
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 32,
  },
  topMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  caseNumber: {
    fontSize: 13,
    fontWeight: '600',
  },
  title: {
    fontFamily: 'serif',
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '600',
    marginBottom: 8,
  },
  courtRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  courtText: {
    fontSize: 13,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    fontFamily: 'serif',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  rowLabel: {
    fontSize: 13,
  },
  rowValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  clientInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 13,
    fontWeight: '700',
  },
  clientName: {
    fontSize: 15,
    fontWeight: '700',
  },
  clientRole: {
    fontSize: 12,
    marginTop: 2,
  },
  docItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
  },
  docName: {
    fontSize: 13,
    fontWeight: '500',
  },
  actionBtn: {
    height: 50,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  actionBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
