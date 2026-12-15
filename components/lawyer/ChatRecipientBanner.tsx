import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Info } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface ChatRecipientBannerProps {
  name?: string;
  initials?: string;
  caseNumber?: string;
  isOnline?: boolean;
  showBackButton?: boolean;
  onBack?: () => void;
  onPressProfile?: () => void;
}

export function ChatRecipientBanner({
  name = 'Sarah Fernando',
  initials = 'SF',
  caseNumber = 'Case #2026/145',
  isOnline = false,
  showBackButton = false,
  onBack,
  onPressProfile,
}: ChatRecipientBannerProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={styles.contentRow}>
        {/* Optional Mobile Back Button to return to chat list */}
        {showBackButton && onBack && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onBack}
            style={[
              styles.backBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}>
            <ArrowLeft size={18} color={colors.text} strokeWidth={2} />
          </TouchableOpacity>
        )}

        {/* Clickable Client Avatar & Name Header */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={onPressProfile}
          disabled={!onPressProfile}
          accessibilityRole="button"
          accessibilityLabel={`View ${name} contact details`}
          style={styles.profilePressable}>
          {/* Client Avatar Circle */}
          <View style={styles.avatarWrap}>
            <View
              style={[
                styles.avatar,
                {
                  backgroundColor: isDark ? '#2E2A22' : '#E5DECE',
                },
              ]}>
              <Text
                style={[
                  styles.avatarText,
                  { color: isDark ? '#D4AD66' : '#1C1917' },
                ]}>
                {initials}
              </Text>
            </View>
            {isOnline && (
              <View
                style={[
                  styles.onlineDot,
                  { borderColor: colors.background },
                ]}
              />
            )}
          </View>

          {/* Client & Case Meta */}
          <View style={styles.infoCol}>
            <View style={styles.nameRow}>
              <Text numberOfLines={1} style={[styles.name, { color: colors.text }]}>
                {name}
              </Text>
              {Boolean(onPressProfile) && (
                <Info size={14} color={colors.accent} strokeWidth={2} />
              )}
            </View>
            <Text
              numberOfLines={1}
              style={[styles.subtitle, { color: colors.textSecondary }]}>
              {caseNumber} · Tap name for client info
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Underline Divider */}
      <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
    marginBottom: 12,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 14,
  },
  profilePressable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '700',
  },
  onlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#22C55E',
    borderWidth: 2,
  },
  infoCol: {
    flex: 1,
  },
  name: {
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 12,
  },
  divider: {
    height: 1,
  },
});
