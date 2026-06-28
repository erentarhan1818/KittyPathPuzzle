import Stack from 'expo-router/stack';
import * as NativeSplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { GameProvider } from '@/src/storage/game-store';

export const unstable_settings = {
  anchor: 'index',
};

NativeSplashScreen.setOptions({ duration: 450, fade: true });

export default function RootLayout() {
  return (
    <GameProvider>
      <Stack screenOptions={{ headerShown: false, animation: 'fade', contentStyle: { backgroundColor: '#FFF8E8' } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="home" />
        <Stack.Screen name="levels" />
        <Stack.Screen name="game/[level]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="settings" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="privacy" options={{ animation: 'slide_from_right' }} />
      </Stack>
      <StatusBar style="dark" />
    </GameProvider>
  );
}
