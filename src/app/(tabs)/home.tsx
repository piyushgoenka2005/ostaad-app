import { Image } from 'expo-image';
import { router } from 'expo-router';
import {
  Bell,
  Check,
  ChevronRight,
  FileCheck2,
  MapPin,
  Package,
  Tag,
} from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OstaadLogo } from '@/components/OstaadLogo';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useAccount } from '@/context/AccountContext';
import { useCatalogue } from '@/context/CatalogueContext';
import { useVendorSignup } from '@/context/VendorSignupContext';

export default function VendorHomeTab() {
  const { draft, profile } = useVendorSignup();
  const {
    selectedCategoryIds,
    selectedProductIds,
    selectedBrandIds,
    savedCatalogue,
  } = useCatalogue();
  const { documents } = useAccount();

  const shopName = profile?.shopName || draft.shopName || 'Your Shop';
  const area = profile?.area || draft.area || 'Area not set';
  const pincode = profile?.pincode || draft.pincode || '—';
  const selfieUri = profile?.selfie?.uri || draft.selfie?.uri || '';

  const categoryCount =
    savedCatalogue?.selectedCategoryIds.length ?? selectedCategoryIds.length;
  const productCount =
    savedCatalogue?.selectedProductIds.length ?? selectedProductIds.length;
  const brandCount =
    savedCatalogue?.selectedBrandIds.length ?? selectedBrandIds.length;
  const uploadedDocsCount = documents.filter(
    (d) => d.status === 'uploaded'
  ).length;

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-cream">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        <View className="px-6 pt-3">
          {/* Header */}
          <View className="flex-row items-center justify-between py-2">
            <OstaadLogo />
            <Pressable
              onPress={() => router.push('/(tabs)/inquiries')}
              accessibilityRole="button"
              accessibilityLabel="View inquiries"
              className="h-10 w-10 items-center justify-center rounded-full border border-borderWarm bg-white active:bg-sand"
            >
              <Bell size={18} color={COLORS.ink} />
            </Pressable>
          </View>

          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="mt-3 text-[28px] font-bold leading-8 text-ink"
          >
            Welcome back
          </Text>
          <Text className="mt-1 text-sm text-muted">
            Your shop is active and ready to quote customer enquiries.
          </Text>

          {/* Shop summary card */}
          <Pressable
            onPress={() => router.push('/(tabs)/account')}
            className="mt-5 flex-row items-center gap-3.5 rounded-2xl border border-borderWarm bg-white p-3.5 active:opacity-85"
          >
            <View className="h-16 w-16 overflow-hidden rounded-xl bg-sand">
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
              <Text numberOfLines={1} className="text-base font-bold text-ink">
                {shopName}
              </Text>
              <View className="mt-0.5 flex-row items-center gap-1">
                <MapPin size={13} color={COLORS.muted} />
                <Text numberOfLines={1} className="flex-1 text-xs text-muted">
                  {area} · PIN {pincode}
                </Text>
              </View>
              <View
                className="mt-2 self-start flex-row items-center gap-1 rounded-md px-2 py-0.5"
                style={{ backgroundColor: COLORS.sageBg }}
              >
                <Check size={12} color={COLORS.sageText} strokeWidth={2.5} />
                <Text
                  className="text-[11px] font-semibold"
                  style={{ color: COLORS.sageText }}
                >
                  Active Shop
                </Text>
              </View>
            </View>

            <ChevronRight size={18} color={COLORS.muted} />
          </Pressable>

          {/* Quick stats */}
          <View className="mt-4 flex-row gap-3">
            <View className="flex-1 rounded-2xl border border-borderWarm bg-white p-4">
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-sand">
                <Package size={18} color={COLORS.terracotta} />
              </View>
              <Text className="mt-3 text-2xl font-bold text-ink">
                {productCount}
              </Text>
              <Text className="mt-0.5 text-xs text-muted">
                Products across {categoryCount} categories
              </Text>
            </View>

            <View className="flex-1 rounded-2xl border border-borderWarm bg-white p-4">
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-sand">
                <Tag size={18} color={COLORS.terracotta} />
              </View>
              <Text className="mt-3 text-2xl font-bold text-ink">
                {brandCount}
              </Text>
              <Text className="mt-0.5 text-xs text-muted">
                Stocked brands selected
              </Text>
            </View>
          </View>

          {/* Next actions */}
          <View className="mt-5 gap-3">
            <Pressable
              onPress={() => router.push('/(tabs)/products')}
              className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white px-4 py-3.5 active:opacity-85"
            >
              <View className="flex-row items-center gap-3">
                <View className="h-9 w-9 items-center justify-center rounded-xl bg-sand">
                  <Package size={17} color={COLORS.terracotta} />
                </View>
                <View>
                  <Text className="text-sm font-semibold text-ink">
                    Manage Shop Catalogue
                  </Text>
                  <Text className="text-xs text-muted">
                    Add or update categories, materials & brands
                  </Text>
                </View>
              </View>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>

            <Pressable
              onPress={() => router.push('/account/documents')}
              className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white px-4 py-3.5 active:opacity-85"
            >
              <View className="flex-row items-center gap-3">
                <View className="h-9 w-9 items-center justify-center rounded-xl bg-sand">
                  <FileCheck2 size={17} color={COLORS.terracotta} />
                </View>
                <View>
                  <Text className="text-sm font-semibold text-ink">
                    Shop Documents & KYC
                  </Text>
                  <Text className="text-xs text-muted">
                    {uploadedDocsCount} of {documents.length} documents uploaded
                  </Text>
                </View>
              </View>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
