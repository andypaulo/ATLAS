import { Minus, Plus, RotateCcw } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Palette, Radii, Spacing, Typography } from '@/styles/tokens';

/** Controles inferiores compactos de zoom e reset de câmera. */
export function BottomControls() {
  const scale = useAtlasStore((s) => s.camera.scale);
  const zoomBy = useAtlasStore((s) => s.zoomBy);
  const resetCamera = useAtlasStore((s) => s.resetCamera);

  return (
    <View style={styles.container}>
      <IconButton accessibilityLabel="Aproximar mapa" onPress={() => zoomBy(1.25)}>
        <Plus size={16} color={Palette.text.primary} />
      </IconButton>

      <View style={styles.zoomBadge}>
        <Text style={styles.zoomText}>{Math.round(scale * 100)}%</Text>
      </View>

      <IconButton accessibilityLabel="Afastar mapa" onPress={() => zoomBy(0.8)}>
        <Minus size={16} color={Palette.text.primary} />
      </IconButton>

      <IconButton accessibilityLabel="Resetar câmera" onPress={resetCamera}>
        <RotateCcw size={15} color={Palette.text.secondary} />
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
    backgroundColor: Palette.surface.panel,
    borderWidth: 1,
    borderColor: Palette.surface.border,
    justifyContent: 'center',
  },
  zoomText: {
    fontFamily: Typography.fontFamily.mono,
    fontSize: Typography.size.xs,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
    color: Palette.text.secondary,
  },
});
