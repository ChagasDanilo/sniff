import { theme } from '@/src/styles';
import { Stack } from 'expo-router';

export function AppRoutes() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.backgroundOriginal },
        headerTintColor: theme.colors.text,
        contentStyle: { backgroundColor: theme.colors.backgroundOriginal },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="details/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
