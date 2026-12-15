import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FileText, Image as ImageIcon, UserCheck, X } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface ChatAttachmentMenuProps {
  visible: boolean;
  onClose: () => void;
  onPickDocument: () => void;
  onPickImage: () => void;
  onPickContact: () => void;
}

export function ChatAttachmentMenu({
  visible,
  onClose,
  onPickDocument,
  onPickImage,
  onPickContact,
}: ChatAttachmentMenuProps) {
  const { colors, isDark } = useAppTheme();

  if (!visible) return null;

  const items = [
    {
      key: 'document',
      label: 'Document',
      subtitle: 'PDF, Word, Briefs from PC',
      icon: FileText,
      iconBg: isDark ? '#2B2418' : '#F3E8D2',
      iconColor: '#D4AD66',
      onPress: onPickDocument,
    },
    {
      key: 'image',
      label: 'Photos & Images',
      subtitle: 'Evidence & scans from PC',
      icon: ImageIcon,
      iconBg: isDark ? '#1A2D24' : '#E0EFE7',
      iconColor: '#4ADE80',
      onPress: onPickImage,
    },
    {
      key: 'contact',
      label: 'Contact',
      subtitle: 'Share contact or .vcf card',
      icon: UserCheck,
      iconBg: isDark ? '#1E2538' : '#E2E9F8',
      iconColor: '#60A5FA',
      onPress: onPickContact,
    },
  ];

  return (
    <View
      style={[
        styles.menuCard,
        {
          backgroundColor: isDark ? colors.surfaceElevated : '#FFFFFF',
          borderColor: colors.border,
          shadowColor: '#000',
          shadowOpacity: isDark ? 0.3 : 0.1,
          shadowRadius: 14,
          elevation: 6,
        },
      ]}>
      <View style={styles.menuHeader}>
        <Text style={[styles.menuTitle, { color: colors.textMuted }]}>
          ATTACH FROM DEVICE / PC
        </Text>
        <TouchableOpacity activeOpacity={0.7} onPress={onClose}>
          <X size={15} color={colors.textMuted} />
        </TouchableOpacity>
      </View>

      <View style={styles.optionsRow}>
        {items.map((item) => {
          const IconComponent = item.icon;
          return (
            <TouchableOpacity
              key={item.key}
              activeOpacity={0.8}
              onPress={item.onPress}
              style={[
                styles.optionTile,
                {
                  backgroundColor: isDark ? colors.surface : '#FAF8F5',
                  borderColor: colors.borderSubtle,
                },
              ]}>
              <View style={[styles.iconCircle, { backgroundColor: item.iconBg }]}>
                <IconComponent size={20} color={item.iconColor} strokeWidth={2} />
              </View>
              <Text style={[styles.optionLabel, { color: colors.text }]}>
                {item.label}
              </Text>
              <Text
                numberOfLines={1}
                style={[styles.optionSub, { color: colors.textSecondary }]}>
                {item.subtitle}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  menuCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 8,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  menuTitle: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  optionTile: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 6,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    textAlign: 'center',
  },
  optionSub: {
    fontSize: 10.5,
    textAlign: 'center',
  },
});
