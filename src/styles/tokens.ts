/**
 * Tokens visuais do ATLAS — calibrados pela referência cartográfica editorial.
 * Oceano batimétrico claro, territórios limpos com bordas brancas nítidas e bandeiras apenas na seleção.
 */

import { Platform } from 'react-native';

export const LightPalette = {
  ocean: {
    base: '#DDF2FA',
    shelf: '#C3E8F7',
    deep: '#B2DFF2',
    label: '#5E8499',
  },
  territory: {
    border: '#334155',
    borderHover: '#0F172A',
    borderSelected: '#0F172A',
    halo: '#FFFFFF',
    default: '#EEF2F6',
  },
  neighbor: {
    fill: '#DCE5EE',
    hover: '#CFDBE8',
    border: '#FFFFFF',
    label: '#64748B',
  },
  regions: {
    norte: { fill: '#B8E0C8', hover: '#95D1AE' },
    nordeste: { fill: '#F4CEB3', hover: '#ECB690' },
    'centro-oeste': { fill: '#F2E7A8', hover: '#E8D87F' },
    sudeste: { fill: '#C2D8F2', hover: '#9EC1EB' },
    sul: { fill: '#D5CBE8', hover: '#BDB0DB' },
  },
  surface: {
    panel: 'rgba(255, 255, 255, 0.94)',
    panelMuted: 'rgba(248, 250, 252, 0.9)',
    border: 'rgba(15, 23, 42, 0.08)',
    pill: '#F1F5F9',
    fadeRgb: '255,255,255',
    tooltipBg: 'rgba(15, 23, 42, 0.88)',
    handle: 'rgba(15, 23, 42, 0.22)',
    track: 'rgba(15, 23, 42, 0.1)',
    chipActiveBg: '#0F172A',
    chipActiveText: '#FFFFFF',
    miniBase: '#E2E8F0',
    miniRegion: '#CBD5E1',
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
    gold: '#FBBF24',
  },
} as const;

export const DarkPalette = {
  ocean: {
    base: '#0B1624',
    shelf: '#102236',
    deep: '#07101A',
    label: '#4C718F',
  },
  territory: {
    border: '#0B1624',
    borderHover: '#93C5FD',
    borderSelected: '#F8FAFC',
    halo: '#0B1624',
    default: '#1E293B',
  },
  neighbor: {
    fill: '#182536',
    hover: '#1F3046',
    border: '#0B1624',
    label: '#64748B',
  },
  regions: {
    norte: { fill: '#2B5B4A', hover: '#37735E' },
    nordeste: { fill: '#7A4F3B', hover: '#946149' },
    'centro-oeste': { fill: '#6E6334', hover: '#877A40' },
    sudeste: { fill: '#355075', hover: '#446593' },
    sul: { fill: '#4E436E', hover: '#625489' },
  },
  surface: {
    panel: 'rgba(15, 23, 42, 0.92)',
    panelMuted: 'rgba(15, 23, 42, 0.84)',
    border: 'rgba(148, 163, 184, 0.18)',
    pill: 'rgba(30, 41, 59, 0.92)',
    fadeRgb: '15,23,42',
    tooltipBg: 'rgba(2, 6, 23, 0.94)',
    handle: 'rgba(148, 163, 184, 0.35)',
    track: 'rgba(148, 163, 184, 0.2)',
    chipActiveBg: '#E2E8F0',
    chipActiveText: '#0F172A',
    miniBase: '#1E293B',
    miniRegion: '#334155',
  },
  text: {
    primary: '#F1F5F9',
    secondary: '#CBD5E1',
    muted: '#94A3B8',
    inverse: '#FFFFFF',
  },
  accent: {
    primary: '#38BDF8',
    primarySoft: 'rgba(56, 189, 248, 0.16)',
    gold: '#FBBF24',
  },
} as const;

export type ThemeMode = 'light' | 'dark';
export type AtlasPalette = typeof LightPalette | typeof DarkPalette;

/** Alias padrão mantido para compatibilidade. */
export const Palette = LightPalette;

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
