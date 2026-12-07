import { router } from 'expo-router';
import { ChevronRight, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryThumbnail } from '@/components/CategoryThumbnail';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StepHeader } from '@/components/StepHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useCatalogue } from '@/context/CatalogueContext';
import { getCategoryById } from '@/data/catalogue';

function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export default function ReviewSelectionScreen() {
  const { selectedCategoryIds, getCategorySummary, createCatalogue } =
    useCatalogue();
  const [saving, setSaving] = useState(false);

  const handleCreateCatalogue = async () => {
    setSaving(true);
    try {
      await createCatalogue();
      router.replace('/catalogue/ready');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <StepHeader step={3} totalSteps={3} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
      >
        <View className="px-6 pt-2">
          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="text-[28px] font-bold leading-9 text-ink"
          >
            Review your selection
          </Text>
          <Text className="mt-1.5 text-base leading-6 text-muted">
            Confirm the products and brands to add to your catalogue.
          </Text>

          <View className="mt-5 gap-3">
            {selectedCategoryIds.map((categoryId) => {
              const category = getCategoryById(categoryId);
              if (!category) return null;

              const { productCount, brandCount } =
                getCategorySummary(categoryId);

              return (
                <Pressable
                  key={categoryId}
                  onPress={() => router.push('/catalogue/products')}
                  accessibilityRole="button"
                  className="flex-row items-center justify-between rounded-2xl border border-borderWarm bg-white p-3.5 active:opacity-85"
                >
                  <View className="flex-1 flex-row items-center gap-3.5">
                    <CategoryThumbnail
                      categoryId={categoryId}
                      className="h-14 w-14"
                    />

                    <View className="flex-1">
                      <Text className="text-base font-bold text-ink">
                        {category.name}
                      </Text>
                      <Text className="mt-0.5 text-sm text-muted">
                        {pluralize(productCount, 'product', 'products')} ·{' '}
                        {pluralize(brandCount, 'brand', 'brands')}
                      </Text>
                    </View>
                  </View>

                  <ChevronRight size={20} color={COLORS.muted} />
                </Pressable>
              );
            })}
          </View>

          <Pressable
            onPress={() => router.push('/catalogue/categories')}
            accessibilityRole="button"
            className="mt-4 flex-row items-center gap-2 rounded-2xl border border-borderWarm bg-white/70 px-4 py-3.5 active:bg-sand"
          >
            <Plus size={18} color={COLORS.terracotta} strokeWidth={2.5} />
            <Text
              className="text-sm font-semibold"
              style={{ color: COLORS.terracotta }}
            >
              Add more categories
            </Text>
          </Pressable>
        </View>

        <View className="px-6 pb-6 pt-6">
          <PrimaryButton
            label="Create catalogue"
            loading={saving}
            disabled={selectedCategoryIds.length === 0}
            onPress={handleCreateCatalogue}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
