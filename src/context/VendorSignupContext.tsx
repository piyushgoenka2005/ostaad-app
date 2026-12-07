import React, { createContext, useContext, useEffect, useState } from 'react';

import {
  clearVendorOnboarding,
  completeVendorSignup,
  loadVendorDraft,
  loadVendorProfile,
  saveVendorDraft,
  saveVendorProfile,
} from '@/services/vendor';
import type {
  GeotaggedSelfie,
  VendorPermissions,
  VendorProfile,
  VendorSignupDraft,
} from '@/types/vendor';

interface VendorSignupContextValue {
  draft: VendorSignupDraft;
  profile: VendorProfile | null;
  isHydrated: boolean;
  startSessionTimer: () => void;
  setPhone: (countryCode: string, phoneNumber: string) => void;
  setPermissions: (permissions: Partial<VendorPermissions>) => void;
  setSelfieAndLocation: (
    selfie: GeotaggedSelfie,
    detected?: { pincode?: string; area?: string }
  ) => void;
  setShopDetails: (details: {
    pincode?: string;
    area?: string;
    shopName?: string;
  }) => void;
  finalizeSignup: (overrides?: {
    pincode?: string;
    area?: string;
    shopName?: string;
  }) => Promise<VendorProfile>;
  updateProfileDetails: (details: {
    shopName?: string;
    countryCode?: string;
    phoneNumber?: string;
    area?: string;
    pincode?: string;
  }) => void;
  resetOnboarding: () => Promise<void>;
}

function createInitialDraft(): VendorSignupDraft {
  return {
    startedAt: Date.now(),
    countryCode: '+91',
    phoneNumber: '',
    permissions: {
      camera: false,
      location: false,
      notifications: false,
      agreedToShareDetails: true,
    },
    selfie: null,
    pincode: '',
    area: '',
    shopName: '',
    completedAt: null,
    signUpDurationSeconds: null,
  };
}

const VendorSignupContext = createContext<VendorSignupContextValue | null>(null);

export function VendorSignupProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [draft, setDraft] = useState<VendorSignupDraft>(createInitialDraft);
  const [profile, setProfile] = useState<VendorProfile | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const [savedDraft, savedProfile] = await Promise.all([
        loadVendorDraft(),
        loadVendorProfile(),
      ]);
      if (!active) return;
      if (savedDraft) {
        setDraft(savedDraft);
      }
      if (savedProfile) {
        setProfile(savedProfile);
      }
      setIsHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const updateDraft = (
    updater: (prev: VendorSignupDraft) => VendorSignupDraft
  ) => {
    setDraft((prev) => {
      const next = updater(prev);
      void saveVendorDraft(next);
      return next;
    });
  };

  const startSessionTimer = () => {
    updateDraft((prev) => ({
      ...prev,
      startedAt: Date.now(),
    }));
  };

  const setPhone = (countryCode: string, phoneNumber: string) => {
    updateDraft((prev) => ({
      ...prev,
      countryCode,
      phoneNumber,
    }));
  };

  const setPermissions = (permissions: Partial<VendorPermissions>) => {
    updateDraft((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        ...permissions,
      },
    }));
  };

  const setSelfieAndLocation = (
    selfie: GeotaggedSelfie,
    detected?: { pincode?: string; area?: string }
  ) => {
    updateDraft((prev) => ({
      ...prev,
      selfie,
      pincode: detected?.pincode ? detected.pincode : prev.pincode,
      area: detected?.area ? detected.area : prev.area,
    }));
  };

  const setShopDetails = (details: {
    pincode?: string;
    area?: string;
    shopName?: string;
  }) => {
    updateDraft((prev) => ({
      ...prev,
      ...details,
    }));
  };

  const finalizeSignup = async (overrides?: {
    pincode?: string;
    area?: string;
    shopName?: string;
  }) => {
    const mergedDraft: VendorSignupDraft = {
      ...draft,
      ...overrides,
    };
    const saved = await completeVendorSignup(mergedDraft);
    setProfile(saved);
    updateDraft((prev) => ({
      ...prev,
      ...overrides,
      completedAt: saved.signedUpAt,
      signUpDurationSeconds: saved.signUpDurationSeconds,
    }));
    return saved;
  };

  const updateProfileDetails = (details: {
    shopName?: string;
    countryCode?: string;
    phoneNumber?: string;
    area?: string;
    pincode?: string;
  }) => {
    updateDraft((prev) => ({
      ...prev,
      ...details,
    }));
    setProfile((prev) => {
      if (!prev) return prev;
      const updated: VendorProfile = {
        ...prev,
        ...details,
      };
      void saveVendorProfile(updated);
      return updated;
    });
  };

  const resetOnboarding = async () => {
    await clearVendorOnboarding();
    setProfile(null);
    setDraft(createInitialDraft());
  };

  return (
    <VendorSignupContext.Provider
      value={{
        draft,
        profile,
        isHydrated,
        startSessionTimer,
        setPhone,
        setPermissions,
        setSelfieAndLocation,
        setShopDetails,
        finalizeSignup,
        updateProfileDetails,
        resetOnboarding,
      }}
    >
      {children}
    </VendorSignupContext.Provider>
  );
}

export function useVendorSignup(): VendorSignupContextValue {
  const ctx = useContext(VendorSignupContext);
  if (!ctx) {
    throw new Error('useVendorSignup must be used within VendorSignupProvider');
  }
  return ctx;
}
