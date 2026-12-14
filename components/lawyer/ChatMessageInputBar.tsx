import React from 'react';
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Plus, ArrowUp } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

interface ChatMessageInputBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onAttach?: () => void;
}

export function ChatMessageInputBar({
  value,
  onChangeText,
  onSend,
  onAttach,
}: ChatMessageInputBarProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? colors.surface : '#FFFFFF',
          borderColor: colors.border,
          shadowColor: '#000',
          shadowOpacity: isDark ? 0 : 0.04,
          shadowRadius: 8,
          elevation: isDark ? 0 : 3,
        },
      ]}>
      {/* Plus Attachment Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onAttach}
        style={styles.attachBtn}
        accessibilityRole="button"
        accessibilityLabel="Attach file">
        <Plus size={20} color={colors.textSecondary} strokeWidth={2} />
      </TouchableOpacity>

      {/* Message Text Input */}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Write a message.."
        placeholderTextColor={colors.textMuted}
        style={[styles.input, { color: colors.text }]}
        multiline={false}
      />

      {/* Gold Send Button */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onSend}
        style={[
          styles.sendBtn,
          {
            backgroundColor: '#C59B4D',
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel="Send message">
        <ArrowUp size={18} color="#14120E" strokeWidth={2.4} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 52,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 10,
    marginTop: 10,
    marginBottom: 8,
  },
  attachBtn: {
    padding: 4,
  },
  input: {
    flex: 1,
    fontSize: 14,
    height: '100%',
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
