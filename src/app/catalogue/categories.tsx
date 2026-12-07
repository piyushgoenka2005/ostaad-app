import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryThumbnail } from '@/components/CategoryThumbnail';
import { Checkbox } from '@/components/Checkbox';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StepHeader } from '@/components/StepHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useCatalogue } from '@/context/CatalogueContext';
import { MATERIAL_CATEGORIES } from '@/data/catalogue';

export default function BrowseCategoriesScreen() {
  const { selectedCategoryIds, toggleCategory } = useCatalogue();

  const selectedCount = selectedCategoryIds.length;

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <StepHeader step={1} totalSteps={3} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
      >
        <View className="px-6 pt-2">
          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="text-[28px] font-bold leading-9 text-ink"
          >
            Browse categories
          </Text>
          <Text className="mt-1.5 text-base text-muted">
            Select the product categories you sell.
          </Text>

          <View className="mt-5 flex-row flex-wrap justify-between gap-y-3.5">
            {MATERIAL_CATEGORIES.map((category) => {
              const isSelected = selectedCategoryIds.includes(category.id);

              return (
                <Pressable
                  key={category.id}
                  onPress={() => toggleCategory(category.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isSelected }}
                  style={{
                    width: '48%',
                    borderColor: isSelected ? COLORS.navy : COLORS.borderWarm,
                    borderWidth: isSelected ? 1.5 : 1,
                  }}
                  className="relative rounded-2xl bg-white p-3.5 active:opacity-85"
                >
                  <View className="absolute right-3 top-3 z-10">
                    <Checkbox checked={isSelected} size={22} />
                  </View>

                  <View className="mt-2 items-center justify-center">
                    <CategoryThumbnail categoryId={category.id} />
                  </View>

                  <Text
                    numberOfLines={2}
                    className="mt-2.5 text-center text-sm font-semibold text-ink"
                  >
                    {category.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View className="px-6 pb-6 pt-6">
          <PrimaryButton
            label={
              selectedCount > 0
                ? `Continue (${selectedCount} selected)`
                : 'Continue'
            }
            disabled={selectedCount === 0}
            onPress={() => router.push('/catalogue/products')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
