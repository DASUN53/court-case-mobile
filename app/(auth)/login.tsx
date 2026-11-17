import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowRight, Lock } from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaNavHeader } from '@/components/lawyer/JudiciaNavHeader';
import { JudiciaInput } from '@/components/lawyer/JudiciaInput';
import { JudiciaCheckbox } from '@/components/lawyer/JudiciaCheckbox';

export default function LawyerLoginScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  const handleSignIn = () => {
    // Navigates into the Lawyer Practice Workspace
    router.replace('/(lawyer)/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Header with Back Button & Theme Toggle */}
          <JudiciaNavHeader />

          {/* Heading Section */}
          <View style={styles.titleSection}>
            <Text style={[styles.eyebrow, { color: colors.accent }]}>LAWYER ACCESS</Text>
            <Text style={[styles.title, { color: colors.text }]}>Welcome back</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Sign in to your practice workspace.
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <JudiciaInput
              label="Email address"
              placeholder="name@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <JudiciaInput
              label="Password"
              placeholder="Enter your password"
              isPassword
              value={password}
              onChangeText={setPassword}
            />

            {/* Checkbox & Forgot Password Row */}
            <View style={styles.optionsRow}>
              <JudiciaCheckbox
                label="Keep me signed in"
                checked={keepSignedIn}
                onChange={setKeepSignedIn}
              />
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={[styles.forgotLink, { color: colors.accent }]}>
                  Forgot password?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Sign In Primary CTA */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleSignIn}
              style={[styles.submitBtn, { backgroundColor: colors.buttonPrimary }]}>
              <Text style={[styles.submitText, { color: colors.buttonPrimaryText }]}>
                Sign in
              </Text>
              <ArrowRight size={18} color={colors.buttonPrimaryText} strokeWidth={2.4} />
            </TouchableOpacity>

            {/* Create Account Link */}
            <View style={styles.registerRow}>
              <Text style={[styles.registerText, { color: colors.textSecondary }]}>
                New to Judicia?{' '}
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => router.push('/(auth)/register')}>
                <Text style={[styles.registerLink, { color: colors.accent }]}>
                  Create an account
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom Security / Verification Badge */}
          <View style={styles.securityBadge}>
            <Lock size={14} color={colors.textMuted} />
            <Text style={[styles.securityText, { color: colors.textMuted }]}>
              Lawyer accounts remain pending until professional credentials are verified.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingBottom: 28,
  },
  titleSection: {
    marginTop: 24,
    marginBottom: 28,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 12,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  form: {
    marginBottom: 36,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 24,
  },
  forgotLink: {
    fontSize: 13,
    fontWeight: '500',
  },
  submitBtn: {
    height: 52,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitText: {
    fontSize: 16,
    fontWeight: '700',
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  registerText: {
    fontSize: 13,
  },
  registerLink: {
    fontSize: 13,
    fontWeight: '600',
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 'auto',
  },
  securityText: {
    fontSize: 11.5,
    lineHeight: 16,
    textAlign: 'center',
    flex: 1,
  },
});
