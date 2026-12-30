import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type PressableProps, type ViewStyle } from 'react-native';

import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Radii } from '@/styles/tokens';

interface IconButtonProps extends Omit<PressableProps, 'style'> {
  children: ReactNode;
  active?: boolean;
  style?: ViewStyle;
}

/** Botão compacto com feedback tátil para controles de mapa e navegação. */
export function IconButton({ children, active = false, style, ...rest }: IconButtonProps) {
  const { palette } = useAtlasTheme();

  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: active ? palette.accent.primarySoft : palette.surface.panel,
          borderColor: active ? palette.accent.primary : palette.surface.border,
        },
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
    borderWidth: 1,
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.96 }],
  },
});
