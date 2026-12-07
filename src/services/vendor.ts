import AsyncStorage from '@react-native-async-storage/async-storage';

import { ENV } from '@/constants/env';
import { apiRequest } from '@/services/api';
import type { VendorProfile, VendorSignupDraft } from '@/types/vendor';

const DRAFT_STORAGE_KEY = '@ostaad/vendor_signup_draft';
const PROFILE_STORAGE_KEY = '@ostaad/vendor_profile';

export async function loadVendorDraft(): Promise<VendorSignupDraft | null> {
  const raw = await AsyncStorage.getItem(DRAFT_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as VendorSignupDraft;
  } catch {
    return null;
  }
}

export async function saveVendorDraft(draft: VendorSignupDraft): Promise<void> {
  await AsyncStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
}

export async function loadVendorProfile(): Promise<VendorProfile | null> {
  const raw = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as VendorProfile;
  } catch {
    return null;
  }
}

/**
 * Persists the completed vendor signup locally right now, and automatically
 * forwards to the Cloudflare API once EXPO_PUBLIC_API_URL is configured.
 */
export async function completeVendorSignup(
  draft: VendorSignupDraft
): Promise<VendorProfile> {
  const nowIso = new Date().toISOString();
  const elapsedSeconds = Math.max(
    1,
    Math.round((Date.now() - draft.startedAt) / 1000)
  );

  const profile: VendorProfile = {
    id: `local-${Date.now()}`,
    countryCode: draft.countryCode,
    phoneNumber: draft.phoneNumber,
    selfie: draft.selfie ?? {
      uri: '',
      latitude: null,
      longitude: null,
      accuracy: null,
      capturedAt: nowIso,
    },
    pincode: draft.pincode.trim(),
    area: draft.area.trim(),
    shopName: draft.shopName.trim(),
    status: 'active',
    signedUpAt: nowIso,
    signUpDurationSeconds: elapsedSeconds,
    syncedToBackend: false,
  };

  if (ENV.API_URL) {
    try {
      const remote = await apiRequest<VendorProfile>('/vendors/signup', {
        method: 'POST',
        body: profile,
      });
      const synced = { ...profile, ...remote, syncedToBackend: true };
      await AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(synced));
      return synced;
    } catch {
      // Keep local profile stored if backend endpoint is not yet live.
    }
  }

  await AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  return profile;
}

export async function saveVendorProfile(profile: VendorProfile): Promise<void> {
  await AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
}

export async function clearVendorOnboarding(): Promise<void> {
  await AsyncStorage.multiRemove([DRAFT_STORAGE_KEY, PROFILE_STORAGE_KEY]);
}
