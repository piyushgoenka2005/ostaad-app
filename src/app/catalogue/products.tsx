import { router } from 'expo-router';
import { ChevronDown, ChevronUp } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Checkbox } from '@/components/Checkbox';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StepHeader } from '@/components/StepHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useCatalogue } from '@/context/CatalogueContext';
import {
  getCategoryById,
  getProductsByCategory,
} from '@/data/catalogue';
import type { CategoryId } from '@/types/catalogue';

export default function SelectProductsScreen() {
  const { selectedCategoryIds, selectedProductIds, toggleProduct } =
    useCatalogue();

  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >(() => {
    const initial: Record<string, boolean> = {};
    if (selectedCategoryIds.length > 0) {
      initial[selectedCategoryIds[0]] = true;
    }
    return initial;
  });

  const toggleExpand = (categoryId: CategoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <StepHeader step={2} totalSteps={3} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
      >
        <View className="px-6 pt-2">
          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="text-[28px] font-bold leading-9 text-ink"
          >
            Select products
          </Text>
          <Text className="mt-1.5 text-base text-muted">
            Choose the specific products you sell.
          </Text>

          <View className="mt-5 gap-3.5">
            {selectedCategoryIds.map((categoryId) => {
              const category = getCategoryById(categoryId);
              if (!category) return null;

              const products = getProductsByCategory(categoryId);
              const selectedInCategory = products.filter((p) =>
                selectedProductIds.includes(p.id)
              ).length;
              const isExpanded = Boolean(expandedCategories[categoryId]);

              return (
                <View
                  key={categoryId}
                  className="overflow-hidden rounded-2xl border border-borderWarm bg-white"
                >
                  <Pressable
                    onPress={() => toggleExpand(categoryId)}
                    accessibilityRole="button"
                    className="flex-row items-center justify-between px-4 py-3.5 active:bg-sand/50"
                  >
                    <Text className="text-base font-bold text-ink">
                      {category.name} ({selectedInCategory})
                    </Text>
                    {isExpanded ? (
                      <ChevronUp size={18} color={COLORS.ink} />
                    ) : (
                      <ChevronDown size={18} color={COLORS.ink} />
                    )}
                  </Pressable>

                  {isExpanded ? (
                    <View className="border-t border-borderWarm px-4 py-1.5">
                      {products.map((product, index) => {
                        const isChecked = selectedProductIds.includes(
                          product.id
                        );
                        return (
                          <Pressable
                            key={product.id}
                            onPress={() => toggleProduct(product.id)}
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: isChecked }}
                            className={`flex-row items-center gap-3 py-3 active:opacity-75 ${
                              index < products.length - 1
                                ? 'border-b border-borderWarm/60'
                                : ''
                            }`}
                          >
                            <Checkbox checked={isChecked} size={22} />
                            <Text className="flex-1 text-sm font-medium text-ink">
                              {product.name}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>

        <View className="px-6 pb-6 pt-6">
          <PrimaryButton
            label="Continue"
            disabled={selectedProductIds.length === 0}
            onPress={() => router.push('/catalogue/brands')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
