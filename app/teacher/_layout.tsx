import React from 'react';
import { Stack } from 'expo-router';
import { useTheme } from '../../src/store/useThemeStore';

export default function TeacherLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
        animation: 'fade',
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="signup/profile" />
      <Stack.Screen name="signup/account" />
      <Stack.Screen name="signup/success" />
      <Stack.Screen name="screens/upload-notes" />
      <Stack.Screen name="screens/upload-video" />
      <Stack.Screen name="screens/create-exam" />
      <Stack.Screen name="screens/create-homework" />
    </Stack>
  );
}
