import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Bell,
  Calendar,
  CheckCheck,
  FileWarning,
  MessageSquare,
} from 'lucide-react-native';

import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaNavHeader } from '@/components/lawyer/JudiciaNavHeader';

interface NotificationAlertItem {
  id: string;
  type: 'hearing' | 'message' | 'deadline';
  title: string;
  body: string;
  time: string;
  unread: boolean;
  route: string;
}

const INITIAL_ALERTS: NotificationAlertItem[] = [
  {
    id: 'n1',
    type: 'hearing',
    title: 'Hearing Confirmed · Courtroom 4',
    body: 'Estate Dispute & Inheritance (Case #2026/145) scheduled at District Court of Colombo.',
    time: '15m ago',
    unread: true,
    route: '/(lawyer)/case-details/2026-145',
  },
  {
    id: 'n2',
    type: 'message',
    title: 'New Message from Ruwan Jayasinghe',
    body: 'Signed affidavit for Case #2026/098 has been delivered to Colombo 03 chambers.',
    time: '1h ago',
    unread: true,
    route: '/(lawyer)/(tabs)/messages',
  },
  {
    id: 'n3',
    type: 'deadline',
    title: 'Filing Deadline Reminder',
    body: 'Witness statement due soon for Case #2026/145.',
    time: 'Yesterday',
    unread: false,
    route: '/(lawyer)/(tabs)/calendar',
  },
];

export default function LawyerNotificationsScreen() {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();

  const [alerts, setAlerts] = useState<NotificationAlertItem[]>(INITIAL_ALERTS);
  const [courtDiaryAlerts, setCourtDiaryAlerts] = useState(true);
  const [clientMessagesAlerts, setClientMessagesAlerts] = useState(true);
  const [deadlineReminders, setDeadlineReminders] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  const unreadCount = alerts.filter((a) => a.unread).length;

  const handleMarkAllRead = () => {
    setAlerts((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const handleOpenAlert = (item: NotificationAlertItem) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === item.id ? { ...a, unread: false } : a))
    );
    router.push(item.route as any);
  };

  const renderIcon = (type: NotificationAlertItem['type']) => {
    switch (type) {
      case 'hearing':
        return <Calendar size={17} color={colors.accent} strokeWidth={2} />;
      case 'message':
        return <MessageSquare size={17} color={colors.accent} strokeWidth={2} />;
      case 'deadline':
        return <FileWarning size={17} color={colors.accent} strokeWidth={2} />;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <JudiciaNavHeader />

        <View style={styles.titleRow}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.accent }]}>
              ALERTS & PREFERENCES
            </Text>
            <Text style={[styles.title, { color: colors.text }]}>
              Notifications
            </Text>
          </View>

          {unreadCount > 0 && (
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={handleMarkAllRead}
              style={[
                styles.markReadBtn,
                {
                  backgroundColor: colors.accentSoft,
                  borderColor: colors.accent,
                },
              ]}>
              <CheckCheck size={14} color={colors.accent} strokeWidth={2.2} />
              <Text style={[styles.markReadText, { color: colors.accent }]}>
                Mark all read
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Recent Alerts */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Recent alerts
            </Text>
            <Text style={[styles.unreadMeta, { color: colors.textMuted }]}>
              {unreadCount} unread
            </Text>
          </View>

          {alerts.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.82}
              onPress={() => handleOpenAlert(item)}
              style={[
                styles.alertCard,
                {
                  backgroundColor: isDark ? colors.surface : '#FFFFFF',
                  borderColor: item.unread ? colors.accent : colors.border,
                },
              ]}>
              <View
                style={[
                  styles.alertIconWrap,
                  { backgroundColor: colors.accentSoft },
                ]}>
                {renderIcon(item.type)}
              </View>

              <View style={styles.alertBody}>
                <View style={styles.alertTopRow}>
                  <Text
                    numberOfLines={1}
                    style={[styles.alertTitle, { color: colors.text }]}>
                    {item.title}
                  </Text>
                  {item.unread && (
                    <View
                      style={[
                        styles.unreadDot,
                        { backgroundColor: colors.accent },
                      ]}
                    />
                  )}
                </View>

                <Text style={[styles.alertDesc, { color: colors.textSecondary }]}>
                  {item.body}
                </Text>
                <Text style={[styles.alertTime, { color: colors.textMuted }]}>
                  {item.time}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Notification Preferences */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Alert preferences
          </Text>

          <View
            style={[
              styles.prefsCard,
              {
                backgroundColor: isDark ? colors.surface : '#FFFFFF',
                borderColor: colors.border,
              },
            ]}>
            {[
              {
                key: 'diary',
                title: 'Court Diary Alerts',
                desc: 'Hearing confirmations and courtroom updates',
                value: courtDiaryAlerts,
                onValueChange: setCourtDiaryAlerts,
              },
              {
                key: 'messages',
                title: 'Client Correspondence',
                desc: 'Direct messages and uploaded client documents',
                value: clientMessagesAlerts,
                onValueChange: setClientMessagesAlerts,
              },
              {
                key: 'deadlines',
                title: 'Filing Deadline Reminders',
                desc: '24h and 48h advance registry due reminders',
                value: deadlineReminders,
                onValueChange: setDeadlineReminders,
              },
              {
                key: 'digest',
                title: 'Weekly Practice Digest',
                desc: 'Monday summary of upcoming docket dates',
                value: weeklyDigest,
                onValueChange: setWeeklyDigest,
              },
            ].map((pref, index, arr) => (
              <View
                key={pref.key}
                style={[
                  styles.prefRow,
                  index < arr.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: colors.borderSubtle,
                  },
                ]}>
                <View style={styles.prefIcon}>
                  <Bell size={16} color={colors.accent} strokeWidth={2} />
                </View>
                <View style={styles.prefInfo}>
                  <Text style={[styles.prefTitle, { color: colors.text }]}>
                    {pref.title}
                  </Text>
                  <Text
                    style={[styles.prefDesc, { color: colors.textSecondary }]}>
                    {pref.desc}
                  </Text>
                </View>
                <Switch
                  value={pref.value}
                  onValueChange={pref.onValueChange}
                  trackColor={{
                    false: isDark ? '#343129' : '#D6D0C4',
                    true: isDark ? '#6D5830' : '#1E352B',
                  }}
                  thumbColor={pref.value ? '#D4AD66' : '#F4F1EA'}
                />
              </View>
            ))}
          </View>
        </View>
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 20,
    gap: 10,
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
  },
  markReadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
  },
  markReadText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sectionBlock: {
    marginBottom: 24,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: 'serif',
    fontSize: 19,
    fontWeight: '600',
    marginBottom: 10,
  },
  unreadMeta: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 12,
    marginBottom: 10,
  },
  alertIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertBody: {
    flex: 1,
    gap: 3,
  },
  alertTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  alertTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  alertDesc: {
    fontSize: 12.5,
    lineHeight: 18,
  },
  alertTime: {
    fontSize: 11,
    marginTop: 2,
  },
  prefsCard: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  prefIcon: {
    width: 32,
    alignItems: 'center',
  },
  prefInfo: {
    flex: 1,
    gap: 2,
  },
  prefTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  prefDesc: {
    fontSize: 12,
  },
});
