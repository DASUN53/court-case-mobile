import React from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import { LawyerProfileHeroCard } from '@/components/lawyer/LawyerProfileHeroCard';
import {
  PracticeNavigationItem,
  PracticeNavigationList,
} from '@/components/lawyer/PracticeNavigationList';
import { PreviewClientButton } from '@/components/lawyer/PreviewClientButton';

export default function MoreScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();

  const handleMenuItemPress = (item: PracticeNavigationItem) => {
    switch (item.key) {
      case 'clients':
        router.push('/(lawyer)/(tabs)/cases');
        break;
      case 'tasks':
        router.push('/(lawyer)/(tabs)/cases');
        break;
      case 'consultations':
        router.push('/(lawyer)/(tabs)/calendar');
        break;
      case 'reports':
        Alert.alert(
          'Practice Reports',
          'August 2026 Summary:\n• 12 Active Matters\n• 4 Upcoming Hearings\n• 96% Timely Filings\n• Chambers: Perera & Associates',
          [{ text: 'Close', style: 'cancel' }]
        );
        break;
      case 'chambers':
        Alert.alert(
          'Chambers Information',
          'Perera & Associates\nLevel 4, Legal Towers, Colombo 03, Sri Lanka\nBASL Registration: #BASL/2012/8941\nContact: chambers@pereralaw.lk',
          [{ text: 'OK' }]
        );
        break;
      case 'notifications':
        Alert.alert(
          'Notification Preferences',
          'Court diary alerts, client messages, and hearing calendar reminders are currently ENABLED.',
          [{ text: 'Manage Settings' }, { text: 'Done', style: 'cancel' }]
        );
        break;
      case 'settings':
        Alert.alert(
          'Profile & Settings',
          'Attorney John Perera\nSenior Partner · Civil & Commercial Litigation\nSecurity: Two-Factor Authentication Active',
          [{ text: 'Done' }]
        );
        break;
      default:
        if (item.route) {
          router.push(item.route as any);
        }
    }
  };

  const handleProfilePress = () => {
    Alert.alert(
      'Counsel Profile',
      'John Perera, Attorney-at-Law\nAdmitted to the Supreme Court of Sri Lanka\nMember of the Bar Association of Sri Lanka (BASL)',
      [{ text: 'Dismiss', style: 'cancel' }]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top App Header - Now comfortably padded from screen edges */}
        <LawyerDashboardHeader lawyerName="John Perera" initials="JP" />

        {/* Section Heading & Category Eyebrow */}
        <View style={styles.titleSection}>
          <Text style={[styles.eyebrow, { color: colors.accent }]}>
            ACCOUNT & PRACTICE
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>More</Text>
        </View>

        {/* Lawyer Profile Hero Card */}
        <LawyerProfileHeroCard
          name="John Perera"
          role="Attorney-at-Law"
          verifiedOrg="BASL verified"
          chamber="Perera & Associates, Colombo 03"
          initials="JP"
          onPress={handleProfilePress}
        />

        {/* Navigation Menu List */}
        <PracticeNavigationList onItemPress={handleMenuItemPress} />

        {/* Preview Client Experience Outlined Action */}
        <PreviewClientButton
          onPress={() => router.push('/(client)/(tabs)')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 40,
  },
  titleSection: {
    marginTop: 18,
    marginBottom: 4,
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
    marginBottom: 8,
  },
});
