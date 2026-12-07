import { router } from 'expo-router';
import { ChevronDown } from 'lucide-react-native';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { StepHeader } from '@/components/StepHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useVendorSignup } from '@/context/VendorSignupContext';

const COUNTRY_CODES = ['+91', '+880', '+977'] as const;

export default function VerifyPhoneScreen() {
  const { draft, setPhone } = useVendorSignup();
  const [countryCode, setCountryCode] = useState(draft.countryCode || '+91');
  const [phoneInput, setPhoneInput] = useState(draft.phoneNumber);
  const [showCodeMenu, setShowCodeMenu] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const digitsOnly = phoneInput.replace(/\D/g, '');

  const handleChangePhone = (value: string) => {
    const cleaned = value.replace(/[^\d\s]/g, '');
    setPhoneInput(cleaned);
    if (error) setError(null);
  };

  const handleContinue = () => {
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setPhone(countryCode, digitsOnly);
    router.push('/permissions');
  };

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <StepHeader step={2} totalSteps={5} />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="px-6 pt-4">
            <Text
              style={{ fontFamily: DISPLAY_FONT }}
              className="text-[30px] font-bold leading-9 text-ink"
            >
              Verify your phone
            </Text>
            <Text className="mt-2.5 text-base leading-6 text-muted">
              Enter your mobile number to continue your vendor registration.
            </Text>

            <View className="mt-7 flex-row items-center gap-2.5">
              <Pressable
                onPress={() => setShowCodeMenu((prev) => !prev)}
                accessibilityRole="button"
                accessibilityLabel="Select country code"
                className="h-14 flex-row items-center gap-1.5 rounded-xl border border-borderWarm bg-white px-3.5 active:bg-sand"
              >
                <Text className="text-base font-semibold text-ink">
                  {countryCode}
                </Text>
                <ChevronDown size={16} color={COLORS.muted} />
              </Pressable>

              <TextInput
                value={phoneInput}
                onChangeText={handleChangePhone}
                placeholder="98300 12345"
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
                maxLength={14}
                returnKeyType="done"
                onSubmitEditing={handleContinue}
                className="h-14 flex-1 rounded-xl border border-borderWarm bg-white px-4 text-base font-medium text-ink"
              />
            </View>

            {showCodeMenu ? (
              <View className="mt-2 self-start rounded-xl border border-borderWarm bg-white p-1.5 shadow-sm">
                {COUNTRY_CODES.map((code) => (
                  <Pressable
                    key={code}
                    onPress={() => {
                      setCountryCode(code);
                      setShowCodeMenu(false);
                    }}
                    className="rounded-lg px-4 py-2 active:bg-sand"
                  >
                    <Text
                      className={`text-sm font-medium ${
                        code === countryCode ? 'text-terracotta font-semibold' : 'text-ink'
                      }`}
                    >
                      {code}
                    </Text>
                  </Pressable>
                ))}
              </View>
            ) : null}

            {error ? (
              <Text className="mt-2.5 text-sm font-medium text-[#B42318]">
                {error}
              </Text>
            ) : (
              <Text className="mt-3 text-xs text-muted">
                Your mobile number will be saved to your shop profile for customer order updates.
              </Text>
            )}
          </View>

          <View className="px-6 pb-6 pt-6">
            <PrimaryButton
              label="Continue"
              onPress={handleContinue}
              disabled={digitsOnly.length < 10}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
