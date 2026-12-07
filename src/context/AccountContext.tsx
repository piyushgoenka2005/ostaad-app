import React, { createContext, useContext, useEffect, useState } from 'react';

import {
  clearAccountData,
  DEFAULT_APP_SETTINGS,
  DEFAULT_SHOP_DOCUMENTS,
  loadAppSettings,
  loadShopDocuments,
  saveAppSettings,
  saveShopDocuments,
} from '@/services/account';
import type {
  AppSettings,
  ShopDocument,
  ShopDocumentType,
} from '@/types/account';

interface AccountContextValue {
  documents: ShopDocument[];
  settings: AppSettings;
  isHydrated: boolean;
  upsertDocument: (input: {
    id?: string;
    type: ShopDocumentType;
    title: string;
    subtitle: string;
    fileUri: string | null;
    fileName: string | null;
  }) => void;
  removeDocument: (id: string) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  resetDocumentsOnly: () => Promise<void>;
  resetAllAccountData: () => Promise<void>;
}

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [documents, setDocuments] = useState<ShopDocument[]>(
    DEFAULT_SHOP_DOCUMENTS
  );
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_APP_SETTINGS);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const [loadedDocs, loadedSettings] = await Promise.all([
        loadShopDocuments(),
        loadAppSettings(),
      ]);
      if (!active) return;
      setDocuments(loadedDocs);
      setSettings(loadedSettings);
      setIsHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const upsertDocument: AccountContextValue['upsertDocument'] = ({
    id,
    type,
    title,
    subtitle,
    fileUri,
    fileName,
  }) => {
    const nowIso = new Date().toISOString();
    setDocuments((prev) => {
      const targetIndex = id ? prev.findIndex((doc) => doc.id === id) : -1;
      const nextDoc: ShopDocument = {
        id: id || `doc-${Date.now()}`,
        type,
        title: title.trim(),
        subtitle: subtitle.trim(),
        fileUri,
        fileName,
        status: fileUri ? 'uploaded' : 'pending_upload',
        updatedAt: fileUri ? nowIso : null,
      };
      const next =
        targetIndex >= 0
          ? prev.map((doc, idx) => (idx === targetIndex ? nextDoc : doc))
          : [...prev, nextDoc];
      void saveShopDocuments(next);
      return next;
    });
  };

  const removeDocument = (id: string) => {
    setDocuments((prev) => {
      const isCore = DEFAULT_SHOP_DOCUMENTS.some((d) => d.id === id);
      const next = isCore
        ? prev.map((doc) =>
            doc.id === id
              ? {
                  ...doc,
                  fileUri: null,
                  fileName: null,
                  status: 'pending_upload' as const,
                  updatedAt: null,
                }
              : doc
          )
        : prev.filter((doc) => doc.id !== id);
      void saveShopDocuments(next);
      return next;
    });
  };

  const updateSettings = (partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      void saveAppSettings(next);
      return next;
    });
  };

  const resetDocumentsOnly = async () => {
    setDocuments(DEFAULT_SHOP_DOCUMENTS);
    await saveShopDocuments(DEFAULT_SHOP_DOCUMENTS);
  };

  const resetAllAccountData = async () => {
    await clearAccountData();
    setDocuments(DEFAULT_SHOP_DOCUMENTS);
    setSettings(DEFAULT_APP_SETTINGS);
  };

  return (
    <AccountContext.Provider
      value={{
        documents,
        settings,
        isHydrated,
        upsertDocument,
        removeDocument,
        updateSettings,
        resetDocumentsOnly,
        resetAllAccountData,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount(): AccountContextValue {
  const ctx = useContext(AccountContext);
  if (!ctx) {
    throw new Error('useAccount must be used within AccountProvider');
  }
  return ctx;
}
