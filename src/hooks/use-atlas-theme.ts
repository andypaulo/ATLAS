import { useColorScheme } from 'react-native';

import { useAtlasStore } from '@/stores/useAtlasStore';
import { DarkPalette, LightPalette, type AtlasPalette, type ThemeMode } from '@/styles/tokens';

/**
 * Resolve o tema efetivo do ATLAS:
 * respeita automaticamente a preferência do sistema/navegador (prefers-color-scheme),
 * permitindo troca manual pelo botão de lua no cabeçalho.
 */
export function useAtlasTheme(): {
  mode: ThemeMode;
  isDark: boolean;
  palette: AtlasPalette;
  toggleTheme: () => void;
} {
  const systemScheme = useColorScheme();
  const themeOverride = useAtlasStore((s) => s.themeOverride);
  const setThemeOverride = useAtlasStore((s) => s.setThemeOverride);

  const systemMode: ThemeMode = systemScheme === 'dark' ? 'dark' : 'light';
  const mode: ThemeMode = themeOverride ?? systemMode;
  const isDark = mode === 'dark';

  return {
    mode,
    isDark,
    palette: isDark ? DarkPalette : LightPalette,
    toggleTheme: () => setThemeOverride(isDark ? 'light' : 'dark'),
  };
}
