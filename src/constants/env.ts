/**
 * Public environment configuration exposed to the Expo client bundle.
 * Variables must use the EXPO_PUBLIC_ prefix to be inlined at build time.
 */
export const ENV = {
  API_URL: process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '') ?? '',
} as const;
