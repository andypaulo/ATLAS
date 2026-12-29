import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SurfacePanel } from '@/components/ui/surface-panel';
import { BRAZIL_REGIONS } from '@/data/regions/brazil-regions';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Palette, Radii, Spacing, Typography } from '@/styles/tokens';

/**
 * Barra compacta para navegação entre as 5 regiões do Brasil.
 * Permite destacar uma região inteira ou voltar para a visão completa.
 */
export function RegionFilterBar() {
  const activeRegionId = useAtlasStore((s) => s.activeRegionId);
  const selectRegion = useAtlasStore((s) => s.selectRegion);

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
          style={[styles.chip, activeRegionId === null && styles.chipActive]}
        >
          <Text style={[styles.label, activeRegionId === null && styles.labelActive]}>
            Brasil
          </Text>
        </Pressable>

        {BRAZIL_REGIONS.map((region) => {
          const isActive = activeRegionId === region.id;
          return (
            <Pressable
              key={region.id}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              onPress={() => selectRegion(isActive ? null : region.id)}
              style={[styles.chip, isActive && styles.chipActive]}
            >
              <View style={[styles.dot, { backgroundColor: region.hoverColor }]} />
              <Text style={[styles.label, isActive && styles.labelActive]}>{region.name}</Text>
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
  chipActive: {
    backgroundColor: Palette.text.primary,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.15)',
  },
  label: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '600',
    color: Palette.text.secondary,
  },
  labelActive: {
    color: Palette.text.inverse,
  },
});
