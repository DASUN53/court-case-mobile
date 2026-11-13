import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Sun, Moon } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export function JudiciaHeader() {
  const { colors, isDark, toggleTheme } = useAppTheme();

  return (
    <View style={styles.headerRow}>
      {/* Brand logo & title */}
      <View style={styles.brandContainer}>
        <View style={[styles.logoBadge, { borderColor: colors.accent }]}>
          <Text style={[styles.logoText, { color: colors.accent }]}>J</Text>
        </View>
        <Text style={[styles.brandTitle, { color: colors.text }]}>JUDICIA</Text>
      </View>

      {/* Theme toggle button */}
      <TouchableOpacity
        onPress={toggleTheme}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel="Toggle light and dark theme"
        style={[styles.toggleBtn, { borderColor: colors.border, backgroundColor: colors.surface }]}>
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
    paddingHorizontal: 4,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '600',
  },
  brandTitle: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 4.5,
  },
  toggleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
