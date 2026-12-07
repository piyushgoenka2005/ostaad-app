import '@/global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/colors';
import { AccountProvider } from '@/context/AccountContext';
import { CatalogueProvider } from '@/context/CatalogueContext';
import { VendorSignupProvider } from '@/context/VendorSignupContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <VendorSignupProvider>
        <CatalogueProvider>
          <AccountProvider>
            <StatusBar style="dark" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: COLORS.cream },
                animation: 'slide_from_right',
              }}
            />
          </AccountProvider>
        </CatalogueProvider>
      </VendorSignupProvider>
    </SafeAreaProvider>
  );
}
