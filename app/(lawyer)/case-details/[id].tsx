import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaNavHeader } from '@/components/lawyer/JudiciaNavHeader';

export default function CaseDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <JudiciaNavHeader />
        <View style={styles.headerSection}>
          <Text style={[styles.tag, { color: colors.accent }]}>CASE FILE</Text>
          <Text style={[styles.title, { color: colors.text }]}>Case #{id || '---'}</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Hearing history, documents, and client info
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  headerSection: {
    marginTop: 20,
  },
  tag: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    fontFamily: 'serif',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
});

