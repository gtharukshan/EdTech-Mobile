import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as SplashScreen from 'expo-splash-screen';
import { useTheme } from '../src/store/useThemeStore';
import { ThemePickerModal } from '../src/components/modals/ThemePickerModal';

SplashScreen.preventAutoHideAsync().catch(() => {});

const queryClient = new QueryClient();

function MainStack() {
  const { colors, mode } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="teacher" />
        <Stack.Screen name="screens/student-id" />
        <Stack.Screen name="screens/qr-attendance" />
        <Stack.Screen name="screens/exams" />
        <Stack.Screen name="screens/notes-vault" />
        <Stack.Screen name="screens/whiteboard" />
        <Stack.Screen name="screens/teacher-chat" />
        <Stack.Screen name="screens/book-store" />
        <Stack.Screen name="screens/payments" />
        <Stack.Screen name="screens/settings" />
        <Stack.Screen name="screens/notifications" />
      </Stack>
      <ThemePickerModal />
    </View>
  );
}

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 50));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
        await SplashScreen.hideAsync().catch(() => {});
      }
    }

    prepare();
  }, []);

  if (!appIsReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <MainStack />
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
