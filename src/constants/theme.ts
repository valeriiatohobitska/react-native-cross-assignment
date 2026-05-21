import { Platform } from 'react-native';

export const colors = {
  background: '#F7F8FA',
  surface: '#FFFFFF',
  text: '#1F2933',
  muted: '#6B7280',
  border: '#E5E7EB',
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  accent: '#F97316',
  success: '#16A34A',
  chip: '#EAF1FF',
  rating: '#F59E0B',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
};

export const typography = {
  title: 26,
  subtitle: 18,
  body: 15,
  caption: 13,
};

export const shadows = Platform.select({
  ios: {
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
  android: {
    elevation: 3,
  },
  default: {},
});
