import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Radii } from '@/styles/tokens';

interface SurfacePanelProps extends ViewProps {
  children: ReactNode;
  muted?: boolean;
}

/** Painel translúcido leve para overlays do mapa (cabeçalho, busca, detalhes). */
export function SurfacePanel({ children, muted = false, style, ...rest }: SurfacePanelProps) {
  const { palette, isDark } = useAtlasTheme();

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: muted ? palette.surface.panelMuted : palette.surface.panel,
          borderColor: palette.surface.border,
          shadowColor: isDark ? '#000000' : '#0F172A',
          shadowOpacity: isDark ? 0.35 : 0.08,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
});
