import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AppSettings, ShopDocument } from '@/types/account';

const DOCUMENTS_STORAGE_KEY = '@ostaad/shop_documents';
const SETTINGS_STORAGE_KEY = '@ostaad/app_settings';

export const DEFAULT_SHOP_DOCUMENTS: ShopDocument[] = [
  {
    id: 'doc-gst',
    type: 'gst',
    title: 'GST Certificate',
    subtitle: 'Add GSTIN or upload certificate',
    fileUri: null,
    fileName: null,
    status: 'pending_upload',
    updatedAt: null,
  },
  {
    id: 'doc-owner-id',
    type: 'owner_id',
    title: 'Shop Owner ID',
    subtitle: 'Aadhaar / PAN',
    fileUri: null,
    fileName: null,
    status: 'pending_upload',
    updatedAt: null,
  },
  {
    id: 'doc-business-proof',
    type: 'business_proof',
    title: 'Business Proof',
    subtitle: 'Trade licence / Shop licence',
    fileUri: null,
    fileName: null,
    status: 'pending_upload',
    updatedAt: null,
  },
];

export const DEFAULT_APP_SETTINGS: AppSettings = {
  priceUpdateReminders: true,
  inquiryNotifications: true,
  offersAndUpdates: false,
  language: 'English',
  theme: 'Light',
};

export async function loadShopDocuments(): Promise<ShopDocument[]> {
  const raw = await AsyncStorage.getItem(DOCUMENTS_STORAGE_KEY);
  if (!raw) return DEFAULT_SHOP_DOCUMENTS;
  try {
    const parsed = JSON.parse(raw) as ShopDocument[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : DEFAULT_SHOP_DOCUMENTS;
  } catch {
    return DEFAULT_SHOP_DOCUMENTS;
  }
}

export async function saveShopDocuments(
  documents: ShopDocument[]
): Promise<void> {
  await AsyncStorage.setItem(DOCUMENTS_STORAGE_KEY, JSON.stringify(documents));
}

export async function loadAppSettings(): Promise<AppSettings> {
  const raw = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
  if (!raw) return DEFAULT_APP_SETTINGS;
  try {
    return {
      ...DEFAULT_APP_SETTINGS,
      ...(JSON.parse(raw) as Partial<AppSettings>),
    };
  } catch {
    return DEFAULT_APP_SETTINGS;
  }
}

export async function saveAppSettings(settings: AppSettings): Promise<void> {
  await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

export async function clearAccountData(): Promise<void> {
  await AsyncStorage.multiRemove([DOCUMENTS_STORAGE_KEY, SETTINGS_STORAGE_KEY]);
}
