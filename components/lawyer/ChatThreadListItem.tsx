import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerChatThread } from '@/src/data/lawyerMessagesData';

export interface ChatThreadListItemProps {
  thread: LawyerChatThread;
  isSelected?: boolean;
  onPress: () => void;
}

export function ChatThreadListItem({
  thread,
  isSelected = false,
  onPress,
}: ChatThreadListItemProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.78}
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor: isSelected
            ? isDark
              ? '#221E15'
              : '#F7F1E5'
            : isDark
              ? colors.surface
              : '#FFFFFF',
          borderColor: isSelected ? colors.accent : colors.borderSubtle,
        },
      ]}>
      {/* Avatar Circle with Online Indicator */}
      <View style={styles.avatarWrap}>
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: isSelected
                ? isDark
                  ? '#342B1A'
                  : '#EADCB9'
                : isDark
                  ? '#2B2822'
                  : '#EAE3D5',
            },
          ]}>
          <Text
            style={[
              styles.avatarText,
              { color: isDark ? '#D4AD66' : '#1C1917' },
            ]}>
            {thread.clientInitials}
          </Text>
        </View>
        {thread.isOnline && (
          <View
            style={[
              styles.onlineDot,
              { borderColor: isDark ? colors.surface : '#FFFFFF' },
            ]}
          />
        )}
      </View>

      {/* Main Text Content */}
      <View style={styles.bodyCol}>
        {/* Top Row: Client Name & Timestamp */}
        <View style={styles.topRow}>
          <Text
            numberOfLines={1}
            style={[
              styles.clientName,
              { color: colors.text },
              thread.unreadCount > 0 && styles.unreadName,
            ]}>
            {thread.clientName}
          </Text>
          <Text
            style={[
              styles.timestamp,
              {
                color:
                  thread.unreadCount > 0 ? colors.accent : colors.textMuted,
              },
            ]}>
            {thread.lastTimestamp}
          </Text>
        </View>

        {/* Case Reference Subtitle */}
        <Text
          numberOfLines={1}
          style={[styles.caseRef, { color: colors.accentText }]}>
          {thread.caseNumber} · {thread.caseTitle}
        </Text>

        {/* Bottom Row: Last Message Preview & Unread Badge */}
        <View style={styles.bottomRow}>
          <Text
            numberOfLines={1}
            style={[
              styles.lastMessage,
              {
                color:
                  thread.unreadCount > 0 ? colors.text : colors.textSecondary,
              },
            ]}>
            {thread.lastMessage}
          </Text>

          {thread.unreadCount > 0 && (
            <View
              style={[
                styles.unreadBadge,
                { backgroundColor: colors.accent },
              ]}>
              <Text
                style={[
                  styles.unreadText,
                  { color: colors.textOnAccent },
                ]}>
                {thread.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
    gap: 12,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
  },
  onlineDot: {
    position: 'absolute',
    right: 1,
    bottom: 1,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#22C55E',
    borderWidth: 2,
  },
  bodyCol: {
    flex: 1,
    gap: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  clientName: {
    flex: 1,
    fontFamily: 'serif',
    fontSize: 16,
    fontWeight: '600',
  },
  unreadName: {
    fontWeight: '700',
  },
  timestamp: {
    fontSize: 11,
    fontWeight: '500',
  },
  caseRef: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 1,
  },
  lastMessage: {
    flex: 1,
    fontSize: 12.5,
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: {
    fontSize: 11,
    fontWeight: '700',
  },
});

