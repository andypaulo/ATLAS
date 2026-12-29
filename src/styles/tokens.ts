/**
 * Tokens visuais do ATLAS — calibrados pela referência cartográfica editorial.
 * Oceano batimétrico claro, territórios limpos com bordas brancas nítidas e bandeiras apenas na seleção.
 */

import { Platform } from 'react-native';

export const Palette = {
  ocean: {
    base: '#DDF2FA',
    shelf: '#C3E8F7',
    deep: '#B2DFF2',
    label: '#5E8499',
  },
  territory: {
    border: '#FFFFFF',
    borderHover: '#94A3B8',
    borderSelected: '#0F172A',
    default: '#EEF2F6',
  },
  regions: {
    norte: { fill: '#DCEFE3', hover: '#C7E5D2' },
    nordeste: { fill: '#F7E8D8', hover: '#F0D7BE' },
    'centro-oeste': { fill: '#F5F0D6', hover: '#ECE3B8' },
    sudeste: { fill: '#E1EAF6', hover: '#C9DBF1' },
    sul: { fill: '#E8E4F3', hover: '#D7D0EC' },
  },
  surface: {
    panel: 'rgba(255, 255, 255, 0.94)',
    panelMuted: 'rgba(248, 250, 252, 0.88)',
    border: 'rgba(15, 23, 42, 0.08)',
    pill: '#F1F5F9',
  },
  text: {
    primary: '#0F172A',
    secondary: '#475569',
    muted: '#64748B',
    inverse: '#FFFFFF',
  },
  accent: {
    primary: '#0284C7',
    primarySoft: 'rgba(2, 132, 199, 0.12)',
  },
} as const;

export const Typography = {
  fontFamily: {
    sans: Platform.select({
      ios: 'system-ui',
      web: 'Inter, system-ui, -apple-system, sans-serif',
      default: 'sans-serif',
    }),
    mono: Platform.select({
      ios: 'ui-monospace',
      web: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      default: 'monospace',
    }),
  },
  size: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 18,
    xl: 22,
    display: 28,
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;
