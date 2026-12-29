import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type PressableProps, type ViewStyle } from 'react-native';

import { Palette, Radii } from '@/styles/tokens';

interface IconButtonProps extends Omit<PressableProps, 'style'> {
  children: ReactNode;
  active?: boolean;
  style?: ViewStyle;
}

/** Botão compacto com feedback tátil para controles de mapa e navegação. */
export function IconButton({ children, active = false, style, ...rest }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        active && styles.active,
        pressed && styles.pressed,
        style,
      ]}
      {...rest}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 38,
    height: 38,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.surface.panel,
    borderWidth: 1,
    borderColor: Palette.surface.border,
  },
  active: {
    backgroundColor: Palette.accent.primarySoft,
    borderColor: Palette.accent.primary,
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.96 }],
  },
});
