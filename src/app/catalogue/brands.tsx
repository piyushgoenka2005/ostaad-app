import { router } from 'expo-router';
import { Search, X } from 'lucide-react-native';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Checkbox } from '@/components/Checkbox';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StepHeader } from '@/components/StepHeader';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useCatalogue } from '@/context/CatalogueContext';
import { getBrandsForCategories } from '@/data/catalogue';

export default function AddBrandsScreen() {
  const { selectedCategoryIds, selectedBrandIds, toggleBrand } = useCatalogue();
  const [query, setQuery] = useState('');

  const availableBrands = getBrandsForCategories(selectedCategoryIds);
  const normalizedQuery = query.trim().toLowerCase();
  const filteredBrands = normalizedQuery
    ? availableBrands.filter((brand) =>
        brand.name.toLowerCase().includes(normalizedQuery)
      )
    : availableBrands;

  const selectedCount = selectedBrandIds.length;

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <StepHeader step={2} totalSteps={3} />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View className="flex-1 justify-between">
          <View className="flex-1 px-6 pt-2">
            <Text
              style={{ fontFamily: DISPLAY_FONT }}
              className="text-[28px] font-bold leading-9 text-ink"
            >
              Add the brands you stock
            </Text>
            <Text className="mt-1.5 text-base text-muted">
              Select the brands you regularly sell.
            </Text>

            {/* Search bar */}
            <View className="mt-5 h-12 flex-row items-center gap-2.5 rounded-xl border border-borderWarm bg-white px-3.5">
              <Search size={18} color={COLORS.muted} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search brands (e.g. UltraTech)"
                placeholderTextColor="#9CA3AF"
                returnKeyType="search"
                className="flex-1 text-sm font-medium text-ink"
              />
              {query.length > 0 ? (
                <Pressable onPress={() => setQuery('')} hitSlop={8}>
                  <X size={16} color={COLORS.muted} />
                </Pressable>
              ) : null}
            </View>

            <ScrollView
              className="mt-4 flex-1"
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {filteredBrands.length === 0 ? (
                <View className="py-8">
                  <Text className="text-center text-sm text-muted">
                    No matching brands found for &ldquo;{query}&rdquo;.
                  </Text>
                </View>
              ) : (
                <View className="pb-4">
                  {filteredBrands.map((brand, index) => {
                    const isChecked = selectedBrandIds.includes(brand.id);
                    return (
                      <Pressable
                        key={brand.id}
                        onPress={() => toggleBrand(brand.id)}
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: isChecked }}
                        className={`flex-row items-center gap-3.5 py-3.5 active:opacity-75 ${
                          index < filteredBrands.length - 1
                            ? 'border-b border-borderWarm'
                            : ''
                        }`}
                      >
                        <Checkbox checked={isChecked} size={22} />
                        <Text className="flex-1 text-base font-medium text-ink">
                          {brand.name}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}
            </ScrollView>
          </View>

          <View className="px-6 pb-6 pt-3">
            <PrimaryButton
              label={
                selectedCount > 0
                  ? `Add brands (${selectedCount})`
                  : 'Add brands'
              }
              disabled={selectedCount === 0}
              onPress={() => router.push('/catalogue/review')}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
