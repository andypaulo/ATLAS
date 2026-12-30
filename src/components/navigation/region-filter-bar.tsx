import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SurfacePanel } from '@/components/ui/surface-panel';
import { BRAZIL_REGIONS } from '@/data/regions/brazil-regions';
import { CONTINENT_SCALE_THRESHOLD } from '@/features/geography/screen-anchor';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Radii, Spacing, Typography } from '@/styles/tokens';

/**
 * Barra compacta para navegação entre as 5 regiões do Brasil.
 * Permite destacar uma região inteira ou voltar para a visão completa.
 */
export function RegionFilterBar() {
  const activeRegionId = useAtlasStore((s) => s.activeRegionId);
  const selectedStateId = useAtlasStore((s) => s.selectedStateId);
  const cameraScale = useAtlasStore((s) => s.camera.scale);
  const selectRegion = useAtlasStore((s) => s.selectRegion);
  const { palette } = useAtlasTheme();

  // Na escala continental (América do Sul), oculta o filtro regional do Brasil
  if (!selectedStateId && cameraScale < CONTINENT_SCALE_THRESHOLD) {
    return null;
  }

  return (
    <SurfacePanel muted style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: activeRegionId === null }}
          onPress={() => selectRegion(null)}
          style={[
            styles.chip,
            activeRegionId === null && { backgroundColor: palette.surface.chipActiveBg },
          ]}
        >
          <Text
            style={[
              styles.label,
              {
                color:
                  activeRegionId === null
                    ? palette.surface.chipActiveText
                    : palette.text.secondary,
              },
            ]}
          >
            Brasil
          </Text>
        </Pressable>

        {BRAZIL_REGIONS.map((region) => {
          const isActive = activeRegionId === region.id;
          const dotColor = palette.regions[region.id].fill;
          return (
            <Pressable
              key={region.id}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              onPress={() => selectRegion(isActive ? null : region.id)}
              style={[
                styles.chip,
                isActive && { backgroundColor: palette.surface.chipActiveBg },
              ]}
            >
              <View
                style={[
                  styles.dot,
                  { backgroundColor: dotColor, borderColor: palette.surface.border },
                ]}
              />
              <Text
                style={[
                  styles.label,
                  { color: isActive ? palette.surface.chipActiveText : palette.text.secondary },
                ]}
              >
                {region.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </SurfacePanel>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.xs,
    paddingVertical: Spacing.xs,
    maxWidth: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
  },
  label: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '600',
  },
});
