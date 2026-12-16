import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Bell, ChevronRight, Sun } from 'lucide-react-native';
import { useAuth } from '@/context/AuthContext';
import { useAppTheme } from '@/context/ThemeContext';

export default function ClientMoreScreen() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const c = isDark ? colors.dark : colors.light;
  const initials = user?.full_name?.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'SF';

  const rows = [
    { label: 'Appointments', onPress: () => router.push('/(client)/(tabs)/appointments' as never) },
    { label: 'Notifications', onPress: () => router.push('/(client)/(tabs)/messages' as never) },
    { label: 'Profile & privacy', onPress: () => Alert.alert('Profile & privacy', 'Your account details are managed securely in your client profile.') },
    { label: 'Help & support', onPress: () => router.push('/(client)/(tabs)/messages' as never) },
  ];

  return (
    <SafeAreaView style={[s.screen, { backgroundColor: c.bg }]} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={[s.topbar, { borderBottomColor: c.border }]}>
        <View><Text style={[s.headerKicker, { color: c.gold }]}>WELCOME BACK</Text><Text style={[s.headerName, { color: c.text }]}>{user?.full_name || 'Sarah Fernando'}</Text></View>
        <View style={s.topActions}>
          <TouchableOpacity accessibilityLabel="Toggle theme" onPress={toggleTheme} style={[s.roundButton, { borderColor: c.border }]}><Sun size={18} color={c.gold} /></TouchableOpacity>
          <TouchableOpacity accessibilityLabel="Notifications" onPress={() => router.push('/(client)/(tabs)/messages' as never)} style={[s.roundButton, { borderColor: c.border }]}><Bell size={18} color={c.text} /></TouchableOpacity>
          <View style={[s.smallAvatar, { backgroundColor: c.green }]}><Text style={[s.smallAvatarText, { color: c.text }]}>{initials}</Text></View>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <Text style={[s.pageKicker, { color: c.gold }]}>ACCOUNT &amp; PRACTICE</Text>
        <Text style={[s.pageTitle, { color: c.text }]}>More</Text>

        <View style={[s.profileCard, { backgroundColor: c.green }]}>
          <View style={[s.profileAvatar, { backgroundColor: c.avatarBg }]}><Text style={[s.profileInitials, { color: c.avatarText }]}>{initials}</Text></View>
          <View style={s.flex}><Text style={[s.profileName, { color: c.text }]}>{user?.full_name || 'Sarah Fernando'}</Text><Text style={[s.profileDetail, { color: c.muted }]}>{user?.email || 'Client account'}</Text></View>
        </View>

        <View style={[s.menu, { backgroundColor: c.surface, borderColor: c.border }]}>
          {rows.map((row, index) => <TouchableOpacity key={row.label} onPress={row.onPress} style={[s.menuRow, index > 0 && { borderTopWidth: 1, borderTopColor: c.border }]}>
            <Text style={[s.menuLabel, { color: c.text }]}>{row.label}</Text><ChevronRight size={18} color={c.text} />
          </TouchableOpacity>)}
        </View>

        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/(lawyer)/(tabs)' as never)} style={[s.previewButton, { borderColor: c.gold }]}><Text style={[s.previewText, { color: c.gold }]}>Preview Lawyer experience</Text></TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const colors = {
  dark: { bg: '#121411', surface: '#1D201D', border: '#343833', text: '#F1EFE9', muted: '#A3A49D', gold: '#D5B16A', green: '#20392E', avatarBg: '#294236', avatarText: '#E4E6DD' },
  light: { bg: '#F7F5EF', surface: '#FFFFFF', border: '#DDD9CE', text: '#252620', muted: '#77786F', gold: '#A7813D', green: '#DDE9E0', avatarBg: '#C9D7CC', avatarText: '#364B3D' },
};

const s = StyleSheet.create({
  screen: { flex: 1 },
  topbar: { height: 86, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: StyleSheet.hairlineWidth },
  headerKicker: { fontSize: 9, letterSpacing: 2, fontWeight: '700', marginBottom: 5 },
  headerName: { fontFamily: 'Georgia', fontSize: 20 },
  topActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  roundButton: { width: 39, height: 39, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  smallAvatar: { width: 40, height: 40, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  smallAvatarText: { fontSize: 11, fontWeight: '700' },
  content: { paddingHorizontal: 20, paddingTop: 29, paddingBottom: 30 },
  pageKicker: { fontSize: 9, letterSpacing: 2, fontWeight: '700', marginBottom: 17 },
  pageTitle: { fontFamily: 'Georgia', fontSize: 38, lineHeight: 45, marginBottom: 14 },
  profileCard: { minHeight: 98, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, marginBottom: 14 },
  profileAvatar: { width: 58, height: 58, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  profileInitials: { fontFamily: 'Georgia', fontSize: 17 },
  flex: { flex: 1 },
  profileName: { fontFamily: 'Georgia', fontSize: 17, marginBottom: 5 },
  profileDetail: { fontSize: 9 },
  menu: { borderWidth: 1 },
  menuRow: { minHeight: 48, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  menuLabel: { fontSize: 10 },
  previewButton: { height: 43, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  previewText: { fontSize: 9 },
});
