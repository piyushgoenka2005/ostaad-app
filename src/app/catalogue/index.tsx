import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Package, Tag, Zap } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OstaadLogo } from '@/components/OstaadLogo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { CATALOGUE_HERO_IMAGE } from '@/constants/catalogueImages';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';

export default function AddProductsIntroScreen() {
  return (
    <SafeAreaView className="flex-1 bg-cream">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
      >
        <View className="px-6 pt-3">
          <View className="py-2">
            <OstaadLogo />
          </View>

          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="mt-4 text-[30px] font-bold leading-[36px] text-ink"
          >
            Set up your shop catalogue
          </Text>

          <Text className="mt-2.5 text-base leading-6 text-muted">
            Choose the building materials you sell at your shop.
          </Text>

          <View className="mt-6 overflow-hidden rounded-2xl border border-borderWarm bg-sand">
            <Image
              source={CATALOGUE_HERO_IMAGE}
              style={{ width: '100%', height: 190 }}
              contentFit="cover"
              transition={200}
            />
          </View>

          <View className="mt-7 gap-4">
            <View className="flex-row items-center gap-3.5">
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-sand">
                <Package size={18} color={COLORS.terracotta} />
              </View>
              <Text className="flex-1 text-base font-medium text-ink">
                Pick from 100+ materials
              </Text>
            </View>

            <View className="flex-row items-center gap-3.5">
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-sand">
                <Tag size={18} color={COLORS.terracotta} />
              </View>
              <Text className="flex-1 text-base font-medium text-ink">
                Add the brands you stock
              </Text>
            </View>

            <View className="flex-row items-center gap-3.5">
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-sand">
                <Zap size={18} color={COLORS.terracotta} />
              </View>
              <Text className="flex-1 text-base font-medium text-ink">
                Start getting price requests
              </Text>
            </View>
          </View>
        </View>

        <View className="px-6 pb-6 pt-8">
          <PrimaryButton
            label="Choose products"
            onPress={() => router.push('/catalogue/categories')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
