import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Search, X } from 'lucide-react-native';
import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerChatThread } from '@/src/data/lawyerMessagesData';
import { ChatThreadListItem } from './ChatThreadListItem';

export interface ChatThreadSidebarProps {
  threads: LawyerChatThread[];
  selectedThreadId: string | null;
  onSelectThread: (threadId: string) => void;
}

export function ChatThreadSidebar({
  threads,
  selectedThreadId,
  onSelectThread,
}: ChatThreadSidebarProps) {
  const { colors, isDark } = useAppTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'unread'>('all');

  const totalUnread = useMemo(
    () => threads.reduce((sum, t) => sum + (t.unreadCount > 0 ? 1 : 0), 0),
    [threads]
  );

  const filteredThreads = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return threads.filter((thread) => {
      if (filterMode === 'unread' && thread.unreadCount === 0) {
        return false;
      }
      if (!query) return true;
      return (
        thread.clientName.toLowerCase().includes(query) ||
        thread.caseNumber.toLowerCase().includes(query) ||
        thread.caseTitle.toLowerCase().includes(query) ||
        thread.lastMessage.toLowerCase().includes(query)
      );
    });
  }, [threads, searchQuery, filterMode]);

  return (
    <View style={styles.container}>
      {/* Title Row */}
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.eyebrow, { color: colors.accent }]}>
            CLIENT CORRESPONDENCE
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>Chats</Text>
        </View>

        {/* Filter Pills: All / Unread */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setFilterMode('all')}
            style={[
              styles.filterPill,
              {
                backgroundColor:
                  filterMode === 'all' ? colors.buttonPrimary : colors.surface,
                borderColor:
                  filterMode === 'all' ? colors.buttonPrimary : colors.border,
              },
            ]}>
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    filterMode === 'all'
                      ? colors.buttonPrimaryText
                      : colors.textSecondary,
                },
              ]}>
              All ({threads.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setFilterMode('unread')}
            style={[
              styles.filterPill,
              {
                backgroundColor:
                  filterMode === 'unread' ? colors.buttonPrimary : colors.surface,
                borderColor:
                  filterMode === 'unread' ? colors.buttonPrimary : colors.border,
              },
            ]}>
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    filterMode === 'unread'
                      ? colors.buttonPrimaryText
                      : colors.textSecondary,
                },
              ]}>
              Unread ({totalUnread})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Input */}
      <View
        style={[
          styles.searchBox,
          {
            backgroundColor: isDark ? colors.surface : '#FFFFFF',
            borderColor: colors.border,
          },
        ]}>
        <Search size={16} color={colors.textMuted} strokeWidth={2} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search client or case #..."
          placeholderTextColor={colors.textMuted}
          style={[styles.searchInput, { color: colors.text }]}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setSearchQuery('')}>
            <X size={15} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Scrollable Threads List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}>
        {filteredThreads.length === 0 ? (
          <View
            style={[
              styles.emptyBox,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
              },
            ]}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No matching chats
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Try searching by client name or case number.
            </Text>
          </View>
        ) : (
          filteredThreads.map((thread) => (
            <ChatThreadListItem
              key={thread.id}
              thread={thread}
              isSelected={thread.id === selectedThreadId}
              onPress={() => onSelectThread(thread.id)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 12,
    gap: 8,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 26,
    fontWeight: '600',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 6,
  },
  filterPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    gap: 8,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    height: '100%',
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyBox: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    marginTop: 12,
  },
  emptyTitle: {
    fontFamily: 'serif',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 12.5,
    textAlign: 'center',
  },
});

