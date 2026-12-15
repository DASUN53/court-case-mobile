import React, { useEffect, useMemo, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';

import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import {
  ChatBubbleMedia,
  ChatMessageBubbleProps,
} from '@/components/lawyer/ChatMessageBubble';
import { ChatThreadSidebar } from '@/components/lawyer/ChatThreadSidebar';
import { ChatConversationPane } from '@/components/lawyer/ChatConversationPane';
import {
  INITIAL_LAWYER_CHATS,
  LawyerChatThread,
} from '@/src/data/lawyerMessagesData';

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
}

export default function LawyerMessagesScreen() {
  const { client, caseNo } = useLocalSearchParams<{
    client?: string;
    caseNo?: string;
  }>();
  const { colors, isDark } = useAppTheme();
  const { width } = useWindowDimensions();
  const isWide = width >= 768;

  const [threads, setThreads] = useState<LawyerChatThread[]>(INITIAL_LAWYER_CHATS);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(
    isWide ? INITIAL_LAWYER_CHATS[0].id : null
  );
  const [inputText, setInputText] = useState('');

  // Keep a default active thread selected when switching to wide/web view
  useEffect(() => {
    if (isWide && !selectedThreadId && threads.length > 0) {
      setSelectedThreadId(threads[0].id);
    }
  }, [isWide, selectedThreadId, threads]);

  // Open a specific thread when navigated via route params (e.g. from Calendar)
  useEffect(() => {
    if (!client && !caseNo) return;

    setThreads((prev) => {
      const existing = prev.find(
        (t) =>
          (client && t.clientName.toLowerCase() === client.toLowerCase()) ||
          (caseNo && t.caseNumber.toLowerCase().includes(caseNo.toLowerCase()))
      );

      if (existing) {
        setSelectedThreadId(existing.id);
        return prev.map((t) =>
          t.id === existing.id ? { ...t, unreadCount: 0 } : t
        );
      }

      const newClientName = client || 'New Client';
      const emailSlug = newClientName.toLowerCase().replace(/[^a-z0-9]+/g, '.');
      const newThread: LawyerChatThread = {
        id: `chat-${Date.now()}`,
        caseId: '2026-145',
        clientName: newClientName,
        clientInitials: getInitials(newClientName),
        clientEmail: `${emailSlug}@client.lk`,
        clientPhone: '+94 77 000 0000',
        caseNumber: caseNo || 'Case #2026/NEW',
        caseTitle: 'Client Correspondence',
        lastMessage: 'Start a secure conversation...',
        lastTimestamp: 'Now',
        unreadCount: 0,
        dateLabel: 'TODAY',
        isOnline: true,
        messages: [],
      };
      setSelectedThreadId(newThread.id);
      return [newThread, ...prev];
    });
  }, [client, caseNo]);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === selectedThreadId) ?? null,
    [threads, selectedThreadId]
  );

  const handleSelectThread = (threadId: string) => {
    setSelectedThreadId(threadId);
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, unreadCount: 0 } : t))
    );
  };

  const handleSendMessage = () => {
    if (!inputText.trim() || !activeThread) return;

    const text = inputText.trim();
    const newMessage: ChatMessageBubbleProps = {
      message: text,
      timestamp: 'Just now',
      status: 'Delivered',
      isSender: true,
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: [...t.messages, newMessage],
              lastMessage: text,
              lastTimestamp: 'Just now',
              unreadCount: 0,
            }
          : t
      )
    );
    setInputText('');
  };

  const handleSendMedia = (media: ChatBubbleMedia, caption?: string) => {
    if (!activeThread) return;

    const previewLabel =
      media.kind === 'image'
        ? 'Photo attached'
        : media.kind === 'document'
          ? `Document: ${media.fileName || 'File'}`
          : media.kind === 'contact'
            ? `Contact: ${media.contactName}`
            : `Voice message (${Math.floor((media.durationSec || 0) / 60)}:${String((media.durationSec || 0) % 60).padStart(2, '0')})`;

    const newMessage: ChatMessageBubbleProps = {
      message: caption || '',
      timestamp: 'Just now',
      status: 'Delivered',
      isSender: true,
      media,
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: [...t.messages, newMessage],
              lastMessage: previewLabel,
              lastTimestamp: 'Just now',
              unreadCount: 0,
            }
          : t
      )
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <View style={styles.content}>
        {/* Top Header */}
        <LawyerDashboardHeader lawyerName="John Perera" initials="JP" />

        {isWide ? (
          /* Desktop / Web WhatsApp-Style Split-Pane Layout */
          <View style={styles.splitRow}>
            <View
              style={[
                styles.sidebarPane,
                { borderRightColor: colors.borderSubtle },
              ]}>
              <ChatThreadSidebar
                threads={threads}
                selectedThreadId={selectedThreadId}
                onSelectThread={handleSelectThread}
              />
            </View>

            <View style={styles.chatPane}>
              <ChatConversationPane
                thread={activeThread}
                inputText={inputText}
                onChangeInput={setInputText}
                onSendMessage={handleSendMessage}
                onSendMedia={handleSendMedia}
              />
            </View>
          </View>
        ) : activeThread ? (
          /* Mobile Selected Conversation View */
          <View style={styles.mobileFill}>
            <ChatConversationPane
              thread={activeThread}
              inputText={inputText}
              onChangeInput={setInputText}
              onSendMessage={handleSendMessage}
              onSendMedia={handleSendMedia}
              showBackButton
              onBack={() => setSelectedThreadId(null)}
            />
          </View>
        ) : (
          /* Mobile WhatsApp Chat List View */
          <View style={styles.mobileFill}>
            <ChatThreadSidebar
              threads={threads}
              selectedThreadId={selectedThreadId}
              onSelectThread={handleSelectThread}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 8,
  },
  splitRow: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 4,
  },
  sidebarPane: {
    width: 330,
    borderRightWidth: 1,
    paddingRight: 16,
  },
  chatPane: {
    flex: 1,
    paddingLeft: 18,
  },
  mobileFill: {
    flex: 1,
  },
});
