import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

interface ChatRecipientBannerProps {
  name?: string;
  initials?: string;
  caseNumber?: string;
}

export function ChatRecipientBanner({
  name = 'Sarah Fernando',
  initials = 'SF',
  caseNumber = 'Case #2026/145',
}: ChatRecipientBannerProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={styles.contentRow}>
        {/* Client Avatar Circle */}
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

        {/* Client & Case Meta */}
        <View style={styles.infoCol}>
          <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {caseNumber} · Secure correspondence
          </Text>
        </View>
      </View>

      {/* Underline Divider */}
      <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
    marginBottom: 16,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 14,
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
