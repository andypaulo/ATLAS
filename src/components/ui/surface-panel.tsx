import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { Palette, Radii } from '@/styles/tokens';

interface SurfacePanelProps extends ViewProps {
  children: ReactNode;
  muted?: boolean;
}

/** Painel translúcido leve para overlays do mapa (cabeçalho, busca, detalhes). */
export function SurfacePanel({ children, muted = false, style, ...rest }: SurfacePanelProps) {
  return (
    <View
      style={[
        styles.base,
        { backgroundColor: muted ? Palette.surface.panelMuted : Palette.surface.panel },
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
    borderColor: Palette.surface.border,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
});
