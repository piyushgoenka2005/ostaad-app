import { router } from 'expo-router';
import { Edit3, Plus } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryThumbnail } from '@/components/CategoryThumbnail';
import { OstaadLogo } from '@/components/OstaadLogo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { COLORS, DISPLAY_FONT } from '@/constants/colors';
import { useCatalogue } from '@/context/CatalogueContext';
import {
  getCategoryById,
  MATERIAL_BRANDS,
  MATERIAL_PRODUCTS,
} from '@/data/catalogue';

export default function ProductsTab() {
  const {
    selectedCategoryIds,
    selectedProductIds,
    selectedBrandIds,
    savedCatalogue,
    getCategorySummary,
  } = useCatalogue();

  const categoryIds =
    savedCatalogue?.selectedCategoryIds ?? selectedCategoryIds;
  const productIds = savedCatalogue?.selectedProductIds ?? selectedProductIds;
  const brandIds = savedCatalogue?.selectedBrandIds ?? selectedBrandIds;

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-cream">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        <View className="px-6 pt-3">
          <View className="flex-row items-center justify-between py-2">
            <OstaadLogo />
            <Pressable
              onPress={() => router.push('/catalogue/categories')}
              className="flex-row items-center gap-1.5 rounded-xl border border-borderWarm bg-white px-3 py-2 active:bg-sand"
            >
              <Edit3 size={14} color={COLORS.navy} />
              <Text className="text-xs font-semibold text-navy">
                Edit catalogue
              </Text>
            </Pressable>
          </View>

          <Text
            style={{ fontFamily: DISPLAY_FONT }}
            className="mt-3 text-[28px] font-bold leading-8 text-ink"
          >
            Your Products
          </Text>
          <Text className="mt-1.5 text-sm leading-5 text-muted">
            {categoryIds.length} categories · {productIds.length} products ·{' '}
            {brandIds.length} brands. Pricing is quoted per enquiry.
          </Text>

          {categoryIds.length === 0 ? (
            <View className="mt-6 rounded-2xl border border-borderWarm bg-white p-5">
              <Text className="text-base font-bold text-ink">
                No catalogue items yet
              </Text>
              <Text className="mt-1.5 text-sm leading-5 text-muted">
                Choose the building material categories and brands you stock to
                start receiving customer quotation requests.
              </Text>
              <View className="mt-4">
                <PrimaryButton
                  label="Set up catalogue"
                  icon={<Plus size={18} color="#FFFFFF" />}
                  onPress={() => router.push('/catalogue')}
                />
              </View>
            </View>
          ) : (
            <View className="mt-5 gap-3.5">
              {categoryIds.map((catId) => {
                const category = getCategoryById(catId);
                if (!category) return null;

                const { productCount, brandCount } = getCategorySummary(catId);
                const products = MATERIAL_PRODUCTS.filter(
                  (p) => p.categoryId === catId && productIds.includes(p.id)
                );
                const brands = MATERIAL_BRANDS.filter(
                  (b) =>
                    b.categoryIds.includes(catId) && brandIds.includes(b.id)
                );

                return (
                  <View
                    key={catId}
                    className="rounded-2xl border border-borderWarm bg-white p-4"
                  >
                    <View className="flex-row items-center gap-3">
                      <CategoryThumbnail
                        categoryId={catId}
                        className="h-12 w-12"
                      />
                      <View className="flex-1">
                        <Text className="text-base font-bold text-ink">
                          {category.name}
                        </Text>
                        <Text className="text-xs text-muted">
                          {productCount} products · {brandCount} brands
                        </Text>
                      </View>
                    </View>

                    {products.length > 0 ? (
                      <View className="mt-3 flex-row flex-wrap gap-1.5">
                        {products.map((prod) => (
                          <View
                            key={prod.id}
                            className="rounded-lg border border-borderWarm bg-cream px-2.5 py-1"
                          >
                            <Text className="text-xs font-medium text-ink">
                              {prod.name}
                            </Text>
                          </View>
                        ))}
                      </View>
                    ) : null}

                    {brands.length > 0 ? (
                      <Text className="mt-2.5 text-xs text-muted">
                        Brands: {brands.map((b) => b.name).join(', ')}
                      </Text>
                    ) : null}
                  </View>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
