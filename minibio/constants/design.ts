import { Platform, ViewStyle } from 'react-native';

export const COLORS = {
  text: '#0b1220',
  heading: '#0b1a44',
  cardBg: '#ffffff',
  appBg: '#16162c',
  border: '#e6e8ec',
  mutedBorder: '#c9cdd5',
  primary: '#0b1a44',
  primaryHover: '#132a6b',
  soft: '#f5f7fb',
  success: '#15803d',
  danger: '#b91c1c',
};

export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 36,
};

export const RADIUS = {
  sm: 10,
  md: 12,
  lg: 16,
  xl: 20,
};

type ShadowStyle = ViewStyle & { boxShadow?: string };

const baseShadow: ShadowStyle = {
  shadowColor: 'rgba(0,0,0,0.2)',
  shadowOpacity: 0.12,
  shadowRadius: 24,
  elevation: 6,
};

const nativeShadow: ShadowStyle = {
  ...baseShadow,
  shadowOffset: { width: 0, height: 12 },
};

const webShadow: ShadowStyle = {
  ...baseShadow,
  boxShadow: '0 12px 30px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.04)',
};

export const CARD_SHADOW: ShadowStyle = Platform.OS === 'web' ? webShadow : nativeShadow;
