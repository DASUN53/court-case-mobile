import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { FolderOpen, Send, UserPlus, X } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface SharedContactPayload {
  name: string;
  phone: string;
  role: string;
}

export interface ChatContactPickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectContact: (contact: SharedContactPayload) => void;
  onImportVcfFile?: (fileName: string, fileSize: string, uri: string) => void;
}

const CHAMBERS_CONTACTS: SharedContactPayload[] = [
  {
    name: 'John Perera (Senior Counsel)',
    phone: '+94 77 123 4567',
    role: 'Perera & Associates',
  },
  {
    name: 'District Court Registry — Colombo',
    phone: '+94 11 243 3210',
    role: 'Court Filing Desk',
  },
  {
    name: 'Nimal Jayasinghe',
    phone: '+94 71 842 9910',
    role: 'Junior Instructing Attorney',
  },
  {
    name: 'Surveyor General Office — Central',
    phone: '+94 81 222 4800',
    role: 'Survey Commission Unit',
  },
];

export function ChatContactPickerModal({
  visible,
  onClose,
  onSelectContact,
  onImportVcfFile,
}: ChatContactPickerModalProps) {
  const { colors, isDark } = useAppTheme();
  const [customName, setCustomName] = useState('');
  const [customPhone, setCustomPhone] = useState('');

  const handleSendCustom = () => {
    if (!customName.trim() || !customPhone.trim()) return;
    onSelectContact({
      name: customName.trim(),
      phone: customPhone.trim(),
      role: 'Shared Contact',
    });
    setCustomName('');
    setCustomPhone('');
    onClose();
  };

  const handlePickContactFileFromPC = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['text/vcard', 'text/x-vcard', '*/*'],
        copyToCacheDirectory: true,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        const sizeKb = file.size
          ? `${Math.max(1, Math.round(file.size / 1024))} KB`
          : 'vCard';
        onImportVcfFile?.(file.name, sizeKb, file.uri);
        onClose();
      }
    } catch {
      // Cancelled or unsupported
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
            },
          ]}>
          {/* Header */}
          <View style={styles.headerRow}>
            <View>
              <Text style={[styles.eyebrow, { color: colors.accent }]}>
                WHATSAPP CONTACT SHARE
              </Text>
              <Text style={[styles.title, { color: colors.text }]}>
                Share a contact
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onClose}
              style={[
                styles.closeBtn,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}>
              <X size={17} color={colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Browse Contact File (.vcf) from PC */}
            <TouchableOpacity
              activeOpacity={0.82}
              onPress={handlePickContactFileFromPC}
              style={[
                styles.pcImportBtn,
                {
                  backgroundColor: colors.accentSoft,
                  borderColor: colors.accent,
                },
              ]}>
              <FolderOpen size={17} color={colors.accent} strokeWidth={2} />
              <Text style={[styles.pcImportText, { color: colors.accent }]}>
                Browse contact card (.vcf) from this PC
              </Text>
            </TouchableOpacity>

            {/* Quick Directory Contacts */}
            <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
              LEGAL DIRECTORY CONTACTS
            </Text>
            {CHAMBERS_CONTACTS.map((c) => (
              <TouchableOpacity
                key={c.phone}
                activeOpacity={0.8}
                onPress={() => {
                  onSelectContact(c);
                  onClose();
                }}
                style={[
                  styles.contactRow,
                  {
                    backgroundColor: isDark ? colors.surface : '#FFFFFF',
                    borderColor: colors.border,
                  },
                ]}>
                <View style={styles.contactMeta}>
                  <Text style={[styles.contactName, { color: colors.text }]}>
                    {c.name}
                  </Text>
                  <Text
                    style={[
                      styles.contactSub,
                      { color: colors.textSecondary },
                    ]}>
                    {c.phone} · {c.role}
                  </Text>
                </View>
                <Send size={15} color={colors.accent} strokeWidth={2} />
              </TouchableOpacity>
            ))}

            {/* Custom Contact Entry */}
            <Text
              style={[
                styles.sectionLabel,
                { color: colors.textMuted, marginTop: 14 },
              ]}>
              OR SHARE NEW CONTACT
            </Text>
            <View style={styles.customBox}>
              <TextInput
                value={customName}
                onChangeText={setCustomName}
                placeholder="Contact full name"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: isDark ? colors.surface : '#FFFFFF',
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
              />
              <TextInput
                value={customPhone}
                onChangeText={setCustomPhone}
                placeholder="Phone number (e.g. +94 77 ...)"
                placeholderTextColor={colors.textMuted}
                keyboardType="phone-pad"
                style={[
                  styles.input,
                  {
                    backgroundColor: isDark ? colors.surface : '#FFFFFF',
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
              />
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleSendCustom}
                disabled={!customName.trim() || !customPhone.trim()}
                style={[
                  styles.sendCustomBtn,
                  {
                    backgroundColor: colors.buttonPrimary,
                    opacity:
                      customName.trim() && customPhone.trim() ? 1 : 0.55,
                  },
                ]}>
                <UserPlus
                  size={16}
                  color={colors.buttonPrimaryText}
                  strokeWidth={2.2}
                />
                <Text
                  style={[
                    styles.sendCustomText,
                    { color: colors.buttonPrimaryText },
                  ]}>
                  Send Contact Card
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 460,
    maxHeight: '85%',
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginBottom: 2,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 22,
    fontWeight: '600',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pcImportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 11,
    marginBottom: 16,
  },
  pcImportText: {
    fontSize: 13,
    fontWeight: '600',
  },
  sectionLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    gap: 10,
  },
  contactMeta: {
    flex: 1,
    gap: 2,
  },
  contactName: {
    fontSize: 14,
    fontWeight: '600',
  },
  contactSub: {
    fontSize: 12,
  },
  customBox: {
    gap: 8,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 13.5,
  },
  sendCustomBtn: {
    height: 46,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  sendCustomText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
