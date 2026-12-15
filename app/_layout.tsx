import React from 'react';
import { Stack } from 'expo-router';
import { Colors } from '../src/constants/theme';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.primary },
          headerTintColor: Colors.text.inverted,
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Cuaca Kampus' }} />
        <Stack.Screen name="earthquake" options={{ title: 'Gempa Bumi' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
