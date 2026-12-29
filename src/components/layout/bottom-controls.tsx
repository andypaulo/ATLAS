import { Minus, Plus, RotateCcw } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Radii, Spacing, Typography } from '@/styles/tokens';

/** Controles inferiores compactos de zoom e reset de câmera. */
export function BottomControls() {
  const scale = useAtlasStore((s) => s.camera.scale);
  const zoomBy = useAtlasStore((s) => s.zoomBy);
  const resetCamera = useAtlasStore((s) => s.resetCamera);
  const { palette } = useAtlasTheme();

  return (
    <View style={styles.container}>
      <IconButton accessibilityLabel="Aproximar mapa" onPress={() => zoomBy(1.25)}>
        <Plus size={16} color={palette.text.primary} />
      </IconButton>

      <View
        style={[
          styles.zoomBadge,
          {
            backgroundColor: palette.surface.panel,
            borderColor: palette.surface.border,
          },
        ]}
      >
        <Text style={[styles.zoomText, { color: palette.text.secondary }]}>
          {Math.round(scale * 100)}%
        </Text>
      </View>

      <IconButton accessibilityLabel="Afastar mapa" onPress={() => zoomBy(0.8)}>
        <Minus size={16} color={palette.text.primary} />
      </IconButton>

      <IconButton accessibilityLabel="Resetar câmera" onPress={resetCamera}>
        <RotateCcw size={15} color={palette.text.secondary} />
      </IconButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  zoomBadge: {
    paddingHorizontal: Spacing.sm,
    height: 38,
    borderRadius: Radii.md,
    borderWidth: 1,
    justifyContent: 'center',
  },
  zoomText: {
    fontFamily: Typography.fontFamily.mono,
    fontSize: Typography.size.xs,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
});
