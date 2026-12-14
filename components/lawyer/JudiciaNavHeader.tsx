import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Sun, Moon } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

interface JudiciaNavHeaderProps {
  onBack?: () => void;
}

export function JudiciaNavHeader({ onBack }: JudiciaNavHeaderProps) {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useAppTheme();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.headerRow}>
      {/* Back Button */}
      <TouchableOpacity
        onPress={handleBack}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        style={[styles.circleBtn, { borderColor: colors.border, backgroundColor: colors.surface }]}>
        <ArrowLeft size={18} color={colors.text} strokeWidth={2} />
      </TouchableOpacity>

      {/* Centered Brand */}
      <View style={styles.brandContainer}>
        <View style={[styles.logoBadge, { borderColor: colors.accent }]}>
          <Text style={[styles.logoText, { color: colors.accent }]}>J</Text>
        </View>
        <Text style={[styles.brandTitle, { color: colors.text }]}>JUDICIA</Text>
      </View>

      {/* Theme Toggle Button */}
      <TouchableOpacity
        onPress={toggleTheme}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel="Toggle light and dark theme"
        style={[styles.circleBtn, { borderColor: colors.border, backgroundColor: colors.surface }]}>
        {isDark ? (
          <Sun size={18} color={colors.accent} strokeWidth={2} />
        ) : (
          <Moon size={18} color={colors.accent} strokeWidth={2} />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '600',
  },
  brandTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 4,
  },
});
