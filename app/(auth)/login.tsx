import React, { useState } from 'react';
import {
  ActivityIndicator,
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
import { AlertCircle, ArrowRight, Info, Lock } from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { useAuth } from '@/src/context/AuthContext';
import { JudiciaNavHeader } from '@/components/lawyer/JudiciaNavHeader';
import { JudiciaInput } from '@/components/lawyer/JudiciaInput';
import { JudiciaCheckbox } from '@/components/lawyer/JudiciaCheckbox';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LawyerLoginScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [authError, setAuthError] = useState<string | null>(null);
  const [infoNotice, setInfoNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (emailError) setEmailError(undefined);
    if (authError) setAuthError(null);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (passwordError) setPasswordError(undefined);
    if (authError) setAuthError(null);
  };

  const handleSignIn = async () => {
    const trimmedEmail = email.trim();
    let hasValidationError = false;

    setInfoNotice(null);

    if (!trimmedEmail) {
      setEmailError('Invalid username: please enter your registered email address.');
      hasValidationError = true;
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      setEmailError('Invalid username: please enter a valid email format.');
      hasValidationError = true;
    } else {
      setEmailError(undefined);
    }

    if (!password || password.length === 0) {
      setPasswordError('Invalid password: please enter your password.');
      hasValidationError = true;
    } else {
      setPasswordError(undefined);
    }

    if (hasValidationError) {
      setAuthError('Authorization required: please provide a valid email and password.');
      return;
    }

    setAuthError(null);
    setIsSubmitting(true);

    try {
      await login(
        {
          email: trimmedEmail.toLowerCase(),
          password,
        },
        {
          keepSignedIn,
          requiredRole: 'LAWYER',
        }
      );
    } catch (error: any) {
      const serverMsg: string = error?.message || '';
      const lower = serverMsg.toLowerCase();

      if (lower.includes('invalid') || lower.includes('401') || lower.includes('credentials')) {
        setAuthError('Invalid username or password. Access to Lawyer Workspace denied.');
        setEmailError('Verify your registered lawyer email');
        setPasswordError('Verify your password');
      } else {
        setAuthError(
          serverMsg || 'Authentication failed. Please check your credentials and try again.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    setAuthError(null);
    setInfoNotice(
      'For security reasons, contact your Chambers Administrator or BASL support to reset your Lawyer Portal credentials.'
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Header with Back Button & Theme Toggle */}
          <JudiciaNavHeader />

          {/* Heading Section */}
          <View style={styles.titleSection}>
            <Text style={[styles.eyebrow, { color: colors.accent }]}>LAWYER ACCESS</Text>
            <Text style={[styles.title, { color: colors.text }]}>Welcome back</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Sign in with your verified lawyer credentials to access your practice workspace.
            </Text>
          </View>

          {/* Database Auth Warning Banner */}
          {Boolean(authError) && (
            <View
              style={[
                styles.alertBanner,
                {
                  backgroundColor: isDark
                    ? 'rgba(248, 113, 113, 0.12)'
                    : 'rgba(220, 38, 38, 0.08)',
                  borderColor: colors.error,
                },
              ]}>
              <AlertCircle size={18} color={colors.error} strokeWidth={2.2} />
              <Text style={[styles.alertBannerText, { color: colors.error }]}>
                {authError}
              </Text>
            </View>
          )}

          {/* Forgot Password Info Banner */}
          {Boolean(infoNotice) && (
            <View
              style={[
                styles.alertBanner,
                {
                  backgroundColor: colors.accentSoft,
                  borderColor: colors.accent,
                },
              ]}>
              <Info size={18} color={colors.accent} strokeWidth={2.2} />
              <Text style={[styles.alertBannerText, { color: colors.text }]}>
                {infoNotice}
              </Text>
            </View>
          )}

          {/* Form */}
          <View style={styles.form}>
            <JudiciaInput
              label="Email address"
              placeholder="name@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={handleEmailChange}
              error={emailError}
            />

            <JudiciaInput
              label="Password"
              placeholder="Enter your password"
              isPassword
              value={password}
              onChangeText={handlePasswordChange}
              error={passwordError}
            />

            {/* Checkbox & Forgot Password Row */}
            <View style={styles.optionsRow}>
              <JudiciaCheckbox
                label="Keep me signed in"
                checked={keepSignedIn}
                onChange={setKeepSignedIn}
              />
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleForgotPassword}>
                <Text style={[styles.forgotLink, { color: colors.accent }]}>
                  Forgot password?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Sign In Primary CTA */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleSignIn}
              disabled={isSubmitting}
              style={[
                styles.submitBtn,
                {
                  backgroundColor: colors.buttonPrimary,
                  opacity: isSubmitting ? 0.7 : 1,
                },
              ]}>
              {isSubmitting ? (
                <>
                  <ActivityIndicator size="small" color={colors.buttonPrimaryText} />
                  <Text style={[styles.submitText, { color: colors.buttonPrimaryText }]}>
                    Verifying credentials...
                  </Text>
                </>
              ) : (
                <>
                  <Text style={[styles.submitText, { color: colors.buttonPrimaryText }]}>
                    Sign in
                  </Text>
                  <ArrowRight size={18} color={colors.buttonPrimaryText} strokeWidth={2.4} />
                </>
              )}
            </TouchableOpacity>

            {/* Create Account Link */}
            <View style={styles.registerRow}>
              <Text style={[styles.registerText, { color: colors.textSecondary }]}>
                New to Judicia?{' '}
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  router.push({
                    pathname: '/(auth)/register',
                    params: { role: 'lawyer' },
                  })
                }>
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
              Authorized Lawyer Access only · Credentials are encrypted and verified with the database.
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
    marginBottom: 22,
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
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
  },
  alertBannerText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  form: {
    marginBottom: 32,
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
