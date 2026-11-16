import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export type CaseStatusVariant =
  | 'HEARING SCHEDULED'
  | 'ACTIVE · REVIEW'
  | 'PENDING'
  | 'CLOSED'
  | string;

interface CaseStatusBadgeProps {
  status: CaseStatusVariant;
}

export function CaseStatusBadge({ status }: CaseStatusBadgeProps) {
  const { isDark } = useAppTheme();

  const isHearing = status.toUpperCase().includes('HEARING');
  const isActiveReview = status.toUpperCase().includes('REVIEW');

  // Background and Text colors based on status and theme mode
  let backgroundColor: string;
  let textColor: string;

  if (isHearing) {
    backgroundColor = isDark ? 'rgba(212, 173, 102, 0.16)' : '#F5EEDB';
    textColor = isDark ? '#D4AD66' : '#9E772E';
  } else if (isActiveReview) {
    backgroundColor = isDark ? 'rgba(255, 255, 255, 0.08)' : '#EFEFEA';
    textColor = isDark ? '#D4D0C8' : '#57534E';
  } else {
    backgroundColor = isDark ? 'rgba(255, 255, 255, 0.08)' : '#EFEFEA';
    textColor = isDark ? '#9E9A90' : '#78716C';
  }

  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={[styles.text, { color: textColor }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
});
