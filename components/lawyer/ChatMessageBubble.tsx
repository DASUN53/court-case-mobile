import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface ChatMessageBubbleProps {
  message: string;
  timestamp: string;
  isSender?: boolean;
  status?: string;
}

export function ChatMessageBubble({
  message,
  timestamp,
  isSender = false,
  status,
}: ChatMessageBubbleProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        isSender ? styles.senderContainer : styles.receiverContainer,
      ]}>
      {/* Message Bubble Card */}
      <View
        style={[
          styles.bubble,
          isSender
            ? styles.senderBubble
            : [
                styles.receiverBubble,
                {
                  backgroundColor: isDark ? colors.surface : '#FFFFFF',
                  borderColor: colors.border,
                  shadowColor: '#000',
                  shadowOpacity: isDark ? 0 : 0.03,
                  shadowRadius: 6,
                  elevation: isDark ? 0 : 2,
                },
              ],
        ]}>
        <Text
          style={[
            styles.messageText,
            { color: isSender ? '#F4F1EA' : colors.text },
          ]}>
          {message}
        </Text>

        {/* Timestamp / Status inside or at bottom of bubble */}
        <Text
          style={[
            styles.metaText,
            { color: isSender ? '#A1B2A9' : colors.textMuted },
          ]}>
          {timestamp}
          {status ? ` · ${status}` : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    flexDirection: 'row',
  },
  senderContainer: {
    justifyContent: 'flex-end',
  },
  receiverContainer: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '84%',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  receiverBubble: {
    borderWidth: 1,
  },
  senderBubble: {
    backgroundColor: '#1E352B',
  },
  messageText: {
    fontSize: 13.5,
    lineHeight: 20,
    marginBottom: 6,
  },
  metaText: {
    fontSize: 10.5,
  },
});
