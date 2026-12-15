import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Sun, Moon, Bell } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { useAuth } from '@/src/context/AuthContext';

export interface LawyerDashboardHeaderProps {
  lawyerName?: string;
  initials?: string;
  greeting?: string;
}

export function getTimeBasedGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return 'GOOD MORNING';
  } else if (hour >= 12 && hour < 17) {
    return 'GOOD AFTERNOON';
  } else if (hour >= 17 && hour < 21) {
    return 'GOOD EVENING';
  } else {
    return 'GOOD NIGHT';
  }
}

export function LawyerDashboardHeader({
  lawyerName = 'John Perera',
  initials = 'JP',
  greeting,
}: LawyerDashboardHeaderProps) {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useAppTheme();
  const { user } = useAuth();

  const displayName = user?.full_name || lawyerName;
  const displayInitials = useMemo(() => {
    if (!user?.full_name) return initials;
    return user.full_name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  }, [user?.full_name, initials]);

  const currentGreeting = useMemo(() => {
    return greeting ? greeting.toUpperCase() : getTimeBasedGreeting();
  }, [greeting]);

  return (
    <View style={styles.container}>
      {/* Left: Greeting & Name */}
      <View style={styles.leftCol}>
        <Text style={[styles.greeting, { color: colors.accent }]}>{currentGreeting}</Text>
        <Text style={[styles.name, { color: colors.text }]}>{displayName}</Text>
      </View>

      {/* Right: Quick Action Controls */}
      <View style={styles.actions}>
        {/* Theme Toggle */}
        <TouchableOpacity
          onPress={toggleTheme}
          activeOpacity={0.7}
          style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {isDark ? (
            <Sun size={17} color={colors.accent} strokeWidth={2} />
          ) : (
            <Moon size={17} color={colors.accent} strokeWidth={2} />
          )}
        </TouchableOpacity>

        {/* Notifications */}
        <TouchableOpacity
          onPress={() => router.push('/(lawyer)/notifications')}
          activeOpacity={0.7}
          style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Bell size={17} color={colors.text} strokeWidth={1.8} />
          <View style={[styles.unreadDot, { backgroundColor: colors.accent }]} />
        </TouchableOpacity>

        {/* Lawyer Initials Avatar */}
        <TouchableOpacity
          onPress={() => router.push('/(lawyer)/profile')}
          activeOpacity={0.7}
          style={[styles.avatar, { backgroundColor: '#1A2E26', borderColor: colors.border }]}>
          <Text style={styles.avatarText}>{displayInitials}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  leftCol: {
    paddingLeft: 2,
  },
  greeting: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginBottom: 4,
  },
  name: {
    fontFamily: 'serif',
    fontSize: 24,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#86EFAC',
  },
});
