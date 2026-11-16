import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface PracticeNavigationItem {
  key: string;
  label: string;
  badge?: string | number;
  route?: string;
  onPress?: () => void;
}

export interface PracticeNavigationListProps {
  items?: PracticeNavigationItem[];
  onItemPress?: (item: PracticeNavigationItem) => void;
}

export const DEFAULT_PRACTICE_ITEMS: PracticeNavigationItem[] = [
  { key: 'clients', label: 'Clients', route: '/(lawyer)/(tabs)/cases' },
  { key: 'tasks', label: 'Tasks', route: '/(lawyer)/(tabs)/cases' },
  { key: 'consultations', label: 'Consultations', route: '/(lawyer)/(tabs)/calendar' },
  { key: 'reports', label: 'Practice reports' },
  { key: 'chambers', label: 'Chambers information' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'settings', label: 'Profile & settings' },
];

export function PracticeNavigationList({
  items = DEFAULT_PRACTICE_ITEMS,
  onItemPress,
}: PracticeNavigationListProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? '#191815' : '#FFFFFF',
          borderColor: isDark ? '#2B2822' : '#E6E1D7',
        },
      ]}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <TouchableOpacity
            key={item.key}
            activeOpacity={0.7}
            onPress={() => {
              if (item.onPress) {
                item.onPress();
              } else if (onItemPress) {
                onItemPress(item);
              }
            }}
            style={[
              styles.row,
              !isLast && [
                styles.rowBorder,
                { borderBottomColor: isDark ? '#23211C' : '#F0ECE4' },
              ],
            ]}>
            <Text style={[styles.label, { color: colors.text }]}>{item.label}</Text>

            <View style={styles.rightContent}>
              {item.badge !== undefined && (
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: isDark ? '#2A251D' : '#F5EEDD' },
                  ]}>
                  <Text style={[styles.badgeText, { color: colors.accent }]}>
                    {item.badge}
                  </Text>
                </View>
              )}
              <ChevronRight
                size={18}
                color={isDark ? '#6E6A62' : '#A8A29E'}
                strokeWidth={1.8}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
    marginVertical: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  rowBorder: {
    borderBottomWidth: 1,
  },
  label: {
    fontSize: 15,
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
