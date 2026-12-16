import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  Moon,
  Plus,
  Square,
  CheckSquare,
  Sun,
  Upload,
} from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { useLawyerCases } from '@/src/context/LawyerCasesContext';
import { CaseStatusBadge } from '@/components/lawyer/CaseStatusBadge';
import { CaseProgressTimeline } from '@/components/lawyer/CaseProgressTimeline';
import {
  CaseDocumentItem,
  CaseDocumentPreviewModal,
} from '@/components/lawyer/CaseDocumentPreviewModal';
import { getStorageItem, setStorageItem } from '@/src/utils/storage';

type ExpandedSectionKey = 'documents' | 'hearings' | 'tasks' | null;

interface CaseTaskItem {
  id: string;
  label: string;
  done: boolean;
}

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return 'Document';
  if (bytes < 1024) return `${bytes} B`;
  const kb = Math.round(bytes / 1024);
  if (kb < 1024) return `${kb} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function inferLegalCategory(caseId: string, title: string, category: string): string {
  const lowerTitle = title.toLowerCase();
  if (caseId.includes('145') || lowerTitle.includes('estate') || lowerTitle.includes('inheritance')) {
    return 'Testamentary';
  }
  if (lowerTitle.includes('partition') || lowerTitle.includes('land') || lowerTitle.includes('deed')) {
    return 'Property & Title';
  }
  if (lowerTitle.includes('commercial') || lowerTitle.includes('port') || lowerTitle.includes('lease')) {
    return 'Commercial Law';
  }
  if (lowerTitle.includes('trust')) {
    return 'Trust & Equity';
  }
  if (lowerTitle.includes('fernando')) {
    return 'Appellate Civil';
  }
  if (category === 'scheduled') return 'Civil Litigation';
  if (category === 'pending') return 'Chambers Filing';
  return 'General Civil';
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
      previewSummary: `Written legal submissions and supporting index filed for Case #${caseId}.`,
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

function getInitialTasks(caseId: string, clientName: string): CaseTaskItem[] {
  return [
    {
      id: `${caseId}-task-1`,
      label: `Verify certified copies & exhibits from ${clientName}`,
      done: true,
    },
    {
      id: `${caseId}-task-2`,
      label: 'Prepare witness list and pre-hearing indexing',
      done: false,
    },
    {
      id: `${caseId}-task-3`,
      label: 'Confirm counsel appearance & court bundle before hearing',
      done: false,
    },
  ];
}

export default function CaseDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, isDark, toggleTheme } = useAppTheme();
  const { cases } = useLawyerCases();

  const caseId = id || '2026-145';
  const matchedCase = cases.find((c) => c.id === caseId);
  const isEstateCase = caseId.includes('145');

  const docsStorageKey = `judicia_case_docs_${caseId}`;
  const stageStorageKey = `judicia_case_stage_${caseId}`;
  const tasksStorageKey = `judicia_case_tasks_${caseId}`;

  const rawTitle =
    matchedCase?.title ||
    (isEstateCase ? 'Estate Dispute & Inheritance' : 'Fernando v. Silva');
  const rawCategory = matchedCase?.category || (isEstateCase ? 'scheduled' : 'active');
  const clientName =
    matchedCase?.clientName ||
    (isEstateCase ? 'Sarah Fernando' : 'Ruwan Jayasinghe');

  const caseData = {
    caseNumber: matchedCase?.caseNumber || (isEstateCase ? '#2026/145' : `#${caseId}`),
    status: matchedCase?.status || (isEstateCase ? 'HEARING SCHEDULED' : 'ACTIVE · REVIEW'),
    title: rawTitle,
    court:
      matchedCase?.court ||
      (isEstateCase ? 'District Court of Colombo' : 'Court of Appeal, Colombo'),
    courtroom: matchedCase?.courtroom || (isEstateCase ? 'Courtroom 4' : 'Bench 2'),
    clientName,
    clientRole: matchedCase?.clientRole || 'Primary Respondent',
    dateLabel: (matchedCase?.dateLabel || 'NEXT HEARING').toUpperCase(),
    nextHearing:
      matchedCase?.dateValue ||
      (isEstateCase ? '18 Aug 2026, 9:30 AM' : '24 Aug 2026'),
    filingDeadline: matchedCase?.filingDeadline || '20 Aug 2026',
    legalCategory: inferLegalCategory(caseId, rawTitle, rawCategory),
  };

  const [activeStepIndex, setActiveStepIndex] = useState<number>(2);
  const [expandedSection, setExpandedSection] = useState<ExpandedSectionKey>(null);
  const [documents, setDocuments] = useState<CaseDocumentItem[]>(() =>
    getInitialDocuments(caseId, isEstateCase)
  );
  const [tasks, setTasks] = useState<CaseTaskItem[]>(() =>
    getInitialTasks(caseId, clientName)
  );
  const [newTaskText, setNewTaskText] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<CaseDocumentItem | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  useEffect(() => {
    const defaultDocs = getInitialDocuments(caseId, isEstateCase);
    getStorageItem(docsStorageKey)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw) as CaseDocumentItem[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setDocuments(parsed);
            return;
          }
        }
        setDocuments(defaultDocs);
      })
      .catch(() => setDocuments(defaultDocs));

    getStorageItem(stageStorageKey)
      .then((raw) => {
        if (raw !== null) {
          const parsedIdx = Number(raw);
          if (!Number.isNaN(parsedIdx) && parsedIdx >= 0 && parsedIdx <= 4) {
            setActiveStepIndex(parsedIdx);
            return;
          }
        }
        setActiveStepIndex(2);
      })
      .catch(() => setActiveStepIndex(2));

    const defaultTasks = getInitialTasks(caseId, clientName);
    getStorageItem(tasksStorageKey)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw) as CaseTaskItem[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setTasks(parsed);
            return;
          }
        }
        setTasks(defaultTasks);
      })
      .catch(() => setTasks(defaultTasks));
  }, [caseId, clientName, docsStorageKey, isEstateCase, stageStorageKey, tasksStorageKey]);

  const handleBackToCases = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(lawyer)/(tabs)/cases');
    }
  };

  const handleSelectStage = (index: number) => {
    setActiveStepIndex(index);
    setStorageItem(stageStorageKey, String(index)).catch(() => {});
  };

  const toggleSection = (key: Exclude<ExpandedSectionKey, null>) => {
    setExpandedSection((prev) => (prev === key ? null : key));
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) => {
      const updated = prev.map((t) =>
        t.id === taskId ? { ...t, done: !t.done } : t
      );
      setStorageItem(tasksStorageKey, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  };

  const handleAddTask = () => {
    const trimmed = newTaskText.trim();
    if (!trimmed) return;
    const item: CaseTaskItem = {
      id: `task-${Date.now()}`,
      label: trimmed,
      done: false,
    };
    setTasks((prev) => {
      const updated = [item, ...prev];
      setStorageItem(tasksStorageKey, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
    setNewTaskText('');
  };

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
          setStorageItem(docsStorageKey, JSON.stringify(updated)).catch(() => {});
          return updated;
        });

        setExpandedSection('documents');
        setUploadNotice(
          addedDocs.length === 1
            ? `Uploaded "${addedDocs[0].name}" to Shared documents.`
            : `Uploaded ${addedDocs.length} documents to Shared documents.`
        );
        setTimeout(() => setUploadNotice(null), 3500);
      }
    } catch {
      // Cancelled or dismissed
    }
  };

  const cardSurface = isDark ? colors.surface : '#FFFFFF';
  const gridDividerColor = isDark ? colors.border : '#E9E4DA';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Row: <- Cases + Status Pill + Theme Toggle */}
        <View style={styles.topHeaderRow}>
          <View style={styles.topLeftGroup}>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={handleBackToCases}
              style={styles.backToCasesBtn}>
              <ArrowLeft size={16} color={colors.textSecondary} strokeWidth={1.8} />
              <Text style={[styles.backToCasesText, { color: colors.textSecondary }]}>
                Cases
              </Text>
            </TouchableOpacity>

            <CaseStatusBadge status={caseData.status} />
          </View>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={toggleTheme}
            style={[
              styles.themeToggleBtn,
              {
                backgroundColor: cardSurface,
                borderColor: colors.border,
              },
            ]}>
            {isDark ? (
              <Sun size={16} color={colors.accent} strokeWidth={2} />
            ) : (
              <Moon size={16} color={colors.textSecondary} strokeWidth={2} />
            )}
          </TouchableOpacity>
        </View>

        {/* Case Title & Case Number */}
        <Text style={[styles.title, { color: colors.text }]}>{caseData.title}</Text>
        <Text style={[styles.caseNumberSub, { color: colors.textSecondary }]}>
          Case {caseData.caseNumber}
        </Text>

        {/* 2x2 Case Details Summary Grid */}
        <View
          style={[
            styles.metaGridCard,
            {
              backgroundColor: cardSurface,
              borderColor: colors.border,
            },
          ]}>
          <View
            style={[
              styles.metaGridRow,
              { borderBottomWidth: 1, borderBottomColor: gridDividerColor },
            ]}>
            <View
              style={[
                styles.metaGridCell,
                { borderRightWidth: 1, borderRightColor: gridDividerColor },
              ]}>
              <Text style={[styles.metaLabel, { color: colors.textMuted }]}>
                COURT
              </Text>
              <Text style={[styles.metaValue, { color: colors.text }]}>
                {caseData.court}
              </Text>
            </View>
            <View style={styles.metaGridCell}>
              <Text style={[styles.metaLabel, { color: colors.textMuted }]}>
                {caseData.dateLabel}
              </Text>
              <Text style={[styles.metaValue, { color: colors.text }]}>
                {caseData.nextHearing}
              </Text>
            </View>
          </View>

          <View style={styles.metaGridRow}>
            <View
              style={[
                styles.metaGridCell,
                { borderRightWidth: 1, borderRightColor: gridDividerColor },
              ]}>
              <Text style={[styles.metaLabel, { color: colors.textMuted }]}>
                CLIENT
              </Text>
              <Text style={[styles.metaValue, { color: colors.text }]}>
                {caseData.clientName}
              </Text>
            </View>
            <View style={styles.metaGridCell}>
              <Text style={[styles.metaLabel, { color: colors.textMuted }]}>
                CATEGORY
              </Text>
              <Text style={[styles.metaValue, { color: colors.text }]}>
                {caseData.legalCategory}
              </Text>
            </View>
          </View>
        </View>

        {/* Case Progress Timeline */}
        <Text style={[styles.sectionHeading, { color: colors.text }]}>
          Case progress
        </Text>
        <CaseProgressTimeline
          activeStepIndex={activeStepIndex}
          onSelectStep={handleSelectStage}
        />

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

        {/* Case Sections Accordion Card */}
        <Text
          style={[
            styles.sectionHeading,
            styles.sectionsHeadingGap,
            { color: colors.text },
          ]}>
          Case sections
        </Text>

        <View
          style={[
            styles.sectionsCard,
            {
              backgroundColor: cardSurface,
              borderColor: colors.border,
            },
          ]}>
          {/* 1. Shared documents */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => toggleSection('documents')}
            style={[
              styles.sectionRow,
              {
                borderBottomWidth: 1,
                borderBottomColor: gridDividerColor,
              },
            ]}>
            <View style={styles.sectionLabelGroup}>
              <Text style={[styles.sectionRowTitle, { color: colors.text }]}>
                Shared documents
              </Text>
              <Text style={[styles.sectionCountBadge, { color: colors.textMuted }]}>
                ({documents.length})
              </Text>
            </View>
            {expandedSection === 'documents' ? (
              <ChevronDown size={18} color={colors.textSecondary} strokeWidth={1.8} />
            ) : (
              <ChevronRight size={18} color={colors.textSecondary} strokeWidth={1.8} />
            )}
          </TouchableOpacity>

          {expandedSection === 'documents' && (
            <View
              style={[
                styles.expandedBody,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: gridDividerColor,
                  backgroundColor: isDark
                    ? 'rgba(255,255,255,0.02)'
                    : '#FCFBF8',
                },
              ]}>
              {documents.map((doc, idx) => (
                <TouchableOpacity
                  key={doc.id}
                  activeOpacity={0.75}
                  onPress={() => setSelectedDoc(doc)}
                  style={[
                    styles.docItem,
                    idx < documents.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: colors.borderSubtle,
                    },
                  ]}>
                  <View
                    style={[
                      styles.docIconWrap,
                      { backgroundColor: colors.accentSoft },
                    ]}>
                    <FileText size={15} color={colors.accent} strokeWidth={2} />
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
          )}

          {/* 2. Hearings & deadlines */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => toggleSection('hearings')}
            style={[
              styles.sectionRow,
              {
                borderBottomWidth: 1,
                borderBottomColor: gridDividerColor,
              },
            ]}>
            <Text style={[styles.sectionRowTitle, { color: colors.text }]}>
              Hearings & deadlines
            </Text>
            {expandedSection === 'hearings' ? (
              <ChevronDown size={18} color={colors.textSecondary} strokeWidth={1.8} />
            ) : (
              <ChevronRight size={18} color={colors.textSecondary} strokeWidth={1.8} />
            )}
          </TouchableOpacity>

          {expandedSection === 'hearings' && (
            <View
              style={[
                styles.expandedBody,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: gridDividerColor,
                  backgroundColor: isDark
                    ? 'rgba(255,255,255,0.02)'
                    : '#FCFBF8',
                },
              ]}>
              <View style={styles.detailLineRow}>
                <View style={styles.detailLeft}>
                  <Calendar size={14} color={colors.accent} strokeWidth={2} />
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                    Next hearing
                  </Text>
                </View>
                <Text style={[styles.detailVal, { color: colors.text }]}>
                  {caseData.nextHearing}
                </Text>
              </View>
              <View style={styles.detailLineRow}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                  Filing deadline
                </Text>
                <Text style={[styles.detailVal, { color: colors.text }]}>
                  {caseData.filingDeadline}
                </Text>
              </View>
              <View style={styles.detailLineRow}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                  Courtroom & role
                </Text>
                <Text style={[styles.detailVal, { color: colors.text }]}>
                  {caseData.courtroom} · {caseData.clientRole}
                </Text>
              </View>
            </View>
          )}

          {/* 3. Tasks & private notes */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => toggleSection('tasks')}
            style={styles.sectionRow}>
            <View style={styles.sectionLabelGroup}>
              <Text style={[styles.sectionRowTitle, { color: colors.text }]}>
                Tasks & private notes
              </Text>
              <Text style={[styles.sectionCountBadge, { color: colors.textMuted }]}>
                ({tasks.filter((t) => !t.done).length} open)
              </Text>
            </View>
            {expandedSection === 'tasks' ? (
              <ChevronDown size={18} color={colors.textSecondary} strokeWidth={1.8} />
            ) : (
              <ChevronRight size={18} color={colors.textSecondary} strokeWidth={1.8} />
            )}
          </TouchableOpacity>

          {expandedSection === 'tasks' && (
            <View
              style={[
                styles.expandedBody,
                {
                  borderTopWidth: 1,
                  borderTopColor: gridDividerColor,
                  backgroundColor: isDark
                    ? 'rgba(255,255,255,0.02)'
                    : '#FCFBF8',
                },
              ]}>
              <View style={styles.addTaskRow}>
                <TextInput
                  value={newTaskText}
                  onChangeText={setNewTaskText}
                  placeholder="Add task or private case note..."
                  placeholderTextColor={colors.textMuted}
                  onSubmitEditing={handleAddTask}
                  style={[
                    styles.taskInput,
                    {
                      color: colors.text,
                      borderColor: colors.border,
                      backgroundColor: cardSurface,
                    },
                  ]}
                />
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleAddTask}
                  style={[
                    styles.addTaskBtn,
                    { backgroundColor: colors.buttonPrimary },
                  ]}>
                  <Plus
                    size={16}
                    color={colors.buttonPrimaryText}
                    strokeWidth={2.2}
                  />
                </TouchableOpacity>
              </View>

              {tasks.map((task) => (
                <TouchableOpacity
                  key={task.id}
                  activeOpacity={0.75}
                  onPress={() => handleToggleTask(task.id)}
                  style={styles.taskItemRow}>
                  {task.done ? (
                    <CheckSquare size={17} color={colors.success} strokeWidth={2} />
                  ) : (
                    <Square size={17} color={colors.textSecondary} strokeWidth={2} />
                  )}
                  <Text
                    style={[
                      styles.taskText,
                      {
                        color: task.done ? colors.textMuted : colors.text,
                        textDecorationLine: task.done ? 'line-through' : 'none',
                      },
                    ]}>
                    {task.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Preserved Upload Document Button */}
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

      {/* Shared Document Preview & Download Modal */}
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
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  topHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  topLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  backToCasesBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingRight: 4,
  },
  backToCasesText: {
    fontSize: 14.5,
    fontWeight: '500',
  },
  themeToggleBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'serif',
    fontSize: 31,
    lineHeight: 37,
    fontWeight: '400',
    marginBottom: 6,
  },
  caseNumberSub: {
    fontSize: 13.5,
    fontWeight: '500',
    marginBottom: 18,
  },
  metaGridCard: {
    borderWidth: 1,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 26,
  },
  metaGridRow: {
    flexDirection: 'row',
  },
  metaGridCell: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  metaLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    marginBottom: 5,
  },
  metaValue: {
    fontSize: 13.5,
    fontWeight: '700',
    lineHeight: 19,
  },
  sectionHeading: {
    fontFamily: 'serif',
    fontSize: 21,
    fontWeight: '400',
    marginBottom: 14,
  },
  sectionsHeadingGap: {
    marginTop: 22,
    marginBottom: 12,
  },
  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginTop: 18,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
  },
  sectionsCard: {
    borderWidth: 1,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 18,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionRowTitle: {
    fontSize: 14.5,
    fontWeight: '500',
  },
  sectionCountBadge: {
    fontSize: 12.5,
    fontWeight: '500',
  },
  expandedBody: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  docItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  docIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 7,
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
  detailLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    gap: 10,
  },
  detailLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailLabel: {
    fontSize: 13,
  },
  detailVal: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
    flexShrink: 1,
  },
  addTaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  taskInput: {
    flex: 1,
    height: 38,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 13,
  },
  addTaskBtn: {
    width: 38,
    height: 38,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 7,
  },
  taskText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  actionBtn: {
    height: 50,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
