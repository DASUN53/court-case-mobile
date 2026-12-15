import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export type CaseStatusVariant =
  | 'HEARING SCHEDULED'
  | 'ACTIVE · REVIEW'
  | 'ACTIVE · TRIAL'
  | 'PENDING · FILING'
  | 'PENDING · DISCOVERY'
  | 'PENDING'
  | 'CLOSED'
  | string;

interface CaseStatusBadgeProps {
  status: CaseStatusVariant;
}

export function CaseStatusBadge({ status }: CaseStatusBadgeProps) {
  const { isDark } = useAppTheme();

  const upper = status.toUpperCase();
  const isHearing = upper.includes('HEARING') || upper.includes('SCHEDULED');
  const isPending = upper.includes('PENDING');
  const isActive = upper.includes('ACTIVE') || upper.includes('REVIEW');

  let backgroundColor: string;
  let textColor: string;

  if (isHearing) {
    backgroundColor = isDark ? 'rgba(212, 173, 102, 0.16)' : '#F5EEDB';
    textColor = isDark ? '#D4AD66' : '#9E772E';
  } else if (isPending) {
    backgroundColor = isDark ? 'rgba(251, 191, 36, 0.14)' : '#FEF3C7';
    textColor = isDark ? '#FBBF24' : '#B45309';
  } else if (isActive) {
    backgroundColor = isDark ? 'rgba(74, 222, 128, 0.12)' : '#E4F3EA';
    textColor = isDark ? '#86EFAC' : '#1E5B3A';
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
