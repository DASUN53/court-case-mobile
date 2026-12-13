import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
} from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaNavHeader } from '@/components/lawyer/JudiciaNavHeader';

const JURISDICTIONS = [
  'District Court of Colombo',
  'Commercial High Court',
  'Court of Appeal',
  'Supreme Court of Sri Lanka',
  'District Court of Kandy',
];

export default function ChambersInformationScreen() {
  const { colors, isDark } = useAppTheme();

  const [chambersName, setChambersName] = useState(
    'Perera & Associates Law Chambers'
  );
  const [address, setAddress] = useState(
    'Level 4, Legal Towers, Kollupitiya, Colombo 03'
  );
  const [phone, setPhone] = useState('+94 11 234 5678');
  const [email, setEmail] = useState('chambers@pereralaw.lk');
  const [hours, setHours] = useState('Mon – Fri · 8:30 AM – 5:30 PM');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const inputBg = isDark ? colors.surface : '#FFFFFF';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <JudiciaNavHeader />

        <View style={styles.titleSection}>
          <Text style={[styles.eyebrow, { color: colors.accent }]}>
            PRACTICE DETAILS
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>
            Chambers information
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Registered firm address, office hours, and BASL credentials.
          </Text>
        </View>

        {/* Firm Hero Card */}
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: isDark ? '#162820' : '#1E352B',
              borderColor: isDark ? '#233F32' : '#2A4A3C',
            },
          ]}>
          <View style={styles.heroTopRow}>
            <View style={styles.heroIconWrap}>
              <Building2 size={22} color="#D4AD66" strokeWidth={1.8} />
            </View>
            <View style={styles.verifiedBadge}>
              <ShieldCheck size={13} color="#86EFAC" strokeWidth={2.2} />
              <Text style={styles.verifiedText}>BASL #2012/8941</Text>
            </View>
          </View>

          <Text style={styles.firmTitle}>{chambersName}</Text>
          <Text style={styles.firmLocation}>{address}</Text>
        </View>

        {savedNotice && (
          <View
            style={[
              styles.savedBanner,
              {
                backgroundColor: isDark
                  ? 'rgba(74, 222, 128, 0.14)'
                  : '#ECFDF5',
                borderColor: colors.success,
              },
            ]}>
            <CheckCircle2 size={16} color={colors.success} strokeWidth={2.2} />
            <Text style={[styles.savedText, { color: colors.success }]}>
              Chambers information updated successfully.
            </Text>
          </View>
        )}

        {/* Editable Chambers Details */}
        <View style={styles.formSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Chambers contact & location
          </Text>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>
              Chambers Name
            </Text>
            <View
              style={[
                styles.inputBox,
                { backgroundColor: inputBg, borderColor: colors.border },
              ]}>
              <Building2 size={16} color={colors.accent} />
              <TextInput
                value={chambersName}
                onChangeText={setChambersName}
                style={[styles.input, { color: colors.text }]}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>
              Street Address
            </Text>
            <View
              style={[
                styles.inputBox,
                { backgroundColor: inputBg, borderColor: colors.border },
              ]}>
              <MapPin size={16} color={colors.accent} />
              <TextInput
                value={address}
                onChangeText={setAddress}
                style={[styles.input, { color: colors.text }]}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>
              Chambers Telephone
            </Text>
            <View
              style={[
                styles.inputBox,
                { backgroundColor: inputBg, borderColor: colors.border },
              ]}>
              <Phone size={16} color={colors.accent} />
              <TextInput
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                style={[styles.input, { color: colors.text }]}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>
              Official Email
            </Text>
            <View
              style={[
                styles.inputBox,
                { backgroundColor: inputBg, borderColor: colors.border },
              ]}>
              <Mail size={16} color={colors.accent} />
              <TextInput
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={[styles.input, { color: colors.text }]}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>
              Consultation Hours
            </Text>
            <View
              style={[
                styles.inputBox,
                { backgroundColor: inputBg, borderColor: colors.border },
              ]}>
              <Clock size={16} color={colors.accent} />
              <TextInput
                value={hours}
                onChangeText={setHours}
                style={[styles.input, { color: colors.text }]}
              />
            </View>
          </View>
        </View>

        {/* Court Jurisdictions */}
        <View style={styles.jurisdictionBlock}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Active court jurisdictions
          </Text>
          <View style={styles.chipsWrap}>
            {JURISDICTIONS.map((court) => (
              <View
                key={court}
                style={[
                  styles.chip,
                  {
                    backgroundColor: inputBg,
                    borderColor: colors.border,
                  },
                ]}>
                <Text style={[styles.chipText, { color: colors.text }]}>
                  {court}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Save Action */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSave}
          style={[styles.saveBtn, { backgroundColor: colors.buttonPrimary }]}>
          <Save size={18} color={colors.buttonPrimaryText} strokeWidth={2.2} />
          <Text
            style={[styles.saveBtnText, { color: colors.buttonPrimaryText }]}>
            Update chambers info
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  titleSection: {
    marginTop: 8,
    marginBottom: 16,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.6,
    marginBottom: 4,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 30,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13.5,
  },
  heroCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 18,
    marginBottom: 18,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  heroIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(212, 173, 102, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(134, 239, 172, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#86EFAC',
  },
  firmTitle: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '600',
    color: '#FAF8F5',
    marginBottom: 4,
  },
  firmLocation: {
    fontSize: 12.5,
    color: '#A7BDB2',
  },
  savedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 16,
  },
  savedText: {
    fontSize: 13,
    fontWeight: '600',
  },
  formSection: {
    gap: 14,
    marginBottom: 22,
  },
  sectionTitle: {
    fontFamily: 'serif',
    fontSize: 19,
    fontWeight: '600',
    marginBottom: 4,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 48,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    height: '100%',
  },
  jurisdictionBlock: {
    marginBottom: 24,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '500',
  },
  saveBtn: {
    height: 52,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveBtnText: {
    fontSize: 15.5,
    fontWeight: '700',
  },
});
