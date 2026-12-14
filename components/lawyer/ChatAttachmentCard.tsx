import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FileText, ArrowDown } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface ChatAttachmentCardProps {
  fileName?: string;
  fileSize?: string;
  fileType?: string;
  onPress?: () => void;
}

export function ChatAttachmentCard({
  fileName = 'Notice of hearing.pdf',
  fileSize = '284 KB',
  fileType = 'PDF',
  onPress,
}: ChatAttachmentCardProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: isDark ? colors.surface : '#FFFFFF',
          borderColor: colors.border,
          shadowColor: '#000',
          shadowOpacity: isDark ? 0 : 0.03,
          shadowRadius: 6,
          elevation: isDark ? 0 : 2,
        },
      ]}>
      {/* File Document Icon */}
      <View style={styles.iconWrap}>
        <FileText size={20} color={colors.text} strokeWidth={1.8} />
      </View>

      {/* File Metadata */}
      <View style={styles.metaCol}>
        <Text style={[styles.fileName, { color: colors.text }]}>{fileName}</Text>
        <Text style={[styles.fileInfo, { color: colors.textSecondary }]}>
          {fileType} · {fileSize}
        </Text>
      </View>

      {/* Download Action */}
      <View style={styles.actionBtn}>
        <ArrowDown size={18} color={colors.text} strokeWidth={2} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
    marginBottom: 16,
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaCol: {
    flex: 1,
  },
  fileName: {
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 3,
  },
  fileInfo: {
    fontSize: 11.5,
  },
  actionBtn: {
    padding: 4,
  },
});
