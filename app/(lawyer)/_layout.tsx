import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Redirect, Stack } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { useAppTheme } from '@/src/context/ThemeContext';
import { LawyerCasesProvider } from '@/src/context/LawyerCasesContext';

export default function LawyerLayout() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { colors } = useAppTheme();

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  // Strictly block unauthenticated users or non-lawyer roles from entering
  if (!isAuthenticated || user?.user_type !== 'LAWYER') {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <LawyerCasesProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="case-details/[id]"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="profile" options={{ headerShown: false }} />
        <Stack.Screen name="reports" options={{ headerShown: false }} />
        <Stack.Screen name="chambers" options={{ headerShown: false }} />
        <Stack.Screen name="notifications" options={{ headerShown: false }} />
      </Stack>
    </LawyerCasesProvider>
  );
}
