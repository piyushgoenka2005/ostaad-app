import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useCatalogue } from '@/context/CatalogueContext';
import { useVendorSignup } from '@/context/VendorSignupContext';

function formatCount(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export default function CatalogueReadyScreen() {
  const { draft, profile } = useVendorSignup();
  const {
    selectedCategoryIds,
    selectedProductIds,
    selectedBrandIds,
    savedCatalogue,
  } = useCatalogue();

  const categoryCount =
    savedCatalogue?.selectedCategoryIds.length ?? selectedCategoryIds.length;
  const productCount =
    savedCatalogue?.selectedProductIds.length ?? selectedProductIds.length;
  const brandCount =
    savedCatalogue?.selectedBrandIds.length ?? selectedBrandIds.length;

  const shopName = profile?.shopName || draft.shopName || 'Your Shop';
  const pincode = profile?.pincode || draft.pincode || '—';
  const selfieUri = profile?.selfie?.uri || draft.selfie?.uri || '';

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <View className="flex-1 justify-between px-6 pt-12 pb-6">
        <View className="flex-1 items-center justify-center">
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
            Your catalogue is ready!
          </Text>

          <Text className="mt-3 max-w-[290px] text-center text-base leading-6 text-muted">
            You&apos;ve added {formatCount(categoryCount, 'category', 'categories')},{' '}
            {formatCount(productCount, 'product', 'products')} and{' '}
            {formatCount(brandCount, 'brand', 'brands')}.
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
              <Text numberOfLines={1} className="text-base font-bold text-ink">
                {shopName}
              </Text>
              <Text className="mt-0.5 text-sm text-muted">PIN {pincode}</Text>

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
            label="Go to vendor profile"
            onPress={() => router.replace('/(tabs)/account')}
          />

          <Text className="text-center text-xs text-muted">
            Prices are quoted per customer enquiry—no upfront price list needed.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
