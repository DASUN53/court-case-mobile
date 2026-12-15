import React, { useEffect, useState } from 'react';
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
import * as DocumentPicker from 'expo-document-picker';
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
  Upload,
  User,
} from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { useLawyerCases } from '@/src/context/LawyerCasesContext';
import { JudiciaNavHeader } from '@/components/lawyer/JudiciaNavHeader';
import { CaseStatusBadge } from '@/components/lawyer/CaseStatusBadge';
import {
  CaseDocumentItem,
  CaseDocumentPreviewModal,
} from '@/components/lawyer/CaseDocumentPreviewModal';
import { getStorageItem, setStorageItem } from '@/src/utils/storage';

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return 'Document';
  if (bytes < 1024) return `${bytes} B`;
  const kb = Math.round(bytes / 1024);
  if (kb < 1024) return `${kb} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getInitialDocuments(caseId: string, isEstateCase: boolean): CaseDocumentItem[] {
  if (isEstateCase) {
    return [
      {
        id: `${caseId}-doc-1`,
        name: 'Witness_Statement_Draft.pdf',
        size: '284 KB',
        type: 'PDF',
        uploadedAt: '14 Aug 2026',
        previewSummary:
          'Draft Witness Statement prepared for District Court of Colombo (Case #2026/145 · Estate Dispute & Inheritance).\n\nIncludes chronological testimony regarding deed execution, property boundary verification, and family settlement correspondence.',
      },
      {
        id: `${caseId}-doc-2`,
        name: 'Bank_Statement_Affidavit.pdf',
        size: '540 KB',
        type: 'PDF',
        uploadedAt: '12 Aug 2026',
        previewSummary:
          'Sworn Affidavit and certified bank ledger extracts submitted by Primary Respondent Sarah Fernando for estate account reconciliation.',
      },
    ];
  }

  return [
    {
      id: `${caseId}-doc-1`,
      name: 'Amended_Plaint_Submissions.pdf',
      size: '410 KB',
      type: 'PDF',
      uploadedAt: '10 Aug 2026',
      previewSummary: `Written legal submissions and supporting index filed for Case #${caseId} at Court of Appeal, Colombo.`,
    },
    {
      id: `${caseId}-doc-2`,
      name: 'Verified_Affidavit_Bundle.pdf',
      size: '1.1 MB',
      type: 'PDF',
      uploadedAt: '08 Aug 2026',
      previewSummary: `Sworn client affidavit and certified exhibits registered with Chambers for Case #${caseId}.`,
    },
  ];
}

export default function CaseDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, isDark } = useAppTheme();
  const { cases } = useLawyerCases();

  const caseId = id || '2026-145';
  const matchedCase = cases.find((c) => c.id === caseId);
  const isEstateCase = caseId.includes('145');
  const storageKey = `judicia_case_docs_${caseId}`;

  const caseData = {
    caseNumber: matchedCase?.caseNumber || (isEstateCase ? '#2026/145' : `#${caseId}`),
    status: matchedCase?.status || (isEstateCase ? 'HEARING SCHEDULED' : 'ACTIVE · REVIEW'),
    title:
      matchedCase?.title ||
      (isEstateCase ? 'Estate Dispute & Inheritance' : 'Fernando v. Silva'),
    court:
      matchedCase?.court ||
      (isEstateCase ? 'District Court of Colombo' : 'Court of Appeal, Colombo'),
    courtroom: matchedCase?.courtroom || (isEstateCase ? 'Courtroom 4' : 'Bench 2'),
    clientName:
      matchedCase?.clientName ||
      (isEstateCase ? 'Sarah Fernando' : 'Ruwan Jayasinghe'),
    clientInitials:
      matchedCase?.clientInitials || (isEstateCase ? 'SF' : 'RJ'),
    clientRole: matchedCase?.clientRole || 'Primary Respondent',
    nextHearing:
      matchedCase?.dateValue ||
      (isEstateCase ? '18 Aug 2026, 9:30 AM' : '24 Aug 2026'),
    filingDeadline: matchedCase?.filingDeadline || '20 Aug 2026',
  };

  const [documents, setDocuments] = useState<CaseDocumentItem[]>(() =>
    getInitialDocuments(caseId, isEstateCase)
  );
  const [selectedDoc, setSelectedDoc] = useState<CaseDocumentItem | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  useEffect(() => {
    const defaults = getInitialDocuments(caseId, isEstateCase);
    getStorageItem(storageKey)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw) as CaseDocumentItem[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setDocuments(parsed);
            return;
          }
        }
        setDocuments(defaults);
      })
      .catch(() => setDocuments(defaults));
  }, [caseId, isEstateCase, storageKey]);

  const handleUploadDocumentFromPC = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
        multiple: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const addedDocs: CaseDocumentItem[] = result.assets.map((asset, idx) => {
          const ext = asset.name.split('.').pop()?.toUpperCase() || 'FILE';
          return {
            id: `upload-${Date.now()}-${idx}`,
            name: asset.name,
            size: formatFileSize(asset.size),
            type: ext,
            uploadedAt: 'Just now',
            uri: asset.uri,
          };
        });

        setDocuments((prev) => {
          const updated = [...addedDocs, ...prev];
          setStorageItem(storageKey, JSON.stringify(updated)).catch(() => {});
          return updated;
        });

        setUploadNotice(
          addedDocs.length === 1
            ? `Uploaded "${addedDocs[0].name}" to Key Documents.`
            : `Uploaded ${addedDocs.length} documents to Key Documents.`
        );
        setTimeout(() => setUploadNotice(null), 3500);
      }
    } catch {
      // Cancelled or browser dismissed
    }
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
                {caseData.clientRole}
              </Text>
            </View>
          </View>
        </View>

        {/* Upload Confirmation Banner */}
        {Boolean(uploadNotice) && (
          <View
            style={[
              styles.noticeBanner,
              {
                backgroundColor: isDark
                  ? 'rgba(74, 222, 128, 0.14)'
                  : '#ECFDF5',
                borderColor: colors.success,
              },
            ]}>
            <CheckCircle2 size={16} color={colors.success} strokeWidth={2.2} />
            <Text style={[styles.noticeText, { color: colors.success }]}>
              {uploadNotice}
            </Text>
          </View>
        )}

        {/* Case Documents Box */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDark ? colors.surface : '#FFFFFF',
              borderColor: colors.border,
            },
          ]}>
          <View style={styles.docHeaderRow}>
            <View style={styles.cardHeaderInline}>
              <FileText size={18} color={colors.accent} strokeWidth={2} />
              <Text style={[styles.cardTitle, { color: colors.text }]}>
                Key Documents ({documents.length})
              </Text>
            </View>
            <Text style={[styles.tapHint, { color: colors.textMuted }]}>
              Tap to open
            </Text>
          </View>

          {documents.map((doc, index) => (
            <TouchableOpacity
              key={doc.id}
              activeOpacity={0.75}
              onPress={() => setSelectedDoc(doc)}
              style={[
                styles.docItem,
                index < documents.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: colors.borderSubtle,
                },
              ]}>
              <View
                style={[
                  styles.docIconWrap,
                  { backgroundColor: colors.accentSoft },
                ]}>
                <FileText size={16} color={colors.accent} strokeWidth={2} />
              </View>
              <View style={styles.docMetaCol}>
                <Text
                  numberOfLines={1}
                  style={[styles.docName, { color: colors.text }]}>
                  {doc.name}
                </Text>
                <Text style={[styles.docSub, { color: colors.textSecondary }]}>
                  {doc.type} · {doc.size} · {doc.uploadedAt}
                </Text>
              </View>
              <ExternalLink size={15} color={colors.accent} strokeWidth={2} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Action Button: Upload Document from PC / Device */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleUploadDocumentFromPC}
          style={[styles.actionBtn, { backgroundColor: colors.buttonPrimary }]}>
          <Upload size={18} color={colors.buttonPrimaryText} strokeWidth={2.2} />
          <Text style={[styles.actionBtnText, { color: colors.buttonPrimaryText }]}>
            Upload Document
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Key Document Preview & Download Modal */}
      <CaseDocumentPreviewModal
        visible={Boolean(selectedDoc)}
        onClose={() => setSelectedDoc(null)}
        document={selectedDoc}
        caseNumber={caseData.caseNumber}
      />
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
  docHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardHeaderInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tapHint: {
    fontSize: 11.5,
    fontWeight: '500',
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
  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 14,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
  },
  docItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
  },
  docIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docMetaCol: {
    flex: 1,
    gap: 2,
  },
  docName: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  docSub: {
    fontSize: 11.5,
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
