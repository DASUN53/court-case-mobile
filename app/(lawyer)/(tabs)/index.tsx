import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaHeader } from '@/components/lawyer/JudiciaHeader';

export default function LawyerDashboardScreen() {
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <JudiciaHeader />
        <View style={styles.welcomeBanner}>
          <Text style={[styles.greeting, { color: colors.textSecondary }]}>
            Welcome back, Counsel
          </Text>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Lawyer Dashboard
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
  welcomeBanner: {
    marginTop: 20,
  },
  greeting: {
    fontSize: 14,
    marginBottom: 4,
  },
  headerTitle: {
    fontFamily: 'serif',
    fontSize: 26,
    fontWeight: '700',
  },
});
