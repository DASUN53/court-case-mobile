import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface PreviewClientButtonProps {
  label?: string;
  onPress?: () => void;
}

export function PreviewClientButton({
  label = 'Preview Client experience',
  onPress,
}: PreviewClientButtonProps) {
  const router = useRouter();
  const { isDark } = useAppTheme();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push('/(client)/(tabs)');
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      style={[
        styles.button,
        {
          borderColor: isDark ? '#7A6337' : '#C5A059',
          backgroundColor: isDark ? 'rgba(212, 173, 102, 0.04)' : 'rgba(197, 160, 89, 0.05)',
        },
      ]}>
      <Text
        style={[
          styles.buttonText,
          {
            color: isDark ? '#D4AD66' : '#9E772E',
          },
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});
