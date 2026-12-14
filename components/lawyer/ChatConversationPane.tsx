import React, { useRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MessageSquare } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerChatThread } from '@/src/data/lawyerMessagesData';
import { ChatRecipientBanner } from './ChatRecipientBanner';
import { ChatMessageBubble } from './ChatMessageBubble';
import { ChatAttachmentCard } from './ChatAttachmentCard';
import { ChatMessageInputBar } from './ChatMessageInputBar';

export interface ChatConversationPaneProps {
  thread: LawyerChatThread | null;
  inputText: string;
  onChangeInput: (text: string) => void;
  onSendMessage: () => void;
  showBackButton?: boolean;
  onBack?: () => void;
}

export function ChatConversationPane({
  thread,
  inputText,
  onChangeInput,
  onSendMessage,
  showBackButton = false,
  onBack,
}: ChatConversationPaneProps) {
  const { colors } = useAppTheme();
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  if (!thread) {
    return (
      <View
        style={[
          styles.emptyState,
          {
            backgroundColor: colors.surface,
            borderColor: colors.borderSubtle,
          },
        ]}>
        <View
          style={[
            styles.emptyIconWrap,
            { backgroundColor: colors.accentSoft },
          ]}>
          <MessageSquare size={26} color={colors.accent} strokeWidth={1.8} />
        </View>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          Select a conversation
        </Text>
        <Text style={[styles.emptyDesc, { color: colors.textSecondary }]}>
          Choose a client thread on the left to read correspondence and share case documents.
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}>
      {/* Active Recipient Header */}
      <ChatRecipientBanner
        name={thread.clientName}
        initials={thread.clientInitials}
        caseNumber={thread.caseNumber}
        isOnline={thread.isOnline}
        showBackButton={showBackButton}
        onBack={onBack}
      />

      {/* Scrollable Message Thread */}
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() =>
          scrollRef.current?.scrollToEnd({ animated: true })
        }
        contentContainerStyle={styles.scrollStream}>
        {/* Date Tag */}
        <View style={styles.dateTagWrapper}>
          <Text style={[styles.dateTag, { color: colors.textMuted }]}>
            {thread.dateLabel}
          </Text>
        </View>

        {/* Message Bubbles */}
        {thread.messages.map((item, index) => (
          <ChatMessageBubble key={`${thread.id}-msg-${index}`} {...item} />
        ))}

        {/* Optional Attachment Card */}
        {thread.attachment && (
          <ChatAttachmentCard
            fileName={thread.attachment.fileName}
            fileSize={thread.attachment.fileSize}
            fileType={thread.attachment.fileType}
          />
        )}
      </ScrollView>

      {/* Sticky Message Composer */}
      <ChatMessageInputBar
        value={inputText}
        onChangeText={onChangeInput}
        onSend={onSendMessage}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  emptyState: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyIconWrap: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 6,
  },
  emptyDesc: {
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 320,
  },
});
