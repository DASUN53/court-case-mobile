import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { MessageSquare } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerChatThread } from '@/src/data/lawyerMessagesData';
import { ChatRecipientBanner } from './ChatRecipientBanner';
import { ChatBubbleMedia, ChatMessageBubble } from './ChatMessageBubble';
import { ChatAttachmentCard } from './ChatAttachmentCard';
import { ChatAttachmentMenu } from './ChatAttachmentMenu';
import {
  ChatContactPickerModal,
  SharedContactPayload,
} from './ChatContactPickerModal';
import { ChatClientInfoModal } from './ChatClientInfoModal';
import {
  ChatMessageInputBar,
  VoiceNoteResult,
} from './ChatMessageInputBar';

export interface ChatConversationPaneProps {
  thread: LawyerChatThread | null;
  inputText: string;
  onChangeInput: (text: string) => void;
  onSendMessage: () => void;
  onSendMedia?: (media: ChatBubbleMedia, caption?: string) => void;
  showBackButton?: boolean;
  onBack?: () => void;
}

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return 'File';
  if (bytes < 1024) return `${bytes} B`;
  const kb = Math.round(bytes / 1024);
  if (kb < 1024) return `${kb} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ChatConversationPane({
  thread,
  inputText,
  onChangeInput,
  onSendMessage,
  onSendMedia,
  showBackButton = false,
  onBack,
}: ChatConversationPaneProps) {
  const { colors } = useAppTheme();
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [attachMenuVisible, setAttachMenuVisible] = useState(false);
  const [contactModalVisible, setContactModalVisible] = useState(false);
  const [clientInfoVisible, setClientInfoVisible] = useState(false);

  const handlePickDocumentFromPC = async () => {
    setAttachMenuVisible(false);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const ext = asset.name.split('.').pop()?.toUpperCase() || 'DOC';
        onSendMedia?.(
          {
            kind: 'document',
            uri: asset.uri,
            fileName: asset.name,
            fileSize: formatFileSize(asset.size),
            fileType: ext,
          },
          ''
        );
      }
    } catch {
      // User canceled or unsupported
    }
  };

  const handlePickImageFromPC = async () => {
    setAttachMenuVisible(false);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.85,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        onSendMedia?.(
          {
            kind: 'image',
            uri: asset.uri,
            fileName: asset.fileName || 'Photo.jpg',
          },
          ''
        );
      }
    } catch {
      // User canceled or permission declined
    }
  };

  const handleOpenContacts = () => {
    setAttachMenuVisible(false);
    setContactModalVisible(true);
  };

  const handleSelectContact = (contact: SharedContactPayload) => {
    onSendMedia?.(
      {
        kind: 'contact',
        contactName: contact.name,
        contactPhone: contact.phone,
        contactRole: contact.role,
      },
      ''
    );
  };

  const handleImportVcfFile = (fileName: string, fileSize: string, uri: string) => {
    onSendMedia?.(
      {
        kind: 'document',
        uri,
        fileName,
        fileSize,
        fileType: 'VCARD',
      },
      ''
    );
  };

  const handleSendVoiceNote = (note: VoiceNoteResult) => {
    setAttachMenuVisible(false);
    onSendMedia?.(
      {
        kind: 'voice',
        uri: note.uri,
        durationSec: note.durationSec,
      },
      ''
    );
  };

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
        onPressProfile={() => setClientInfoVisible(true)}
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

        {/* Optional Initial Attachment Card */}
        {thread.attachment && (
          <ChatAttachmentCard
            fileName={thread.attachment.fileName}
            fileSize={thread.attachment.fileSize}
            fileType={thread.attachment.fileType}
          />
        )}
      </ScrollView>

      {/* WhatsApp-style Attachment Picker Menu (+ button) */}
      <ChatAttachmentMenu
        visible={attachMenuVisible}
        onClose={() => setAttachMenuVisible(false)}
        onPickDocument={handlePickDocumentFromPC}
        onPickImage={handlePickImageFromPC}
        onPickContact={handleOpenContacts}
      />

      {/* Sticky Message Composer with + & Voice Note */}
      <ChatMessageInputBar
        value={inputText}
        onChangeText={onChangeInput}
        onSend={onSendMessage}
        attachOpen={attachMenuVisible}
        onAttach={() => setAttachMenuVisible((prev) => !prev)}
        onSendVoiceNote={handleSendVoiceNote}
      />

      {/* Contact Picker Modal */}
      <ChatContactPickerModal
        visible={contactModalVisible}
        onClose={() => setContactModalVisible(false)}
        onSelectContact={handleSelectContact}
        onImportVcfFile={handleImportVcfFile}
      />

      {/* Client Info Profile Modal */}
      <ChatClientInfoModal
        visible={clientInfoVisible}
        onClose={() => setClientInfoVisible(false)}
        thread={thread}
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
