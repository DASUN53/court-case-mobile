import React from 'react';
import {
  Image,
  Linking,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ExternalLink, FileText, X } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface CaseDocumentItem {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
  uri?: string;
  previewSummary?: string;
}

export interface CaseDocumentPreviewModalProps {
  visible: boolean;
  onClose: () => void;
  document: CaseDocumentItem | null;
  caseNumber: string;
}

export function CaseDocumentPreviewModal({
  visible,
  onClose,
  document,
  caseNumber,
}: CaseDocumentPreviewModalProps) {
  const { colors, isDark } = useAppTheme();

  if (!document) return null;

  const isImage =
    /\.(png|jpg|jpeg|webp|gif)$/i.test(document.name) ||
    document.type === 'IMAGE';

  const handleOpenExternal = () => {
    if (!document.uri) return;
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.open(document.uri, '_blank');
    } else {
      Linking.openURL(document.uri).catch(() => {});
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
          {/* Top Header */}
          <View style={styles.headerRow}>
            <View style={styles.titleCol}>
              <Text style={[styles.eyebrow, { color: colors.accent }]}>
                CASE {caseNumber} · {document.type}
              </Text>
              <Text
                numberOfLines={1}
                style={[styles.title, { color: colors.text }]}>
                {document.name}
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
              <X size={17} color={colors.text} />
            </TouchableOpacity>
          </View>

          <Text style={[styles.metaLine, { color: colors.textSecondary }]}>
            {document.size} · Added {document.uploadedAt}
          </Text>

          <ScrollView
            showsVerticalScrollIndicator={false}
            style={[
              styles.previewBox,
              {
                backgroundColor: isDark ? colors.surface : '#FFFFFF',
                borderColor: colors.border,
              },
            ]}>
            {isImage && document.uri ? (
              <Image
                source={{ uri: document.uri }}
                style={styles.previewImage}
                resizeMode="contain"
              />
            ) : (
              <View style={styles.docPreviewBody}>
                <View
                  style={[
                    styles.docBadge,
                    { backgroundColor: colors.accentSoft },
                  ]}>
                  <FileText size={24} color={colors.accent} strokeWidth={1.8} />
                </View>

                <Text style={[styles.docHeading, { color: colors.text }]}>
                  {document.name}
                </Text>

                <Text
                  style={[
                    styles.docContent,
                    { color: colors.textSecondary },
                  ]}>
                  {document.previewSummary ||
                    (document.uri
                      ? 'Document selected from your PC/device is attached to this case docket. Click the button below to view or download the full file.'
                      : 'Verified legal filing stored in the Judicia Case Registry.')}
                </Text>
              </View>
            )}
          </ScrollView>

          {Boolean(document.uri) ? (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleOpenExternal}
              style={[
                styles.primaryBtn,
                { backgroundColor: colors.buttonPrimary },
              ]}>
              <ExternalLink
                size={16}
                color={colors.buttonPrimaryText}
                strokeWidth={2.2}
              />
              <Text
                style={[
                  styles.primaryBtnText,
                  { color: colors.buttonPrimaryText },
                ]}>
                Open / Download File
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={onClose}
              style={[
                styles.primaryBtn,
                { backgroundColor: colors.buttonPrimary },
              ]}>
              <Text
                style={[
                  styles.primaryBtnText,
                  { color: colors.buttonPrimaryText },
                ]}>
                Done Reading
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.58)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 520,
    maxHeight: '85%',
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  titleCol: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginBottom: 3,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 19,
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
  metaLine: {
    fontSize: 12,
    marginTop: 6,
    marginBottom: 14,
  },
  previewBox: {
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 190,
    maxHeight: 320,
    marginBottom: 16,
  },
  previewImage: {
    width: '100%',
    height: 260,
  },
  docPreviewBody: {
    padding: 20,
    alignItems: 'center',
    gap: 10,
  },
  docBadge: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  docHeading: {
    fontFamily: 'serif',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  docContent: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  primaryBtn: {
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
  },
});
