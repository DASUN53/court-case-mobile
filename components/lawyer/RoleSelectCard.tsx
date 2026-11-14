import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

interface RoleSelectCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  selected: boolean;
  onPress: () => void;
}

export function RoleSelectCard({
  title,
  description,
  icon,
  selected,
  onPress,
}: RoleSelectCardProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: selected
            ? colors.surfaceSelected
            : isDark
            ? colors.surface
            : '#FFFFFF',
          borderColor: selected ? colors.borderSelected : colors.border,
        },
      ]}>
      <View
        style={[
          styles.iconWrapper,
          {
            backgroundColor: selected ? colors.iconBadgeSelected : colors.iconBadge,
          },
        ]}>
        {icon}
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.description, { color: colors.textSecondary }]}>
        {description}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1.2,
    padding: 16,
    minHeight: 145,
    justifyContent: 'flex-start',
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    fontFamily: 'serif',
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
  },
});
