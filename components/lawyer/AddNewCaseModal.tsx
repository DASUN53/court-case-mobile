import React, { useMemo, useState } from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { AlertCircle, Plus, X } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { useLawyerCases } from '@/src/context/LawyerCasesContext';
import { CaseFilterType } from './CaseFilterPills';
import { addDays, getStartOfDay } from '@/src/data/lawyerScheduleData';
import { LawyerCaseRecord } from '@/src/data/lawyerCasesData';

export interface AddNewCaseModalProps {
  visible: boolean;
  onClose: () => void;
  onCreated?: (created: LawyerCaseRecord) => void;
  initialCategory?: CaseFilterType;
}

export function AddNewCaseModal({
  visible,
  onClose,
  onCreated,
  initialCategory = 'active',
}: AddNewCaseModalProps) {
  const { colors, isDark } = useAppTheme();
  const { addCase } = useLawyerCases();

  const defaultDateStr = useMemo(() => {
    const tomorrow = addDays(getStartOfDay(new Date()), 1);
    return tomorrow.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }, []);

  const [title, setTitle] = useState('');
  const [caseNumber, setCaseNumber] = useState('#2026/');
  const [clientName, setClientName] = useState('');
  const [court, setCourt] = useState('District Court of Colombo');
  const [courtroom, setCourtroom] = useState('Courtroom 1');
  const [category, setCategory] = useState<CaseFilterType>(initialCategory);
  const [dateValue, setDateValue] = useState(defaultDateStr);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!title.trim() || !clientName.trim() || caseNumber.trim().length < 4) {
      setErrorMsg(
        'Please enter a case title, valid case number, and client name.'
      );
      return;
    }

    const created = addCase({
      title,
      caseNumber,
      clientName,
      court: court || 'District Court of Colombo',
      courtroom: courtroom || 'Courtroom 1',
      category,
      dateValue: dateValue || defaultDateStr,
    });

    setTitle('');
    setCaseNumber('#2026/');
    setClientName('');
    setErrorMsg(null);
    onClose();
    onCreated?.(created);
  };

  const inputBg = isDark ? colors.surface : '#FFFFFF';
  const webStyle =
    Platform.OS === 'web'
      ? ({ colorScheme: isDark ? 'dark' : 'light', outlineStyle: 'none' } as any)
      : null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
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
          {/* Top Header */}
          <View style={styles.headerRow}>
            <View>
              <Text style={[styles.eyebrow, { color: colors.accent }]}>
                MANUAL CASE ENTRY
              </Text>
              <Text style={[styles.title, { color: colors.text }]}>
                Add new case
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
              <X size={18} color={colors.text} />
            </TouchableOpacity>
          </View>

          {Boolean(errorMsg) && (
            <View
              style={[
                styles.errorBanner,
                {
                  backgroundColor: isDark
                    ? 'rgba(248, 113, 113, 0.12)'
                    : 'rgba(220, 38, 38, 0.08)',
                  borderColor: colors.error,
                },
              ]}>
              <AlertCircle size={16} color={colors.error} />
              <Text style={[styles.errorText, { color: colors.error }]}>
                {errorMsg}
              </Text>
            </View>
          )}

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.formBody}>
            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.text }]}>
                Case Title *
              </Text>
              <TextInput
                value={title}
                onChangeText={(t) => {
                  setTitle(t);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="e.g. Property Partition Action"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: inputBg,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                  webStyle,
                ]}
              />
            </View>

            <View style={styles.rowTwo}>
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={[styles.label, { color: colors.text }]}>
                  Case Number *
                </Text>
                <TextInput
                  value={caseNumber}
                  onChangeText={setCaseNumber}
                  placeholder="#2026/289"
                  placeholderTextColor={colors.textMuted}
                  style={[
                    styles.input,
                    {
                      backgroundColor: inputBg,
                      borderColor: colors.border,
                      color: colors.text,
                    },
                    webStyle,
                  ]}
                />
              </View>

              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={[styles.label, { color: colors.text }]}>
                  Client Full Name *
                </Text>
                <TextInput
                  value={clientName}
                  onChangeText={(t) => {
                    setClientName(t);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="e.g. Kasun Perera"
                  placeholderTextColor={colors.textMuted}
                  style={[
                    styles.input,
                    {
                      backgroundColor: inputBg,
                      borderColor: colors.border,
                      color: colors.text,
                    },
                    webStyle,
                  ]}
                />
              </View>
            </View>

            <View style={styles.rowTwo}>
              <View style={[styles.fieldGroup, { flex: 1.4 }]}>
                <Text style={[styles.label, { color: colors.text }]}>Court</Text>
                <TextInput
                  value={court}
                  onChangeText={setCourt}
                  placeholder="District Court of Colombo"
                  placeholderTextColor={colors.textMuted}
                  style={[
                    styles.input,
                    {
                      backgroundColor: inputBg,
                      borderColor: colors.border,
                      color: colors.text,
                    },
                    webStyle,
                  ]}
                />
              </View>

              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={[styles.label, { color: colors.text }]}>
                  Courtroom
                </Text>
                <TextInput
                  value={courtroom}
                  onChangeText={setCourtroom}
                  placeholder="Courtroom 1"
                  placeholderTextColor={colors.textMuted}
                  style={[
                    styles.input,
                    {
                      backgroundColor: inputBg,
                      borderColor: colors.border,
                      color: colors.text,
                    },
                    webStyle,
                  ]}
                />
              </View>
            </View>

            {/* Case Status Category Pills */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.text }]}>
                Matter Status
              </Text>
              <View style={styles.categoryRow}>
                {(
                  [
                    { key: 'active', label: 'Active' },
                    { key: 'pending', label: 'Pending' },
                    { key: 'scheduled', label: 'Scheduled' },
                  ] as const
                ).map((item) => {
                  const selected = category === item.key;
                  return (
                    <TouchableOpacity
                      key={item.key}
                      activeOpacity={0.8}
                      onPress={() => setCategory(item.key)}
                      style={[
                        styles.catPill,
                        {
                          backgroundColor: selected
                            ? colors.buttonPrimary
                            : inputBg,
                          borderColor: selected
                            ? colors.buttonPrimary
                            : colors.border,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.catText,
                          {
                            color: selected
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
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.text }]}>
                {category === 'scheduled'
                  ? 'Next Hearing Date'
                  : 'Filing / Review Date'}
              </Text>
              <TextInput
                value={dateValue}
                onChangeText={setDateValue}
                placeholder="e.g. 20 Dec 2026, 9:30 AM"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: inputBg,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                  webStyle,
                ]}
              />
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleSubmit}
              style={[
                styles.submitBtn,
                { backgroundColor: colors.buttonPrimary },
              ]}>
              <Plus
                size={18}
                color={colors.buttonPrimaryText}
                strokeWidth={2.4}
              />
              <Text
                style={[
                  styles.submitText,
                  { color: colors.buttonPrimaryText },
                ]}>
                Create Case
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.58)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '88%',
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 24,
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
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    padding: 11,
    marginBottom: 12,
  },
  errorText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '500',
  },
  formBody: {
    gap: 14,
    paddingBottom: 16,
  },
  fieldGroup: {
    gap: 6,
  },
  rowTwo: {
    flexDirection: 'row',
    gap: 10,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 13,
    fontSize: 14,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  catPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  catText: {
    fontSize: 13,
    fontWeight: '600',
  },
  submitBtn: {
    height: 50,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 6,
  },
  submitText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
