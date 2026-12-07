import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useVendorSignup } from '@/context/VendorSignupContext';

function formatDuration(totalSeconds: number | null): string {
  if (!totalSeconds || totalSeconds < 1) {
    return '0 min 1 s';
  }
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins} min ${secs} s`;
}

export default function SignupCompleteScreen() {
  const { draft, profile, resetOnboarding } = useVendorSignup();

  const shopName = profile?.shopName || draft.shopName || 'Your Shop';
  const pincode = profile?.pincode || draft.pincode || '—';
  const selfieUri = profile?.selfie?.uri || draft.selfie?.uri || '';
  const durationSeconds =
    profile?.signUpDurationSeconds ?? draft.signUpDurationSeconds ?? 1;

  const handleChooseProducts = () => {
    router.push('/catalogue');
  };

  const handleRestartFlow = async () => {
    await resetOnboarding();
    router.replace('/');
  };

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <View className="flex-1 justify-between px-6 pt-12 pb-6">
        <View className="flex-1 items-center justify-center">
          {/* Success check badge */}
          <View
            className="h-16 w-16 items-center justify-center rounded-full"
            style={{ backgroundColor: COLORS.sageBg }}
          >
            <Check size={30} color={COLORS.sageText} strokeWidth={2.5} />
          </View>

          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="mt-6 text-center text-[32px] font-bold leading-9 text-ink"
          >
            You&apos;re signed up!
          </Text>

          <Text className="mt-3 max-w-[280px] text-center text-base leading-6 text-muted">
            Your shop is now live on OSTAAD. You&apos;re all set to start selling.
          </Text>

          {/* Shop summary card */}
          <View className="mt-8 w-full flex-row items-center gap-3.5 rounded-2xl border border-borderWarm bg-white p-3.5">
            <View className="h-20 w-20 overflow-hidden rounded-xl bg-sand">
              <Image
                source={
                  selfieUri
                    ? { uri: selfieUri }
                    : require('@/assets/images/welcome-shop.jpg')
                }
                style={{ width: '100%', height: '100%' }}
                contentFit="cover"
              />
            </View>

            <View className="flex-1">
              <Text
                numberOfLines={1}
                className="text-base font-bold text-ink"
              >
                {shopName}
              </Text>
              <Text className="mt-0.5 text-sm text-muted">
                PIN {pincode}
              </Text>

              <View
                className="mt-2 self-start flex-row items-center gap-1.5 rounded-lg px-2.5 py-1"
                style={{ backgroundColor: COLORS.sageBg }}
              >
                <Check size={13} color={COLORS.sageText} strokeWidth={2.5} />
                <Text
                  className="text-xs font-semibold"
                  style={{ color: COLORS.sageText }}
                >
                  Signed up · Active
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View className="gap-3">
          <PrimaryButton
            label="Choose products you sell"
            onPress={handleChooseProducts}
          />

          <Text className="text-center text-xs text-muted">
            Sign-up time {formatDuration(durationSeconds)}
          </Text>

          <Pressable
            onPress={handleRestartFlow}
            className="py-1 active:opacity-60"
          >
            <Text className="text-center text-xs font-medium text-muted underline">
              Start another sign-up
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
