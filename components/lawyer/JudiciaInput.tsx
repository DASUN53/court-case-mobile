import React, { useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { AlertCircle, Eye, EyeOff } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

interface JudiciaInputProps extends TextInputProps {
  label: string;
  isPassword?: boolean;
  error?: string;
}

export function JudiciaInput({
  label,
  isPassword,
  error,
  ...props
}: JudiciaInputProps) {
  const { colors, isDark } = useAppTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const borderColor = error
    ? colors.error
    : isFocused
    ? colors.accent
    : colors.border;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.surface,
            borderColor,
          },
        ]}>
        <TextInput
          {...props}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={Boolean(isPassword && !showPassword)}
          autoCorrect={isPassword ? false : props.autoCorrect}
          spellCheck={isPassword ? false : props.spellCheck}
          autoComplete={isPassword ? 'off' : props.autoComplete}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          style={[
            styles.input,
            { color: colors.text },
            Platform.OS === 'web'
              ? ({
                  colorScheme: isDark ? 'dark' : 'light',
                  outlineStyle: 'none',
                } as any)
              : null,
          ]}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword((prev) => !prev)}
            activeOpacity={0.7}
            accessibilityLabel={
              showPassword ? 'Hide password' : 'Show password'
            }
            style={styles.eyeBtn}>
            {showPassword ? (
              <EyeOff size={18} color={colors.textMuted} />
            ) : (
              <Eye size={18} color={colors.textMuted} />
            )}
          </TouchableOpacity>
        )}
      </View>

      {Boolean(error) && (
        <View style={styles.errorRow}>
          <AlertCircle size={13} color={colors.error} strokeWidth={2.2} />
          <Text style={[styles.errorText, { color: colors.error }]}>
            {error}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 8,
  },
  inputContainer: {
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    fontSize: 14,
    height: '100%',
  },
  eyeBtn: {
    padding: 6,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
  },
});
