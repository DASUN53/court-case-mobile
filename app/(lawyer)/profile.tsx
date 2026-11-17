import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Lock,
  Moon,
  Save,
  Sun,
} from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaLogo } from '@/components/common/JudiciaLogo';

export default function LawyerProfileScreen() {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useAppTheme();

  // Profile Form States
  const [fullName, setFullName] = useState('Adv. John Perera');
  const [email, setEmail] = useState('counsel@pereralaw.lk');
  const [phone, setPhone] = useState('077 123 4567');
  const [chambers, setChambers] = useState('Perera & Associates Law Chambers');
  const [barNumber, setBarNumber] = useState('BASL/2012/8941');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    if (!fullName.trim() || !email.trim()) {
      Alert.alert('Validation Error', 'Full name and email address are required.');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      Alert.alert(
        'Profile Saved',
        'Your lawyer credentials and chambers information have been successfully updated.',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    }, 600);
  };

  const inputBgColor = isDark ? '#191815' : '#FFFFFF';
  const inputBorderColor = isDark ? '#2B2822' : '#E6E1D7';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Top Navigation Bar: Back | Judicia Logo | Theme Toggle */}
      <View style={[styles.navBar, { borderBottomColor: colors.borderSubtle }]}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={[
            styles.roundIconBtn,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}>
          <ArrowLeft size={18} color={colors.text} strokeWidth={2} />
        </TouchableOpacity>

        {/* Center Judicia Logo */}
        <View style={styles.centerLogo}>
          <JudiciaLogo variant="header" />
        </View>

        {/* Right Theme Toggle */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={toggleTheme}
          style={[
            styles.roundIconBtn,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}>
          {isDark ? (
            <Sun size={17} color={colors.accent} strokeWidth={2} />
          ) : (
            <Moon size={17} color={colors.accent} strokeWidth={2} />
          )}
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Header Title Section */}
          <View style={styles.headerSection}>
            <Text style={[styles.screenTitle, { color: colors.text }]}>
              Lawyer profile
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Manage your professional practice details & credentials.
            </Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formContainer}>
            {/* 1. Full Name */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.text }]}>Full Name</Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="Adv. Kamal Perera"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: inputBgColor,
                    borderColor: inputBorderColor,
                    color: colors.text,
                  },
                ]}
              />
            </View>

            {/* 2. Email Address */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.text }]}>Email address</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="counsel@example.com"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: inputBgColor,
                    borderColor: inputBorderColor,
                    color: colors.text,
                  },
                ]}
              />
            </View>

            {/* 3. Phone Number (Optional) */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.text }]}>
                Phone Number (Optional)
              </Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="077 123 4567"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: inputBgColor,
                    borderColor: inputBorderColor,
                    color: colors.text,
                  },
                ]}
              />
            </View>

            {/* 4. Chambers / Firm Name (Optional) */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.text }]}>
                Chambers / Firm Name (Optional)
              </Text>
              <TextInput
                value={chambers}
                onChangeText={setChambers}
                placeholder="e.g. Perera & Associates Law Chambers"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: inputBgColor,
                    borderColor: inputBorderColor,
                    color: colors.text,
                  },
                ]}
              />
            </View>

            {/* 5. BASL Bar Number (Optional) */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.text }]}>
                BASL Bar Number (Optional)
              </Text>
              <TextInput
                value={barNumber}
                onChangeText={setBarNumber}
                placeholder="e.g. BASL/2022/491"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: inputBgColor,
                    borderColor: inputBorderColor,
                    color: colors.text,
                  },
                ]}
              />
            </View>

            {/* 6. Password */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.text }]}>Password</Text>
              <View
                style={[
                  styles.passwordContainer,
                  {
                    backgroundColor: inputBgColor,
                    borderColor: inputBorderColor,
                  },
                ]}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholder="Min. 8 characters"
                  placeholderTextColor={colors.textMuted}
                  style={[styles.passwordInput, { color: colors.text }]}
                />
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={styles.eyeBtn}>
                  {showPassword ? (
                    <EyeOff size={18} color={colors.textMuted} />
                  ) : (
                    <Eye size={18} color={colors.textMuted} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Credentials Verified Notice */}
            <View style={styles.securityRow}>
              <Lock size={14} color={colors.textMuted} />
              <Text style={[styles.securityText, { color: colors.textMuted }]}>
                Credentials are securely encrypted and verified with the Bar Association.
              </Text>
            </View>

            {/* Save Changes CTA Button */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleSave}
              disabled={isSaving}
              style={[
                styles.saveButton,
                { backgroundColor: colors.buttonPrimary },
              ]}>
              <Save size={18} color={colors.buttonPrimaryText} strokeWidth={2.2} />
              <Text
                style={[
                  styles.saveButtonText,
                  { color: colors.buttonPrimaryText },
                ]}>
                {isSaving ? 'Saving changes...' : 'Save changes'}
              </Text>
            </TouchableOpacity>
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
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  roundIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerLogo: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 40,
  },
  headerSection: {
    marginBottom: 24,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  formContainer: {
    gap: 16,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  input: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  passwordContainer: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  passwordInput: {
    flex: 1,
    height: 50,
    fontSize: 15,
  },
  eyeBtn: {
    padding: 6,
  },
  securityRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 4,
    paddingHorizontal: 2,
  },
  securityText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
  },
  saveButton: {
    height: 52,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
