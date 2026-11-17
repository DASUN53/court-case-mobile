import React, { useState } from 'react';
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
import { Briefcase, Users, ArrowRight } from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaHeader } from '@/components/lawyer/JudiciaHeader';
import { RoleSelectCard } from '@/components/lawyer/RoleSelectCard';

export default function WelcomeScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();
  const [selectedRole, setSelectedRole] = useState<'lawyer' | 'client'>('lawyer');

  const handleContinue = () => {
    if (selectedRole === 'lawyer') {
      router.push('/(auth)/login');
    } else {
      router.replace('/(client)/(tabs)');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <JudiciaHeader />

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={[styles.categoryTag, { color: colors.accent }]}>
            LEGAL PRACTICE, CLEARLY MANAGED
          </Text>

          <Text style={[styles.headline, { color: colors.text }]}>
            Justice moves forward,{'\n'}one matter at a time.
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            A calm, connected space for Sri Lankan legal professionals and their clients.
          </Text>
        </View>

        {/* Role Selection Box */}
        <View
          style={[
            styles.roleSection,
            {
              backgroundColor: isDark ? 'transparent' : '#FFFFFF',
              borderColor: isDark ? colors.borderSubtle : colors.border,
              borderWidth: isDark ? 0 : 1,
              borderTopWidth: 1,
              borderRadius: isDark ? 0 : 16,
              padding: isDark ? 0 : 18,
              paddingTop: 24,
              shadowColor: '#000',
              shadowOpacity: isDark ? 0 : 0.04,
              shadowRadius: 10,
              elevation: isDark ? 0 : 2,
            },
          ]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Welcome to Judicia
          </Text>
          <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
            Choose how you'll use the app.
          </Text>

          {/* Cards Row */}
          <View style={styles.cardsRow}>
            <RoleSelectCard
              title="I'm a Lawyer"
              description="Manage cases, clients and hearings"
              selected={selectedRole === 'lawyer'}
              onPress={() => setSelectedRole('lawyer')}
              icon={
                <Briefcase
                  size={19}
                  color={selectedRole === 'lawyer' ? colors.accent : colors.textMuted}
                />
              }
            />

            <RoleSelectCard
              title="I'm a Client"
              description="Follow my case and contact counsel"
              selected={selectedRole === 'client'}
              onPress={() => setSelectedRole('client')}
              icon={
                <Users
                  size={19}
                  color={selectedRole === 'client' ? colors.accent : colors.textMuted}
                />
              }
            />
          </View>

          {/* Primary Action Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleContinue}
            style={[styles.primaryButton, { backgroundColor: colors.buttonPrimary }]}>
            <Text style={[styles.primaryButtonText, { color: colors.buttonPrimaryText }]}>
              {selectedRole === 'lawyer' ? 'Continue as Lawyer' : 'Continue as Client'}
            </Text>
            <ArrowRight size={18} color={colors.buttonPrimaryText} strokeWidth={2.4} />
          </TouchableOpacity>

          {/* New to Judicia note */}
          <Text style={[styles.noteText, { color: colors.textSecondary }]}>
            New to Judicia? You can create your account on the next screen.
          </Text>
        </View>

        {/* Footer verification note */}
        <Text style={[styles.footerNotice, { color: colors.textMuted }]}>
          Attorneys-at-Law registered with the BASL are verified before access is approved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingBottom: 32,
  },
  heroSection: {
    marginTop: 28,
    marginBottom: 32,
  },
  categoryTag: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginBottom: 16,
  },
  headline: {
    fontFamily: 'serif',
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '600',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    maxWidth: '92%',
  },
  roleSection: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: 'serif',
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 6,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  primaryButton: {
    height: 52,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  noteText: {
    fontSize: 12.5,
    textAlign: 'center',
    marginTop: 14,
  },
  footerNotice: {
    fontSize: 11.5,
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 28,
  },
});
