import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface CalendarDayItem {
  dayName: string;
  dayNumber: number;
  hasEvent?: boolean;
}

const DEFAULT_DAYS: CalendarDayItem[] = [
  { dayName: 'SUN', dayNumber: 16 },
  { dayName: 'MON', dayNumber: 17 },
  { dayName: 'TUE', dayNumber: 18, hasEvent: true },
  { dayName: 'WED', dayNumber: 19 },
  { dayName: 'THU', dayNumber: 20 },
];

interface CalendarDayStripProps {
  selectedDay?: number;
  onSelectDay?: (dayNumber: number) => void;
  days?: CalendarDayItem[];
}

export function CalendarDayStrip({
  selectedDay = 18,
  onSelectDay,
  days = DEFAULT_DAYS,
}: CalendarDayStripProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <View style={styles.container}>
      {days.map((item) => {
        const isSelected = selectedDay === item.dayNumber;

        // Active card styles
        const activeBg = isDark ? colors.surfaceElevated : '#1E352B';
        const activeBorder = isDark ? colors.borderSelected : '#1E352B';
        const activeDayNameColor = isDark ? colors.accent : '#A7C4B5';
        const activeNumberColor = isDark ? colors.text : '#FFFFFF';

        // Inactive card styles
        const inactiveBg = isDark ? colors.surface : '#FFFFFF';
        const inactiveBorder = colors.border;
        const inactiveDayNameColor = colors.textMuted;
        const inactiveNumberColor = colors.text;

        return (
          <TouchableOpacity
            key={item.dayNumber}
            activeOpacity={0.8}
            onPress={() => onSelectDay?.(item.dayNumber)}
            style={[
              styles.dayCard,
              {
                backgroundColor: isSelected ? activeBg : inactiveBg,
                borderColor: isSelected ? activeBorder : inactiveBorder,
              },
            ]}>
            <Text
              style={[
                styles.dayName,
                { color: isSelected ? activeDayNameColor : inactiveDayNameColor },
              ]}>
              {item.dayName}
            </Text>

            <Text
              style={[
                styles.dayNumber,
                { color: isSelected ? activeNumberColor : inactiveNumberColor },
              ]}>
              {item.dayNumber}
            </Text>

            {/* Event indicator dot */}
            <View
              style={[
                styles.dot,
                {
                  backgroundColor:
                    isSelected && item.hasEvent
                      ? '#D4AD66'
                      : item.hasEvent
                      ? colors.accent
                      : 'transparent',
                },
              ]}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  dayCard: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 68,
  },
  dayName: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  dayNumber: {
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '600',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 4,
  },
});

