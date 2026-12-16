import React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Bell, Sun } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { useAppTheme } from '@/context/ThemeContext';

export default function ClientMessagesScreen() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const c = isDark ? palette.dark : palette.light;
  const initials = user?.full_name?.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'SF';

  return (
    <SafeAreaView style={[s.screen, { backgroundColor: c.bg }]} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={[s.topbar, { borderBottomColor: c.border }]}>
        <View><Text style={[s.kicker, { color: c.gold }]}>WELCOME BACK</Text><Text style={[s.clientName, { color: c.text }]}>{user?.full_name || 'Sarah Fernando'}</Text></View>
        <View style={s.topActions}>
          <TouchableOpacity accessibilityLabel="Toggle theme" onPress={toggleTheme} style={[s.roundButton, { borderColor: c.border }]}><Sun size={18} color={c.gold} /></TouchableOpacity>
          <TouchableOpacity accessibilityLabel="Notifications" style={[s.roundButton, { borderColor: c.border }]}><Bell size={18} color={c.text} /></TouchableOpacity>
          <View style={[s.avatarSmall, { backgroundColor: c.green }]}><Text style={[s.avatarText, { color: c.text }]}>{initials}</Text></View>
        </View>
      </View>

      <KeyboardAvoidingView style={s.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={0}>
        <View style={[s.conversationHeader, { borderBottomColor: c.border }]}>
          <View style={[s.lawyerAvatar, { backgroundColor: c.avatar }]}><Text style={[s.lawyerInitials, { color: c.avatarText }]}>JP</Text></View>
          <View style={s.flex}><Text style={[s.lawyerName, { color: c.text }]}>John Perera</Text><Text style={[s.caseSubtitle, { color: c.muted }]}>Case #2026/145 · Secure correspondence</Text></View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const palette = {
  dark: { bg: '#121411', surface: '#1D201D', border: '#343833', text: '#F1EFE9', muted: '#A3A49D', gold: '#D5B16A', onGold: '#171711', green: '#20392E', avatar: '#DED5C0', avatarText: '#514735' },
  light: { bg: '#F7F5EF', surface: '#FFFFFF', border: '#DDD9CE', text: '#252620', muted: '#77786F', gold: '#A7813D', onGold: '#FFFFFF', green: '#DDE9E0', avatar: '#DED5C0', avatarText: '#514735' },
};

const s = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  topbar: { height: 86, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: StyleSheet.hairlineWidth },
  kicker: { fontSize: 9, letterSpacing: 2, fontWeight: '700', marginBottom: 5 },
  clientName: { fontFamily: 'Georgia', fontSize: 20 },
  topActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  roundButton: { width: 39, height: 39, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  avatarSmall: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 11, fontWeight: '700' },
  conversationHeader: { minHeight: 78, marginHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1 },
  lawyerAvatar: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  lawyerInitials: { fontSize: 11, fontWeight: '600' },
  lawyerName: { fontFamily: 'Georgia', fontSize: 15, marginBottom: 3 },
  caseSubtitle: { fontSize: 8 },
});
