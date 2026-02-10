import { AppRoutes } from '@/src/routes/AppRoutes';
import { darkTheme, theme } from '@/src/styles';
import { ThemeProvider } from '@shopify/restyle';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useColorScheme } from 'react-native';
import { SystemBars } from 'react-native-edge-to-edge';
import { SafeAreaProvider } from 'react-native-safe-area-context';

if (__DEV__) {
  import('../ReactotronConfig');
}
const queryClient = new QueryClient();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={colorScheme === 'dark' ? darkTheme : theme}>
          <SystemBars style="auto" />
          <AppRoutes />
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
