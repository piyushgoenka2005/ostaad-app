import { Image } from 'expo-image';
import { router } from 'expo-router';
import {
  Bell,
  ChevronRight,
  FileCheck2,
  Settings,
  Shield,
  Store,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OstaadLogo } from '@/components/OstaadLogo';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useAccount } from '@/context/AccountContext';
import { useVendorSignup } from '@/context/VendorSignupContext';

interface AccountMenuRowProps {
  icon: ReactNode;
  title: string;
  badgeText?: string;
  onPress: () => void;
  showDivider?: boolean;
}

function AccountMenuRow({
  icon,
  title,
  badgeText,
  onPress,
  showDivider = true,
}: AccountMenuRowProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className={`flex-row items-center justify-between py-4 active:opacity-70 ${
        showDivider ? 'border-b border-borderWarm' : ''
      }`}
    >
      <View className="flex-row items-center gap-3.5">
        {icon}
        <Text className="text-base font-medium text-ink">{title}</Text>
      </View>

      <View className="flex-row items-center gap-2">
        {badgeText ? (
          <View
            className="rounded-md px-2.5 py-1"
            style={{ backgroundColor: COLORS.sageBg }}
          >
            <Text
              className="text-xs font-semibold"
              style={{ color: COLORS.sageText }}
            >
              {badgeText}
            </Text>
          </View>
        ) : null}
        <ChevronRight size={18} color={COLORS.muted} />
      </View>
    </Pressable>
  );
}

export default function ShopAccountTab() {
  const { draft, profile } = useVendorSignup();
  const { documents } = useAccount();

  const shopName = profile?.shopName || draft.shopName || 'Maa Tara Hardware';
  const pincode = profile?.pincode || draft.pincode || '—';
  const selfieUri = profile?.selfie?.uri || draft.selfie?.uri || '';
  const hasAllCoreDocs = documents
    .slice(0, 3)
    .every((doc) => doc.status === 'uploaded');

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-cream">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        <View className="px-6 pt-3">
          {/* Header with official OSTAAD logo & bell */}
          <View className="flex-row items-center justify-between py-2">
            <OstaadLogo />
            <Pressable
              onPress={() => router.push('/(tabs)/inquiries')}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
              className="h-9 w-9 items-center justify-center rounded-full active:bg-sand"
            >
              <Bell size={20} color={COLORS.ink} />
            </Pressable>
          </View>

          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="mt-3 text-[30px] font-bold leading-9 text-ink"
          >
            Shop Account
          </Text>
          <Text className="mt-1.5 text-sm leading-5 text-muted">
            Manage your shop, verification, settings and data.
          </Text>

          {/* Shop summary card */}
          <Pressable
            onPress={() => router.push('/account/menu')}
            accessibilityRole="button"
            className="mt-5 flex-row items-center gap-3.5 rounded-2xl border border-borderWarm bg-white p-3.5 active:opacity-85"
          >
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
                numberOfLines={2}
                style={{ fontFamily: DISPLAY_FONT }}
                className="text-lg font-bold leading-6 text-ink"
              >
                {shopName}
              </Text>
              <Text className="mt-1 text-sm text-muted">PIN {pincode}</Text>
            </View>

            <ChevronRight size={20} color={COLORS.muted} />
          </Pressable>

          {/* Menu list */}
          <View className="mt-5 px-1">
            <AccountMenuRow
              icon={<FileCheck2 size={20} color={COLORS.terracotta} />}
              title="Verification & KYC"
              badgeText={hasAllCoreDocs ? 'Verified' : 'Active'}
              onPress={() => router.push('/account/verification')}
            />
            <AccountMenuRow
              icon={<Store size={20} color={COLORS.terracotta} />}
              title="Shop details & documents"
              onPress={() => router.push('/account/documents')}
            />
            <AccountMenuRow
              icon={<Settings size={20} color={COLORS.terracotta} />}
              title="Settings"
              onPress={() => router.push('/account/settings')}
            />
            <AccountMenuRow
              icon={<Shield size={20} color={COLORS.terracotta} />}
              title="Data & privacy"
              onPress={() => router.push('/account/data-privacy')}
              showDivider={false}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
