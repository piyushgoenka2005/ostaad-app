import { router } from 'expo-router';
import { Check, RefreshCw } from 'lucide-react-native';
import { useState } from 'react';
import {
  ActivityIndicator,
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
import { ShopMapPreview } from '@/components/ShopMapPreview';
import { StepHeader } from '@/components/StepHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useVendorSignup } from '@/context/VendorSignupContext';
import { fetchGeotaggedLocation, formatCoords } from '@/services/location';

export default function ShopLocationScreen() {
  const { draft, setSelfieAndLocation, finalizeSignup } = useVendorSignup();

  const [pincode, setPincode] = useState(draft.pincode);
  const [area, setArea] = useState(draft.area);
  const [shopName, setShopName] = useState(draft.shopName);
  const [refreshingGps, setRefreshingGps] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const latitude = draft.selfie?.latitude ?? null;
  const longitude = draft.selfie?.longitude ?? null;
  const hasGps = latitude !== null && longitude !== null;

  const handleRefreshGps = async () => {
    setRefreshingGps(true);
    setError(null);
    try {
      const result = await fetchGeotaggedLocation();
      setSelfieAndLocation(
        {
          uri: draft.selfie?.uri ?? '',
          latitude: result.latitude,
          longitude: result.longitude,
          accuracy: result.accuracy,
          capturedAt: draft.selfie?.capturedAt ?? new Date().toISOString(),
        },
        { pincode: result.pincode, area: result.area }
      );
      if (result.pincode) setPincode(result.pincode);
      if (result.area) setArea(result.area);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to refresh GPS location.'
      );
    } finally {
      setRefreshingGps(false);
    }
  };

  const handleSaveLocation = async () => {
    const cleanPin = pincode.replace(/\D/g, '');
    if (cleanPin.length !== 6) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }

    const cleanArea = area.trim();
    if (cleanArea.length < 2) {
      setError('Please enter your shop area or locality.');
      return;
    }

    const cleanShopName = shopName.trim();
    if (cleanShopName.length < 2) {
      setError('Please enter your shop name.');
      return;
    }

    setError(null);
    setSaving(true);
    try {
      await finalizeSignup({
        pincode: cleanPin,
        area: cleanArea,
        shopName: cleanShopName,
      });
      router.replace('/signup-complete');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <StepHeader step={5} totalSteps={5} />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="px-6 pt-3">
            <Text
              style={{ fontFamily: DISPLAY_FONT }}
              className="text-[28px] font-bold leading-8 text-ink"
            >
              Confirm your shop location
            </Text>

            <View className="mt-4">
              <ShopMapPreview
                latitude={latitude}
                longitude={longitude}
                areaLabel={area.trim() || undefined}
              />
            </View>

            {/* GPS status badge */}
            <View
              className="mt-3.5 flex-row items-center justify-between rounded-2xl px-3.5 py-2.5"
              style={{ backgroundColor: hasGps ? COLORS.sageBg : COLORS.sand }}
            >
              <View className="flex-1 flex-row items-center gap-2.5">
                <View
                  className="h-6 w-6 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: hasGps ? COLORS.sageText : COLORS.terracotta,
                  }}
                >
                  <Check size={13} color="#FFFFFF" strokeWidth={3} />
                </View>
                <View className="flex-1">
                  <Text
                    className="text-xs font-semibold"
                    style={{ color: hasGps ? COLORS.sageText : COLORS.ink }}
                  >
                    {hasGps ? 'GPS captured' : 'GPS not captured yet'}
                  </Text>
                  <Text className="text-xs text-muted">
                    {formatCoords(latitude, longitude)}
                  </Text>
                </View>
              </View>

              <Pressable
                onPress={handleRefreshGps}
                disabled={refreshingGps}
                hitSlop={8}
                className="flex-row items-center gap-1 rounded-lg bg-white/80 px-2.5 py-1.5 active:opacity-70"
              >
                {refreshingGps ? (
                  <ActivityIndicator size="small" color={COLORS.navy} />
                ) : (
                  <RefreshCw size={13} color={COLORS.navy} />
                )}
                <Text className="text-xs font-semibold text-navy">
                  {hasGps ? 'Refresh' : 'Fetch GPS'}
                </Text>
              </Pressable>
            </View>

            {/* Auto-fetched from GPS & editable by vendor */}
            <View className="mt-5 gap-3.5">
              <View className="flex-row items-center gap-3">
                <Text className="w-24 text-sm font-medium text-muted">
                  PIN code
                </Text>
                <TextInput
                  value={pincode}
                  onChangeText={(v) => {
                    setPincode(v.replace(/\D/g, ''));
                    if (error) setError(null);
                  }}
                  placeholder="700091"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="number-pad"
                  maxLength={6}
                  className="h-12 flex-1 rounded-xl border border-borderWarm bg-white px-3.5 text-sm font-medium text-ink"
                />
              </View>

              <View className="flex-row items-center gap-3">
                <Text className="w-24 text-sm font-medium text-muted">
                  Area
                </Text>
                <TextInput
                  value={area}
                  onChangeText={(v) => {
                    setArea(v);
                    if (error) setError(null);
                  }}
                  placeholder="Salt Lake Sector V"
                  placeholderTextColor="#9CA3AF"
                  className="h-12 flex-1 rounded-xl border border-borderWarm bg-white px-3.5 text-sm font-medium text-ink"
                />
              </View>

              <View className="flex-row items-center gap-3">
                <Text className="w-24 text-sm font-medium text-muted">
                  Shop name
                </Text>
                <TextInput
                  value={shopName}
                  onChangeText={(v) => {
                    setShopName(v);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your shop name"
                  placeholderTextColor="#9CA3AF"
                  returnKeyType="done"
                  onSubmitEditing={handleSaveLocation}
                  className="h-12 flex-1 rounded-xl border border-borderWarm bg-white px-3.5 text-sm font-medium text-ink"
                />
              </View>
            </View>

            {error ? (
              <Text className="mt-3 text-sm font-medium text-[#B42318]">
                {error}
              </Text>
            ) : null}
          </View>

          <View className="px-6 pb-6 pt-6">
            <PrimaryButton
              label="Save Location"
              onPress={handleSaveLocation}
              loading={saving}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
