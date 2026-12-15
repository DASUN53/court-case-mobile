import React, { useEffect, useRef, useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowUp, Mic, Plus, Trash2 } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';

export interface VoiceNoteResult {
  uri?: string;
  durationSec: number;
}

export interface ChatMessageInputBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onAttach?: () => void;
  attachOpen?: boolean;
  onSendVoiceNote?: (note: VoiceNoteResult) => void;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function ChatMessageInputBar({
  value,
  onChangeText,
  onSend,
  onAttach,
  attachOpen = false,
  onSendVoiceNote,
}: ChatMessageInputBarProps) {
  const { colors, isDark } = useAppTheme();
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const stopStreams = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  const handleStartRecording = async () => {
    setIsRecording(true);
    setElapsedSec(0);
    elapsedRef.current = 0;

    timerRef.current = setInterval(() => {
      elapsedRef.current += 1;
      setElapsedSec(elapsedRef.current);
    }, 1000);

    if (
      Platform.OS === 'web' &&
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices?.getUserMedia &&
      typeof MediaRecorder !== 'undefined'
    ) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        audioChunksRef.current = [];
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) {
            audioChunksRef.current.push(ev.data);
          }
        };
        recorder.start();
        mediaRecorderRef.current = recorder;
      } catch {
        // Microphone unavailable or permission declined — timer still runs gracefully
        mediaRecorderRef.current = null;
      }
    }
  };

  const handleCancelRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== 'inactive'
    ) {
      mediaRecorderRef.current.onstop = null;
      mediaRecorderRef.current.stop();
    }
    mediaRecorderRef.current = null;
    audioChunksRef.current = [];
    stopStreams();
    setIsRecording(false);
    setElapsedSec(0);
  };

  const handleFinishAndSendVoice = () => {
    const finalDuration = Math.max(1, elapsedRef.current);
    const recorder = mediaRecorderRef.current;

    if (recorder && recorder.state !== 'inactive') {
      recorder.onstop = () => {
        let uri: string | undefined;
        if (audioChunksRef.current.length > 0 && typeof URL !== 'undefined') {
          const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          uri = URL.createObjectURL(blob);
        }
        audioChunksRef.current = [];
        stopStreams();
        setIsRecording(false);
        setElapsedSec(0);
        onSendVoiceNote?.({ uri, durationSec: finalDuration });
      };
      recorder.stop();
      mediaRecorderRef.current = null;
      return;
    }

    stopStreams();
    setIsRecording(false);
    setElapsedSec(0);
    onSendVoiceNote?.({ durationSec: finalDuration });
  };

  if (isRecording) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: isDark ? colors.surface : '#FFFFFF',
            borderColor: colors.error,
          },
        ]}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleCancelRecording}
          accessibilityLabel="Discard voice message"
          style={styles.cancelBtn}>
          <Trash2 size={18} color={colors.error} strokeWidth={2} />
        </TouchableOpacity>

        <View style={styles.recordingCenter}>
          <View style={[styles.recordDot, { backgroundColor: colors.error }]} />
          <Text style={[styles.recordingText, { color: colors.text }]}>
            Recording voice message · {formatTimer(elapsedSec)}
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleFinishAndSendVoice}
          accessibilityLabel="Send voice message"
          style={[styles.sendBtn, { backgroundColor: '#C59B4D' }]}>
          <ArrowUp size={18} color="#14120E" strokeWidth={2.4} />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? colors.surface : '#FFFFFF',
          borderColor: colors.border,
          shadowColor: '#000',
          shadowOpacity: isDark ? 0 : 0.04,
          shadowRadius: 8,
          elevation: isDark ? 0 : 3,
        },
      ]}>
      {/* Plus Attachment Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onAttach}
        style={[
          styles.attachBtn,
          attachOpen && {
            backgroundColor: colors.accentSoft,
            borderRadius: 6,
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel="Attach document, image, or contact">
        <Plus
          size={20}
          color={attachOpen ? colors.accent : colors.textSecondary}
          strokeWidth={2}
        />
      </TouchableOpacity>

      {/* Message Text Input */}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSend}
        returnKeyType="send"
        placeholder="Write a message.."
        placeholderTextColor={colors.textMuted}
        style={[
          styles.input,
          { color: colors.text },
          Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : null,
        ]}
        multiline={false}
      />

      {/* Voice Message Microphone Button */}
      {onSendVoiceNote && (
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleStartRecording}
          style={[
            styles.micBtn,
            { backgroundColor: isDark ? '#25221B' : '#F4F1EA' },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Record voice message">
          <Mic size={18} color={colors.accent} strokeWidth={2} />
        </TouchableOpacity>
      )}

      {/* Gold Send Button */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onSend}
        style={[
          styles.sendBtn,
          {
            backgroundColor: '#C59B4D',
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel="Send message">
        <ArrowUp size={18} color="#14120E" strokeWidth={2.4} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 52,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    gap: 8,
    marginTop: 10,
    marginBottom: 8,
  },
  attachBtn: {
    padding: 5,
  },
  input: {
    flex: 1,
    fontSize: 14,
    height: '100%',
  },
  micBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtn: {
    padding: 6,
  },
  recordingCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  recordDot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
  },
  recordingText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
