export type ShopDocumentType =
  | 'gst'
  | 'owner_id'
  | 'business_proof'
  | 'other';

export interface ShopDocument {
  id: string;
  type: ShopDocumentType;
  title: string;
  subtitle: string;
  fileUri: string | null;
  fileName: string | null;
  status: 'pending_upload' | 'uploaded';
  updatedAt: string | null;
}

export type AppLanguage = 'English' | 'বাংলা' | 'हिन्दी';
export type AppThemeMode = 'Light' | 'System';

export interface AppSettings {
  priceUpdateReminders: boolean;
  inquiryNotifications: boolean;
  offersAndUpdates: boolean;
  language: AppLanguage;
  theme: AppThemeMode;
}
