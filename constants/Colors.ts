/**
 * Judicia Design System Tokens
 * Fully supports dynamic Light & Dark mode switching matching Figma specs.
 */

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  text: string;
  textSecondary: string;
  textMuted: string;
  textOnAccent: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceSelected: string;
  border: string;
  borderSelected: string;
  borderSubtle: string;
  accent: string;
  accentText: string;
  accentSoft: string;
  buttonPrimary: string;
  buttonPrimaryText: string;
  iconBadge: string;
  iconBadgeSelected: string;
  tint: string;
  tabIconDefault: string;
  tabIconSelected: string;
  success: string;
  warning: string;
  error: string;
}

export const Colors: Record<ThemeMode, ThemeColors> = {
  dark: {
    text: '#F4F1EA',
    textSecondary: '#9E9A90',
    textMuted: '#7E7A72',
    textOnAccent: '#14120E',
    background: '#121210',
    surface: '#191815',
    surfaceElevated: '#1E1C18',
    surfaceSelected: '#221E15',
    border: '#2B2822',
    borderSelected: '#D4AD66',
    borderSubtle: '#23211C',
    accent: '#D4AD66',
    accentText: '#D4AD66',
    accentSoft: 'rgba(212, 173, 102, 0.15)',
    buttonPrimary: '#D4AD66',
    buttonPrimaryText: '#14120E',
    iconBadge: '#23211D',
    iconBadgeSelected: '#322A1A',
    tint: '#D4AD66',
    tabIconDefault: '#7E7A72',
    tabIconSelected: '#D4AD66',
    success: '#4ADE80',
    warning: '#FBBF24',
    error: '#F87171',
  },
  light: {
    text: '#1C1917',
    textSecondary: '#78716C',
    textMuted: '#A8A29E',
    textOnAccent: '#FFFFFF',
    background: '#FAF8F5',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    surfaceSelected: '#FDFBF7',
    border: '#E6E1D7',
    borderSelected: '#C5A059',
    borderSubtle: '#EFEAE1',
    accent: '#9E772E',
    accentText: '#9E772E',
    accentSoft: 'rgba(181, 139, 59, 0.12)',
    buttonPrimary: '#1C1917',
    buttonPrimaryText: '#FFFFFF',
    iconBadge: '#F5F2EB',
    iconBadgeSelected: '#F7EEDB',
    tint: '#9E772E',
    tabIconDefault: '#9E9890',
    tabIconSelected: '#9E772E',
    success: '#16A34A',
    warning: '#D97706',
    error: '#DC2626',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

export default Colors;
