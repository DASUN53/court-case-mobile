import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import { LawyerProfileHeroCard } from '@/components/lawyer/LawyerProfileHeroCard';
import { PracticeNavigationList } from '@/components/lawyer/PracticeNavigationList';
import { PreviewClientButton } from '@/components/lawyer/PreviewClientButton';

export default function MoreScreen() {
  const { colors, isDark } = useAppTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top App Header */}
        <LawyerDashboardHeader lawyerName="John Perera" initials="JP" />

        <View style={styles.contentBody}>
          {/* Eyebrow & Title */}
          <Text style={[styles.eyebrow, { color: colors.accent }]}>
            ACCOUNT & PRACTICE
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>More</Text>

          {/* Lawyer Profile Hero Card */}
          <LawyerProfileHeroCard
            name="John Perera"
            role="Attorney-at-Law"
            verifiedOrg="BASL verified"
            chamber="Perera & Associates, Colombo 03"
            initials="JP"
          />

          {/* Navigation Menu List */}
          <PracticeNavigationList />

          {/* Preview Client Experience Outlined Action */}
          <PreviewClientButton />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  contentBody: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontFamily: 'serif',
    fontWeight: '500',
    marginBottom: 10,
  },
});
