import React, { createContext, useContext, useEffect, useState } from 'react';

import {
  MATERIAL_BRANDS,
  MATERIAL_CATEGORIES,
  MATERIAL_PRODUCTS,
} from '@/data/catalogue';
import {
  clearVendorCatalogue,
  loadVendorCatalogue,
  saveVendorCatalogue,
} from '@/services/catalogue';
import type { CategoryId, VendorCatalogue } from '@/types/catalogue';

interface CatalogueContextValue {
  selectedCategoryIds: CategoryId[];
  selectedProductIds: string[];
  selectedBrandIds: string[];
  savedCatalogue: VendorCatalogue | null;
  isHydrated: boolean;
  toggleCategory: (categoryId: CategoryId) => void;
  toggleProduct: (productId: string) => void;
  toggleBrand: (brandId: string) => void;
  getCategorySummary: (categoryId: CategoryId) => {
    productCount: number;
    brandCount: number;
  };
  createCatalogue: () => Promise<VendorCatalogue>;
  resetCatalogue: () => Promise<void>;
}

const CatalogueContext = createContext<CatalogueContextValue | null>(null);

export function CatalogueProvider({ children }: { children: React.ReactNode }) {
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<CategoryId[]>([]);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [selectedBrandIds, setSelectedBrandIds] = useState<string[]>([]);
  const [savedCatalogue, setSavedCatalogue] = useState<VendorCatalogue | null>(
    null
  );
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const saved = await loadVendorCatalogue();
      if (!active) return;
      if (saved) {
        const validCategoryIds = new Set(MATERIAL_CATEGORIES.map((c) => c.id));
        const filteredCategories = saved.selectedCategoryIds.filter((id) =>
          validCategoryIds.has(id)
        );
        const validProductIds = new Set(
          MATERIAL_PRODUCTS.filter((p) =>
            filteredCategories.includes(p.categoryId)
          ).map((p) => p.id)
        );
        const validBrandIds = new Set(
          MATERIAL_BRANDS.filter((b) =>
            b.categoryIds.some((cid) => filteredCategories.includes(cid))
          ).map((b) => b.id)
        );
        const filteredProducts = saved.selectedProductIds.filter((id) =>
          validProductIds.has(id)
        );
        const filteredBrands = saved.selectedBrandIds.filter((id) =>
          validBrandIds.has(id)
        );

        setSavedCatalogue({
          ...saved,
          selectedCategoryIds: filteredCategories,
          selectedProductIds: filteredProducts,
          selectedBrandIds: filteredBrands,
        });
        setSelectedCategoryIds(filteredCategories);
        setSelectedProductIds(filteredProducts);
        setSelectedBrandIds(filteredBrands);
      }
      setIsHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const toggleCategory = (categoryId: CategoryId) => {
    setSelectedCategoryIds((prev) => {
      const exists = prev.includes(categoryId);
      if (exists) {
        const nextCategories = prev.filter((id) => id !== categoryId);
        // Prune products & brands that no longer belong to any selected category.
        const validProductIds = new Set(
          MATERIAL_PRODUCTS.filter((p) =>
            nextCategories.includes(p.categoryId)
          ).map((p) => p.id)
        );
        const validBrandIds = new Set(
          MATERIAL_BRANDS.filter((b) =>
            b.categoryIds.some((cid) => nextCategories.includes(cid))
          ).map((b) => b.id)
        );
        setSelectedProductIds((curr) =>
          curr.filter((pid) => validProductIds.has(pid))
        );
        setSelectedBrandIds((curr) =>
          curr.filter((bid) => validBrandIds.has(bid))
        );
        return nextCategories;
      }
      return [...prev, categoryId];
    });
  };

  const toggleProduct = (productId: string) => {
    setSelectedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleBrand = (brandId: string) => {
    setSelectedBrandIds((prev) =>
      prev.includes(brandId)
        ? prev.filter((id) => id !== brandId)
        : [...prev, brandId]
    );
  };

  const getCategorySummary = (categoryId: CategoryId) => {
    const productCount = MATERIAL_PRODUCTS.filter(
      (p) => p.categoryId === categoryId && selectedProductIds.includes(p.id)
    ).length;

    const brandCount = MATERIAL_BRANDS.filter(
      (b) =>
        b.categoryIds.includes(categoryId) && selectedBrandIds.includes(b.id)
    ).length;

    return { productCount, brandCount };
  };

  const createCatalogue = async () => {
    const saved = await saveVendorCatalogue(
      {
        selectedCategoryIds,
        selectedProductIds,
        selectedBrandIds,
      },
      savedCatalogue?.createdAt
    );
    setSavedCatalogue(saved);
    return saved;
  };

  const resetCatalogue = async () => {
    await clearVendorCatalogue();
    setSavedCatalogue(null);
    setSelectedCategoryIds([]);
    setSelectedProductIds([]);
    setSelectedBrandIds([]);
  };

  return (
    <CatalogueContext.Provider
      value={{
        selectedCategoryIds,
        selectedProductIds,
        selectedBrandIds,
        savedCatalogue,
        isHydrated,
        toggleCategory,
        toggleProduct,
        toggleBrand,
        getCategorySummary,
        createCatalogue,
        resetCatalogue,
      }}
    >
      {children}
    </CatalogueContext.Provider>
  );
}

export function useCatalogue(): CatalogueContextValue {
  const ctx = useContext(CatalogueContext);
  if (!ctx) {
    throw new Error('useCatalogue must be used within CatalogueProvider');
  }
  return ctx;
}
