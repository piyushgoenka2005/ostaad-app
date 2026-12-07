import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GoogleIcon, OstaadLogo } from '@/components/OstaadLogo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { DISPLAY_FONT } from '@/constants/colors';
import { useVendorSignup } from '@/context/VendorSignupContext';

export default function WelcomeScreen() {
  const { startSessionTimer } = useVendorSignup();

  const handleContinueWithGoogle = () => {
    startSessionTimer();
    router.push('/verify-phone');
  };

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <View className="flex-1 justify-between px-6 pt-3 pb-6">
        <View>
          <View className="py-2">
            <OstaadLogo />
          </View>

          <View className="mt-4 overflow-hidden rounded-2xl border border-borderWarm bg-sand">
            <Image
              source={require('@/assets/images/welcome-shop.jpg')}
              style={{ width: '100%', height: 220 }}
              contentFit="cover"
              transition={200}
            />
          </View>

          <View className="mt-7">
            <Text
              style={{ fontFamily: DISPLAY_FONT }}
              className="text-[32px] font-bold leading-[38px] text-ink"
            >
              Sell building materials to more customers
            </Text>
            <Text className="mt-3 text-base leading-6 text-muted">
              Join verified suppliers across West Bengal.
            </Text>
          </View>
        </View>

        <View className="gap-4">
          <PrimaryButton
            label="Continue with Google"
            icon={<GoogleIcon size={20} />}
            onPress={handleContinueWithGoogle}
          />

          <Text className="px-4 text-center text-xs leading-5 text-muted">
            By continuing you agree to the{' '}
            <Text className="underline text-ink">Terms</Text> and{' '}
            <Text className="underline text-ink">Privacy Policy</Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
