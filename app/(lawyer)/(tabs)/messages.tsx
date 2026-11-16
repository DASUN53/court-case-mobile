import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';

import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import { ChatRecipientBanner } from '@/components/lawyer/ChatRecipientBanner';
import {
  ChatMessageBubble,
  ChatMessageBubbleProps,
} from '@/components/lawyer/ChatMessageBubble';
import { ChatAttachmentCard } from '@/components/lawyer/ChatAttachmentCard';
import { ChatMessageInputBar } from '@/components/lawyer/ChatMessageInputBar';

const INITIAL_MESSAGES: ChatMessageBubbleProps[] = [
  {
    message: 'Good morning. The hearing has been confirmed for 18 August at 9:30 AM.',
    timestamp: '9:12 AM',
    isSender: false,
  },
  {
    message:
      'Thank you, Sarah. Please upload your proof of residence before Thursday.',
    timestamp: '9:18 AM',
    status: 'Delivered',
    isSender: true,
  },
];

export default function LawyerMessagesScreen() {
  const { client, caseNo } = useLocalSearchParams<{ client?: string; caseNo?: string }>();
  const { colors, isDark } = useAppTheme();

  const recipientName = client || 'Sarah Fernando';
  const recipientCase = caseNo || 'Case #2026/145';
  const recipientInitials = client
    ? client
        .split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    : 'SF';

  const [messages, setMessages] = useState<ChatMessageBubbleProps[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage: ChatMessageBubbleProps = {
      message: inputText.trim(),
      timestamp: 'Just now',
      status: 'Delivered',
      isSender: true,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText('');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}>
        <View style={styles.content}>
          {/* Top Header */}
          <LawyerDashboardHeader lawyerName="John Perera" initials="JP" />

          {/* Recipient / Case Info Banner */}
          <ChatRecipientBanner
            name={recipientName}
            initials={recipientInitials}
            caseNumber={recipientCase}
          />

          {/* Chat Stream */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollStream}>
            {/* Date Tag */}
            <View style={styles.dateTagWrapper}>
              <Text style={[styles.dateTag, { color: colors.textMuted }]}>
                TODAY
              </Text>
            </View>

            {/* Message Bubbles */}
            {messages.map((item, index) => (
              <ChatMessageBubble key={index} {...item} />
            ))}

            {/* Document Attachment Card */}
            <ChatAttachmentCard
              fileName="Notice of hearing.pdf"
              fileSize="284 KB"
              fileType="PDF"
            />
          </ScrollView>

          {/* Sticky Bottom Message Input */}
          <ChatMessageInputBar
            value={inputText}
            onChangeText={setInputText}
            onSend={handleSendMessage}
          />
        </View>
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
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 8,
  },
  scrollStream: {
    paddingTop: 4,
    paddingBottom: 12,
  },
  dateTagWrapper: {
    alignItems: 'center',
    marginVertical: 12,
  },
  dateTag: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
});
