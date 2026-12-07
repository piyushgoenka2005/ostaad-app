import { Platform } from 'react-native';

export const COLORS = {
  cream: '#FAF8F4',
  surface: '#FFFFFF',
  sand: '#F3EFE6',
  borderWarm: '#E3DDD1',
  navy: '#1B3147',
  terracotta: '#B55B33',
  terracottaTrack: '#E8DFD3',
  ink: '#1A1D21',
  muted: '#666B70',
  sageBg: '#E6F0DF',
  sageText: '#3A6B35',
  danger: '#B42318',
} as const;

export const DISPLAY_FONT = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  web: 'Georgia, "Times New Roman", serif',
  default: 'serif',
});
