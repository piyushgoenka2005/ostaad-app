import { CameraView, useCameraPermissions } from 'expo-camera';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, Check, MapPin, RefreshCw } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/colors';
import { useVendorSignup } from '@/context/VendorSignupContext';
import {
  type CapturedLocationResult,
  fetchGeotaggedLocation,
  formatCoords,
} from '@/services/location';

export default function ShopSelfieScreen() {
  const { setSelfieAndLocation } = useVendorSignup();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<'front' | 'back'>('front');
  const [capturing, setCapturing] = useState(false);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [geoData, setGeoData] = useState<CapturedLocationResult | null>(null);
  const [geoLoading, setGeoLoading] = useState(true);
  const [geoError, setGeoError] = useState<string | null>(null);

  const cameraRef = useRef<CameraView>(null);

  const loadLocation = async () => {
    setGeoLoading(true);
    setGeoError(null);
    try {
      const result = await fetchGeotaggedLocation();
      setGeoData(result);
      return result;
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to fetch GPS location.';
      setGeoError(msg);
      return null;
    } finally {
      setGeoLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetchGeotaggedLocation()
      .then((result) => {
        if (!active) return;
        setGeoData(result);
        setGeoError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        const msg =
          err instanceof Error ? err.message : 'Unable to fetch GPS location.';
        setGeoError(msg);
      })
      .finally(() => {
        if (active) setGeoLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleCapture = async () => {
    if (!cameraRef.current || capturing) return;
    setCapturing(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        exif: true,
      });

      if (!photo?.uri) {
        Alert.alert('Capture failed', 'Could not capture photo. Please try again.');
        return;
      }

      setPhotoUri(photo.uri);

      if (!geoData) {
        await loadLocation();
      }
    } catch {
      Alert.alert('Camera error', 'Unable to take photo. Please try again.');
    } finally {
      setCapturing(false);
    }
  };

  const handleConfirmPhoto = () => {
    if (!photoUri) return;
    setSelfieAndLocation(
      {
        uri: photoUri,
        latitude: geoData?.latitude ?? null,
        longitude: geoData?.longitude ?? null,
        accuracy: geoData?.accuracy ?? null,
        capturedAt: new Date().toISOString(),
      },
      geoData
        ? {
            pincode: geoData.pincode,
            area: geoData.area,
          }
        : undefined
    );
    router.push('/shop-location');
  };

  const handleRetake = () => {
    setPhotoUri(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#0E1114]">
      <StatusBar style="light" />

      {/* Top header */}
      <View className="flex-row items-center justify-between px-5 py-3">
        <Pressable
          onPress={() => router.back()}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="h-9 w-9 items-center justify-center rounded-full bg-white/10"
        >
          <ArrowLeft size={20} color="#FFFFFF" />
        </Pressable>

        <Text className="text-sm font-semibold text-white">
          Shop photo · Step 4 of 5
        </Text>

        <View className="flex-row items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1">
          <MapPin
            size={12}
            color={geoData ? '#86EFAC' : '#FCD34D'}
          />
          <Text className="text-[11px] font-medium text-white">
            {geoLoading ? 'GPS...' : geoData ? 'GPS' : 'No GPS'}
          </Text>
        </View>
      </View>

      {/* Main camera / preview viewport */}
      <View className="flex-1 px-4 pb-3">
        <View className="relative flex-1 overflow-hidden rounded-3xl bg-[#1A1F24]">
          {photoUri ? (
            <Image
              source={{ uri: photoUri }}
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
            />
          ) : !permission ? (
            <View className="flex-1 items-center justify-center">
              <ActivityIndicator color="#FFFFFF" />
            </View>
          ) : !permission.granted ? (
            <View className="flex-1 items-center justify-center px-6">
              <Text className="text-center text-base font-medium text-white">
                Camera access is needed to take your geotagged shop selfie.
              </Text>
              <Pressable
                onPress={requestPermission}
                className="mt-5 rounded-xl bg-white px-5 py-3"
              >
                <Text className="text-sm font-semibold text-ink">
                  Enable Camera
                </Text>
              </Pressable>
            </View>
          ) : (
            <CameraView
              ref={cameraRef}
              style={{ flex: 1 }}
              facing={facing}
            />
          )}

          {/* Viewfinder corner guides */}
          {!photoUri && permission?.granted ? (
            <View className="pointer-events-none absolute inset-6 justify-between">
              <View className="flex-row justify-between">
                <View className="h-7 w-7 rounded-tl-xl border-l-[3px] border-t-[3px] border-white/85" />
                <View className="h-7 w-7 rounded-tr-xl border-r-[3px] border-t-[3px] border-white/85" />
              </View>
              <View className="flex-row justify-between">
                <View className="h-7 w-7 rounded-bl-xl border-b-[3px] border-l-[3px] border-white/85" />
                <View className="h-7 w-7 rounded-br-xl border-b-[3px] border-r-[3px] border-white/85" />
              </View>
            </View>
          ) : null}

          {/* Bottom hint or captured geotag pill */}
          <View className="pointer-events-none absolute bottom-5 left-0 right-0 items-center px-4">
            <View className="flex-row items-center gap-2 rounded-full bg-black/65 px-4 py-2">
              {photoUri ? (
                <>
                  <MapPin
                    size={14}
                    color={geoData ? '#86EFAC' : '#FCD34D'}
                  />
                  <Text className="text-xs font-medium text-white">
                    {geoData
                      ? formatCoords(geoData.latitude, geoData.longitude)
                      : geoError || 'Location unavailable — confirm on next step'}
                  </Text>
                </>
              ) : (
                <Text className="text-xs font-medium text-white">
                  Stand in front of your shop board
                </Text>
              )}
            </View>
          </View>
        </View>
      </View>

      {/* Bottom shutter / confirmation bar */}
      <View className="px-6 pb-6 pt-3">
        {photoUri ? (
          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={handleRetake}
              className="h-14 flex-1 items-center justify-center rounded-2xl border border-white/25 bg-white/10 active:opacity-80"
            >
              <Text className="text-base font-semibold text-white">Retake</Text>
            </Pressable>

            <Pressable
              onPress={handleConfirmPhoto}
              className="h-14 flex-1 flex-row items-center justify-center gap-2 rounded-2xl px-4 active:opacity-90"
              style={{ backgroundColor: COLORS.terracotta }}
            >
              <Check size={18} color="#FFFFFF" strokeWidth={2.5} />
              <Text className="text-base font-semibold text-white">
                Use Photo
              </Text>
            </Pressable>
          </View>
        ) : (
          <View className="flex-row items-center justify-between px-4">
            <View className="h-12 w-12" />

            <Pressable
              onPress={handleCapture}
              disabled={!permission?.granted || capturing}
              accessibilityRole="button"
              accessibilityLabel="Take shop selfie"
              className="h-20 w-20 items-center justify-center rounded-full border-4 border-white/35 active:scale-95"
              style={{ opacity: !permission?.granted ? 0.45 : 1 }}
            >
              <View className="h-16 w-16 items-center justify-center rounded-full bg-white">
                {capturing ? (
                  <ActivityIndicator color={COLORS.ink} />
                ) : null}
              </View>
            </Pressable>

            <Pressable
              onPress={() =>
                setFacing((prev) => (prev === 'front' ? 'back' : 'front'))
              }
              accessibilityRole="button"
              accessibilityLabel="Flip camera"
              className="h-12 w-12 items-center justify-center rounded-full bg-white/15 active:bg-white/25"
            >
              <RefreshCw size={22} color="#FFFFFF" />
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
