import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/src/context/ThemeContext';
import { JudiciaHeader } from '@/components/lawyer/JudiciaHeader';

export default function MoreScreen() {
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <JudiciaHeader />
      <View style={styles.body}>
        <Text style={[styles.title, { color: colors.text }]}>Settings & Tools</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20 },
  body: { marginTop: 20 },
  title: { fontSize: 24, fontWeight: '700', fontFamily: 'serif' },
});
