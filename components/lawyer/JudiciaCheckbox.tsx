import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

interface JudiciaCheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function JudiciaCheckbox({ label, checked, onChange }: JudiciaCheckboxProps) {
  const { colors } = useAppTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onChange(!checked)}
      style={styles.row}>
      <View
        style={[
          styles.checkbox,
          {
            backgroundColor: checked ? colors.accent : colors.surface,
            borderColor: checked ? colors.accent : colors.border,
          },
        ]}>
        {checked && <Check size={12} color={colors.textOnAccent} strokeWidth={3} />}
      </View>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
  },
});
