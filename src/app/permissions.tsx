import { Camera } from 'expo-camera';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { Bell, Camera as CameraIcon, Check, MapPin } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { StepHeader } from '@/components/StepHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useVendorSignup } from '@/context/VendorSignupContext';
import {
  getNotificationPermissionGranted,
  requestNotificationPermissionGranted,
} from '@/services/notifications';

interface PermissionRowProps {
  icon: ReactNode;
  title: string;
  description: string;
  granted: boolean;
}

function PermissionCard({
  icon,
  title,
  description,
  granted,
}: PermissionRowProps) {
  return (
    <View className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white px-4 py-4">
      <View className="flex-1 flex-row items-center gap-3.5 pr-3">
        <View className="h-11 w-11 items-center justify-center rounded-xl bg-sand">
          {icon}
        </View>
        <View className="flex-1">
          <Text className="text-base font-semibold text-ink">{title}</Text>
          <Text className="mt-0.5 text-sm text-muted">{description}</Text>
        </View>
      </View>

      {granted ? (
        <View className="h-7 w-7 items-center justify-center rounded-full bg-sageBg">
          <Check size={15} color={COLORS.sageText} strokeWidth={2.5} />
        </View>
      ) : null}
    </View>
  );
}

export default function PermissionsScreen() {
  const { draft, setPermissions } = useVendorSignup();
  const [agreed, setAgreed] = useState(draft.permissions.agreedToShareDetails);
  const [cameraGranted, setCameraGranted] = useState(draft.permissions.camera);
  const [locationGranted, setLocationGranted] = useState(draft.permissions.location);
  const [notificationsGranted, setNotificationsGranted] = useState(
    draft.permissions.notifications
  );
  const [requesting, setRequesting] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [cam, loc, notifGranted] = await Promise.all([
          Camera.getCameraPermissionsAsync(),
          Location.getForegroundPermissionsAsync(),
          getNotificationPermissionGranted(),
        ]);
        if (!mounted) return;
        setCameraGranted(cam.status === 'granted');
        setLocationGranted(loc.status === 'granted');
        setNotificationsGranted(notifGranted);
      } catch {
        // Ignore initial permission check failures on unsupported environments.
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handleAllowAndContinue = async () => {
    if (!agreed) return;
    setRequesting(true);

    try {
      const camResult = await Camera.requestCameraPermissionsAsync();
      const locResult = await Location.requestForegroundPermissionsAsync();

      const notifGranted = await requestNotificationPermissionGranted();

      const hasCam = camResult.status === 'granted';
      const hasLoc = locResult.status === 'granted';

      setCameraGranted(hasCam);
      setLocationGranted(hasLoc);
      setNotificationsGranted(notifGranted);

      setPermissions({
        camera: hasCam,
        location: hasLoc,
        notifications: notifGranted,
        agreedToShareDetails: agreed,
      });

      if (!hasCam || !hasLoc) {
        Alert.alert(
          'Permissions needed',
          'Camera and Location are required to take a geotagged shop selfie. You can grant them in Settings or continue.',
          [
            {
              text: 'Open Settings',
              onPress: () => {
                void Linking.openSettings();
              },
            },
            {
              text: 'Continue anyway',
              onPress: () => router.push('/shop-selfie'),
            },
          ]
        );
        return;
      }

      router.push('/shop-selfie');
    } finally {
      setRequesting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <StepHeader step={3} totalSteps={5} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
      >
        <View className="px-6 pt-4">
          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="text-[30px] font-bold leading-9 text-ink"
          >
            Before we start
          </Text>

          <View className="mt-6 gap-3.5">
            <PermissionCard
              icon={<CameraIcon size={20} color={COLORS.terracotta} />}
              title="Camera"
              description="to take a photo of your shop"
              granted={cameraGranted}
            />
            <PermissionCard
              icon={<MapPin size={20} color={COLORS.terracotta} />}
              title="Location"
              description="to show you to nearby customers"
              granted={locationGranted}
            />
            <PermissionCard
              icon={<Bell size={20} color={COLORS.terracotta} />}
              title="Notifications"
              description="to get price requests"
              granted={notificationsGranted}
            />
          </View>
        </View>

        <View className="gap-5 px-6 pb-6 pt-8">
          <Pressable
            onPress={() => setAgreed((prev) => !prev)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agreed }}
            className="flex-row items-center gap-3"
          >
            <View
              className="h-6 w-6 items-center justify-center rounded-md border"
              style={{
                backgroundColor: agreed ? COLORS.navy : '#FFFFFF',
                borderColor: agreed ? COLORS.navy : COLORS.borderWarm,
              }}
            >
              {agreed ? (
                <Check size={15} color="#FFFFFF" strokeWidth={2.8} />
              ) : null}
            </View>
            <Text className="flex-1 text-sm leading-5 text-ink">
              I agree to share my shop details with OSTAAD
            </Text>
          </Pressable>

          <PrimaryButton
            label="Allow & Continue"
            onPress={handleAllowAndContinue}
            disabled={!agreed}
            loading={requesting}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
