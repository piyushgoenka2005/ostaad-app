export interface GeotaggedSelfie {
  uri: string;
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  capturedAt: string;
}

export interface VendorPermissions {
  camera: boolean;
  location: boolean;
  notifications: boolean;
  agreedToShareDetails: boolean;
}

export interface VendorSignupDraft {
  startedAt: number;
  countryCode: string;
  phoneNumber: string;
  permissions: VendorPermissions;
  selfie: GeotaggedSelfie | null;
  pincode: string;
  area: string;
  shopName: string;
  completedAt: string | null;
  signUpDurationSeconds: number | null;
}

export interface VendorProfile {
  id: string;
  countryCode: string;
  phoneNumber: string;
  selfie: GeotaggedSelfie;
  pincode: string;
  area: string;
  shopName: string;
  status: 'active';
  signedUpAt: string;
  signUpDurationSeconds: number;
  syncedToBackend: boolean;
}
