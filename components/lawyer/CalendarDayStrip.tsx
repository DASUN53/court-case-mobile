import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface CalendarDayItem {
  dateKey: string; // YYYY-MM-DD
  dayName: string;
  dayNumber: number;
  isToday?: boolean;
  hasEvent?: boolean;
}

interface CalendarDayStripProps {
  selectedDateKey: string;
  onSelectDate: (dateKey: string) => void;
  days: CalendarDayItem[];
  onShiftDays?: (delta: number) => void;
}

export function CalendarDayStrip({
  selectedDateKey,
  onSelectDate,
  days,
  onShiftDays,
}: CalendarDayStripProps) {
  const { colors, isDark } = useAppTheme();

  return (
    <View style={styles.wrapper}>
      {onShiftDays && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => onShiftDays(-5)}
          accessibilityLabel="Previous dates"
          style={[
            styles.arrowBtn,
            {
              backgroundColor: isDark ? colors.surface : '#FFFFFF',
              borderColor: colors.border,
            },
          ]}>
          <ChevronLeft size={16} color={colors.textSecondary} strokeWidth={2} />
        </TouchableOpacity>
      )}

      <View style={styles.daysRow}>
        {days.map((item) => {
          const isSelected = selectedDateKey === item.dateKey;

          const activeBg = isDark ? colors.surfaceElevated : '#1E352B';
          const activeBorder = isDark ? colors.borderSelected : '#1E352B';
          const activeDayNameColor = isDark ? colors.accent : '#A7C4B5';
          const activeNumberColor = isDark ? colors.text : '#FFFFFF';

          const inactiveBg = isDark ? colors.surface : '#FFFFFF';
          const inactiveBorder = item.isToday ? colors.accent : colors.border;
          const inactiveDayNameColor = item.isToday
            ? colors.accent
            : colors.textMuted;
          const inactiveNumberColor = colors.text;

          return (
            <TouchableOpacity
              key={item.dateKey}
              activeOpacity={0.8}
              onPress={() => onSelectDate(item.dateKey)}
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
                  {
                    color: isSelected
                      ? activeDayNameColor
                      : inactiveDayNameColor,
                  },
                ]}>
                {item.isToday ? 'TODAY' : item.dayName}
              </Text>

              <Text
                style={[
                  styles.dayNumber,
                  {
                    color: isSelected
                      ? activeNumberColor
                      : inactiveNumberColor,
                  },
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

      {onShiftDays && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => onShiftDays(5)}
          accessibilityLabel="Upcoming dates"
          style={[
            styles.arrowBtn,
            {
              backgroundColor: isDark ? colors.surface : '#FFFFFF',
              borderColor: colors.border,
            },
          ]}>
          <ChevronRight size={16} color={colors.textSecondary} strokeWidth={2} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 22,
  },
  arrowBtn: {
    width: 30,
    minHeight: 72,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daysRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
  },
  dayCard: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 72,
  },
  dayName: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  dayNumber: {
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '600',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginTop: 4,
  },
});
