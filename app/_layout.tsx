import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { loadState } from '@/store/useAppStore';
import '../global.css';

export default function RootLayout() {
  useEffect(() => {
    loadState();
  }, []);

  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="challenge/[pieceId]" options={{ title: 'Draw Challenge' }} />
        <Stack.Screen name="feedback/[pieceId]" options={{ title: 'Feedback' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
      </Stack>
    </>
  );
}
