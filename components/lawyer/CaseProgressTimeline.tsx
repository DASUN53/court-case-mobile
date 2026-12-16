import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface CaseProgressStage {
  id: string;
  stepNumber: number;
  title: string;
  activeDescription: string;
}

export const DEFAULT_CASE_STAGES: CaseProgressStage[] = [
  {
    id: 'registered',
    stepNumber: 1,
    title: 'Matter registered',
    activeDescription: 'Matter brief opened and logged in chambers registry.',
  },
  {
    id: 'initial-review',
    stepNumber: 2,
    title: 'Initial review complete',
    activeDescription: 'Preliminary pleadings and client brief reviewed.',
  },
  {
    id: 'evidence-documents',
    stepNumber: 3,
    title: 'Evidence & documents',
    activeDescription:
      'We are collecting the documents needed to support your matter.',
  },
  {
    id: 'court-arguments',
    stepNumber: 4,
    title: 'Court arguments',
    activeDescription: 'Oral submissions and trial arguments before the bench.',
  },
  {
    id: 'judgment',
    stepNumber: 5,
    title: 'Judgment',
    activeDescription: 'Final court determination and decree entry.',
  },
];

interface CaseProgressTimelineProps {
  activeStepIndex: number;
  onSelectStep?: (index: number) => void;
}

export function CaseProgressTimeline({
  activeStepIndex,
  onSelectStep,
}: CaseProgressTimelineProps) {
  const { colors, isDark } = useAppTheme();

  const completedCircleBg = isDark ? '#2D6A4F' : '#1E3A2F';
  const lineColor = isDark ? '#33302A' : '#E5E0D5';
  const activeBorderColor = isDark ? '#D4AD66' : '#B68A3E';
  const activeHaloBg = isDark
    ? 'rgba(212, 173, 102, 0.14)'
    : '#F5EFE2';
  const upcomingBg = isDark ? colors.surface : '#FFFFFF';

  return (
    <View style={styles.timelineWrap}>
      {DEFAULT_CASE_STAGES.map((stage, index) => {
        const isCompleted = index < activeStepIndex;
        const isActive = index === activeStepIndex;
        const isLast = index === DEFAULT_CASE_STAGES.length - 1;

        const subtitle = isCompleted
          ? 'Completed'
          : isActive
            ? stage.activeDescription
            : 'Upcoming';

        return (
          <TouchableOpacity
            key={stage.id}
            activeOpacity={onSelectStep ? 0.75 : 1}
            onPress={() => onSelectStep?.(index)}
            disabled={!onSelectStep}
            style={styles.stepRow}>
            {/* Left Vertical Marker & Connector Line */}
            <View style={styles.markerColumn}>
              {isActive ? (
                <View
                  style={[
                    styles.activeHalo,
                    { backgroundColor: activeHaloBg, borderColor: lineColor },
                  ]}>
                  <View
                    style={[
                      styles.circleBase,
                      styles.activeInnerCircle,
                      {
                        borderColor: activeBorderColor,
                        backgroundColor: isDark ? colors.surface : '#FAF7F0',
                      },
                    ]}>
                    <Text
                      style={[
                        styles.activeNumberText,
                        { color: isDark ? '#D4AD66' : '#785A28' },
                      ]}>
                      {stage.stepNumber}
                    </Text>
                  </View>
                </View>
              ) : isCompleted ? (
                <View
                  style={[
                    styles.circleBase,
                    { backgroundColor: completedCircleBg },
                  ]}>
                  <Check size={14} color="#FFFFFF" strokeWidth={2.6} />
                </View>
              ) : (
                <View
                  style={[
                    styles.circleBase,
                    styles.upcomingCircle,
                    {
                      backgroundColor: upcomingBg,
                      borderColor: lineColor,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.upcomingNumberText,
                      { color: colors.textMuted },
                    ]}>
                    {stage.stepNumber}
                  </Text>
                </View>
              )}

              {!isLast && (
                <View
                  style={[
                    styles.verticalLine,
                    {
                      backgroundColor: isCompleted
                        ? completedCircleBg
                        : lineColor,
                    },
                  ]}
                />
              )}
            </View>

            {/* Right Text Column */}
            <View
              style={[
                styles.contentColumn,
                !isLast && styles.contentSpacing,
              ]}>
              <Text
                style={[
                  styles.stageTitle,
                  {
                    color: isActive || isCompleted
                      ? colors.text
                      : colors.textSecondary,
                  },
                ]}>
                {stage.title}
              </Text>
              <Text
                style={[
                  styles.stageSubtitle,
                  { color: colors.textSecondary },
                ]}>
                {subtitle}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  timelineWrap: {
    marginTop: 4,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  markerColumn: {
    width: 38,
    alignItems: 'center',
  },
  circleBase: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeHalo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeInnerCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
  },
  upcomingCircle: {
    borderWidth: 1.25,
  },
  activeNumberText: {
    fontSize: 12,
    fontWeight: '700',
  },
  upcomingNumberText: {
    fontSize: 12,
    fontWeight: '600',
  },
  verticalLine: {
    width: 1.5,
    flex: 1,
    minHeight: 16,
    marginVertical: 2,
  },
  contentColumn: {
    flex: 1,
    paddingLeft: 12,
    paddingTop: 2,
  },
  contentSpacing: {
    paddingBottom: 18,
  },
  stageTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  stageSubtitle: {
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 2,
  },
});

