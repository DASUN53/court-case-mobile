import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaHeader } from '@/components/lawyer/JudiciaHeader';

export default function LawyerCasesScreen() {
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <JudiciaHeader />
        <View style={styles.headerSection}>
          <Text style={[styles.title, { color: colors.text }]}>My Cases</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Active litigation & legal matters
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

