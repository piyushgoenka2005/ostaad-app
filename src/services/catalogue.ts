import AsyncStorage from '@react-native-async-storage/async-storage';

import { ENV } from '@/constants/env';
import { apiRequest } from '@/services/api';
import type { VendorCatalogue } from '@/types/catalogue';

const CATALOGUE_STORAGE_KEY = '@ostaad/vendor_catalogue';

export async function loadVendorCatalogue(): Promise<VendorCatalogue | null> {
  const raw = await AsyncStorage.getItem(CATALOGUE_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as VendorCatalogue;
  } catch {
    return null;
  }
}

/**
 * Saves the vendor's selected categories, products, and brands locally,
 * and syncs to the Cloudflare backend once EXPO_PUBLIC_API_URL is configured.
 */
export async function saveVendorCatalogue(
  catalogue: Omit<VendorCatalogue, 'createdAt' | 'updatedAt' | 'syncedToBackend'>,
  existingCreatedAt?: string
): Promise<VendorCatalogue> {
  const nowIso = new Date().toISOString();
  const record: VendorCatalogue = {
    ...catalogue,
    createdAt: existingCreatedAt ?? nowIso,
    updatedAt: nowIso,
    syncedToBackend: false,
  };

  if (ENV.API_URL) {
    try {
      const remote = await apiRequest<VendorCatalogue>('/vendors/catalogue', {
        method: 'PUT',
        body: record,
      });
      const synced = { ...record, ...remote, syncedToBackend: true };
      await AsyncStorage.setItem(CATALOGUE_STORAGE_KEY, JSON.stringify(synced));
      return synced;
    } catch {
      // Keep local catalogue stored if backend endpoint is not yet connected.
    }
  }

  await AsyncStorage.setItem(CATALOGUE_STORAGE_KEY, JSON.stringify(record));
  return record;
}

export async function clearVendorCatalogue(): Promise<void> {
  await AsyncStorage.removeItem(CATALOGUE_STORAGE_KEY);
}
