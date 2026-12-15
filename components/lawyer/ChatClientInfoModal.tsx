import React from 'react';
import {
  Linking,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Briefcase,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerChatThread } from '@/src/data/lawyerMessagesData';

export interface ChatClientInfoModalProps {
  visible: boolean;
  onClose: () => void;
  thread: LawyerChatThread | null;
}

export function ChatClientInfoModal({
  visible,
  onClose,
  thread,
}: ChatClientInfoModalProps) {
  const router = useRouter();
  const { colors, isDark } = useAppTheme();

  if (!thread) return null;

  const handleOpenEmail = () => {
    if (!thread.clientEmail) return;
    Linking.openURL(`mailto:${thread.clientEmail}`).catch(() => {});
  };

  const handleCallPhone = () => {
    if (!thread.clientPhone) return;
    const sanitized = thread.clientPhone.replace(/[^+\d]/g, '');
    Linking.openURL(`tel:${sanitized}`).catch(() => {});
  };

  const handleViewCaseFile = () => {
    onClose();
    router.push(`/(lawyer)/case-details/${thread.caseId}` as any);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
            },
          ]}>
          {/* Top Bar */}
          <View style={styles.topRow}>
            <Text style={[styles.eyebrow, { color: colors.accent }]}>
              CLIENT PROFILE & CONTACT
            </Text>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={onClose}
              style={[
                styles.closeBtn,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}>
              <X size={17} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Forest Emerald Client Identity Banner */}
          <View
            style={[
              styles.heroBox,
              {
                backgroundColor: isDark ? '#162820' : '#1E352B',
                borderColor: isDark ? '#233F32' : '#2A4A3C',
              },
            ]}>
            <View style={styles.avatarWrap}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>{thread.clientInitials}</Text>
              </View>
              {thread.isOnline && <View style={styles.onlineDot} />}
            </View>

            <View style={styles.identityCol}>
              <Text style={styles.clientName}>{thread.clientName}</Text>
              <Text style={styles.caseLabel}>
                {thread.caseNumber} · {thread.caseTitle}
              </Text>
            </View>
          </View>

          {/* Contact Information Rows */}
          <View
            style={[
              styles.infoBox,
              {
                backgroundColor: isDark ? colors.surface : '#FFFFFF',
                borderColor: colors.border,
              },
            ]}>
            {/* Email Address */}
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={handleOpenEmail}
              style={[
                styles.infoRow,
                { borderBottomWidth: 1, borderBottomColor: colors.borderSubtle },
              ]}>
              <View
                style={[styles.iconWrap, { backgroundColor: colors.accentSoft }]}>
                <Mail size={16} color={colors.accent} strokeWidth={2} />
              </View>
              <View style={styles.infoTextCol}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
                  EMAIL ADDRESS
                </Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {thread.clientEmail}
                </Text>
              </View>
              <ExternalLink size={14} color={colors.textMuted} />
            </TouchableOpacity>

            {/* Phone Number */}
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={handleCallPhone}
              style={[
                styles.infoRow,
                thread.clientLocation && {
                  borderBottomWidth: 1,
                  borderBottomColor: colors.borderSubtle,
                },
              ]}>
              <View
                style={[styles.iconWrap, { backgroundColor: colors.accentSoft }]}>
                <Phone size={16} color={colors.accent} strokeWidth={2} />
              </View>
              <View style={styles.infoTextCol}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
                  PHONE NUMBER
                </Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {thread.clientPhone}
                </Text>
              </View>
              <ExternalLink size={14} color={colors.textMuted} />
            </TouchableOpacity>

            {/* Optional Location */}
            {Boolean(thread.clientLocation) && (
              <View style={styles.infoRow}>
                <View
                  style={[
                    styles.iconWrap,
                    { backgroundColor: colors.accentSoft },
                  ]}>
                  <MapPin size={16} color={colors.accent} strokeWidth={2} />
                </View>
                <View style={styles.infoTextCol}>
                  <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
                    ADDRESS / LOCATION
                  </Text>
                  <Text style={[styles.infoValue, { color: colors.text }]}>
                    {thread.clientLocation}
                  </Text>
                </View>
              </View>
            )}
          </View>

          {/* Action Button: Open Case File */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleViewCaseFile}
            style={[
              styles.caseBtn,
              { backgroundColor: colors.buttonPrimary },
            ]}>
            <Briefcase
              size={16}
              color={colors.buttonPrimaryText}
              strokeWidth={2.2}
            />
            <Text
              style={[styles.caseBtnText, { color: colors.buttonPrimaryText }]}>
              View Case File ({thread.caseNumber})
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 14,
    marginBottom: 16,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#2A4A3C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'serif',
    fontSize: 19,
    fontWeight: '700',
    color: '#FAF8F5',
  },
  onlineDot: {
    position: 'absolute',
    right: 1,
    bottom: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#1E352B',
  },
  identityCol: {
    flex: 1,
    gap: 3,
  },
  clientName: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '600',
    color: '#FAF8F5',
  },
  caseLabel: {
    fontSize: 12,
    color: '#D4AD66',
    fontWeight: '500',
  },
  infoBox: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextCol: {
    flex: 1,
    gap: 2,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  caseBtn: {
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  caseBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
