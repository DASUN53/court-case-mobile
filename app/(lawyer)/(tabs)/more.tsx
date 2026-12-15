import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LogOut } from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { useAuth } from '@/src/context/AuthContext';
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
  const { user, logout } = useAuth();

  const displayName = user?.full_name || 'John Perera';
  const displayInitials = displayName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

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
        router.push('/(lawyer)/reports');
        break;
      case 'chambers':
        router.push('/(lawyer)/chambers');
        break;
      case 'notifications':
        router.push('/(lawyer)/notifications');
        break;
      case 'settings':
        router.push('/(lawyer)/profile');
        break;
      default:
        if (item.route) {
          router.push(item.route as any);
        }
    }
  };

  const handleProfilePress = () => {
    router.push('/(lawyer)/profile');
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
          name={displayName}
          role="Attorney-at-Law"
          verifiedOrg="BASL verified"
          chamber="Perera & Associates, Colombo 03"
          initials={displayInitials}
          onPress={handleProfilePress}
        />

        {/* Navigation Menu List */}
        <PracticeNavigationList onItemPress={handleMenuItemPress} />

        {/* Preview Client Experience Outlined Action */}
        <PreviewClientButton
          onPress={() => router.push('/(client)/(tabs)')}
        />

        {/* Secure Sign Out Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={logout}
          style={[
            styles.signOutBtn,
            {
              backgroundColor: isDark
                ? 'rgba(248, 113, 113, 0.1)'
                : 'rgba(220, 38, 38, 0.06)',
              borderColor: colors.error,
            },
          ]}>
          <LogOut size={16} color={colors.error} strokeWidth={2.1} />
          <Text style={[styles.signOutText, { color: colors.error }]}>
            Sign out of Chambers
          </Text>
        </TouchableOpacity>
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
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 13,
    marginTop: 4,
  },
  signOutText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
