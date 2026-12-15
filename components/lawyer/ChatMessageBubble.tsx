import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowDown,
  FileText,
  Mic,
  Pause,
  Play,
  User as UserIcon,
} from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface ChatBubbleMedia {
  kind: 'image' | 'document' | 'contact' | 'voice';
  uri?: string;
  fileName?: string;
  fileSize?: string;
  fileType?: string;
  durationSec?: number;
  contactName?: string;
  contactPhone?: string;
  contactRole?: string;
}

export interface ChatMessageBubbleProps {
  message: string;
  timestamp: string;
  isSender?: boolean;
  status?: string;
  media?: ChatBubbleMedia;
}

const WAVE_BARS = [10, 18, 12, 22, 14, 24, 16, 12, 20, 14, 18, 10, 16, 22, 12];

function formatDuration(seconds: number = 0): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function ChatMessageBubble({
  message,
  timestamp,
  isSender = false,
  status,
  media,
}: ChatMessageBubbleProps) {
  const { colors, isDark } = useAppTheme();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleToggleVoicePlay = () => {
    if (Platform.OS === 'web' && media?.uri && typeof window !== 'undefined') {
      if (!audioRef.current) {
        const audio = new window.Audio(media.uri);
        audio.onended = () => setIsPlaying(false);
        audioRef.current = audio;
      }

      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleOpenDocument = () => {
    if (!media?.uri) return;
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.open(media.uri, '_blank');
    } else {
      Linking.openURL(media.uri).catch(() => {});
    }
  };

  const textColor = isSender ? '#F4F1EA' : colors.text;
  const subTextColor = isSender ? '#A1B2A9' : colors.textMuted;

  return (
    <View
      style={[
        styles.container,
        isSender ? styles.senderContainer : styles.receiverContainer,
      ]}>
      <View
        style={[
          styles.bubble,
          isSender
            ? styles.senderBubble
            : [
                styles.receiverBubble,
                {
                  backgroundColor: isDark ? colors.surface : '#FFFFFF',
                  borderColor: colors.border,
                  shadowColor: '#000',
                  shadowOpacity: isDark ? 0 : 0.03,
                  shadowRadius: 6,
                  elevation: isDark ? 0 : 2,
                },
              ],
        ]}>
        {/* 1. Image Attachment */}
        {media?.kind === 'image' && media.uri && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={handleOpenDocument}
            style={styles.imageWrap}>
            <Image
              source={{ uri: media.uri }}
              style={styles.imagePreview}
              resizeMode="cover"
            />
          </TouchableOpacity>
        )}

        {/* 2. Document Attachment */}
        {media?.kind === 'document' && (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleOpenDocument}
            style={[
              styles.docBox,
              {
                backgroundColor: isSender
                  ? 'rgba(255,255,255,0.08)'
                  : colors.accentSoft,
                borderColor: isSender
                  ? 'rgba(255,255,255,0.16)'
                  : colors.border,
              },
            ]}>
            <FileText
              size={20}
              color={isSender ? '#D4AD66' : colors.accent}
              strokeWidth={2}
            />
            <View style={styles.docMeta}>
              <Text
                numberOfLines={1}
                style={[styles.docName, { color: textColor }]}>
                {media.fileName || 'Document'}
              </Text>
              <Text style={[styles.docInfo, { color: subTextColor }]}>
                {media.fileType || 'FILE'}
                {media.fileSize ? ` · ${media.fileSize}` : ''}
              </Text>
            </View>
            <ArrowDown
              size={16}
              color={isSender ? '#D4AD66' : colors.textSecondary}
            />
          </TouchableOpacity>
        )}

        {/* 3. Shared Contact Card */}
        {media?.kind === 'contact' && (
          <View
            style={[
              styles.contactBox,
              {
                backgroundColor: isSender
                  ? 'rgba(255,255,255,0.08)'
                  : colors.accentSoft,
                borderColor: isSender
                  ? 'rgba(255,255,255,0.16)'
                  : colors.border,
              },
            ]}>
            <View
              style={[
                styles.contactAvatar,
                { backgroundColor: isSender ? '#D4AD66' : '#1E352B' },
              ]}>
              <UserIcon
                size={18}
                color={isSender ? '#14120E' : '#F4F1EA'}
                strokeWidth={2}
              />
            </View>
            <View style={styles.contactMeta}>
              <Text style={[styles.contactName, { color: textColor }]}>
                {media.contactName}
              </Text>
              <Text style={[styles.contactDetail, { color: subTextColor }]}>
                {media.contactPhone}
                {media.contactRole ? ` · ${media.contactRole}` : ''}
              </Text>
            </View>
          </View>
        )}

        {/* 4. Voice Note Player */}
        {media?.kind === 'voice' && (
          <View style={styles.voiceBox}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleToggleVoicePlay}
              style={[
                styles.playBtn,
                { backgroundColor: isSender ? '#D4AD66' : colors.accent },
              ]}>
              {isPlaying ? (
                <Pause size={15} color="#14120E" fill="#14120E" />
              ) : (
                <Play size={15} color="#14120E" fill="#14120E" />
              )}
            </TouchableOpacity>

            <View style={styles.waveRow}>
              {WAVE_BARS.map((height, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.waveBar,
                    {
                      height,
                      backgroundColor: isPlaying
                        ? '#D4AD66'
                        : isSender
                          ? 'rgba(244, 241, 234, 0.55)'
                          : colors.textMuted,
                    },
                  ]}
                />
              ))}
            </View>

            <View style={styles.voiceDurationWrap}>
              <Mic
                size={12}
                color={isSender ? '#D4AD66' : colors.accent}
                strokeWidth={2.2}
              />
              <Text style={[styles.voiceDuration, { color: subTextColor }]}>
                {formatDuration(media.durationSec)}
              </Text>
            </View>
          </View>
        )}

        {/* Text Caption / Message */}
        {Boolean(message) && (
          <Text style={[styles.messageText, { color: textColor }]}>
            {message}
          </Text>
        )}

        {/* Timestamp & Delivery Status */}
        <Text style={[styles.metaText, { color: subTextColor }]}>
          {timestamp}
          {status ? ` · ${status}` : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    flexDirection: 'row',
  },
  senderContainer: {
    justifyContent: 'flex-end',
  },
  receiverContainer: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '84%',
    minWidth: 160,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  receiverBubble: {
    borderWidth: 1,
  },
  senderBubble: {
    backgroundColor: '#1E352B',
  },
  imageWrap: {
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  imagePreview: {
    width: 220,
    height: 155,
    borderRadius: 8,
  },
  docBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 9,
    gap: 10,
    marginBottom: 8,
  },
  docMeta: {
    flex: 1,
  },
  docName: {
    fontSize: 13,
    fontWeight: '600',
  },
  docInfo: {
    fontSize: 11,
    marginTop: 2,
  },
  contactBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 9,
    gap: 10,
    marginBottom: 8,
  },
  contactAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactMeta: {
    flex: 1,
  },
  contactName: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  contactDetail: {
    fontSize: 11.5,
    marginTop: 2,
  },
  voiceBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
    marginBottom: 6,
  },
  playBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    height: 26,
  },
  waveBar: {
    width: 3,
    borderRadius: 1.5,
  },
  voiceDurationWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginLeft: 2,
  },
  voiceDuration: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  messageText: {
    fontSize: 13.5,
    lineHeight: 20,
    marginBottom: 5,
  },
  metaText: {
    fontSize: 10.5,
  },
});
