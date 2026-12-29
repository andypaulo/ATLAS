import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { BRAZIL_VIEWBOX, getProjectedBrazilStates } from '@/features/geography/brazil-projection';
import { Palette, Radii } from '@/styles/tokens';

interface MiniLocatorMapProps {
  selectedId: string;
  regionId: string;
}

/**
 * Mini mapa de localização do estado no território brasileiro.
 * Reutiliza os paths projetados e memoizados do motor cartográfico.
 */
export function MiniLocatorMap({ selectedId, regionId }: MiniLocatorMapProps) {
  const territories = useMemo(() => getProjectedBrazilStates(), []);

  return (
    <View style={styles.frame}>
      <Svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${BRAZIL_VIEWBOX.width} ${BRAZIL_VIEWBOX.height}`}
        preserveAspectRatio="xMidYMid meet"
        accessibilityLabel="Localização do estado no mapa do Brasil"
      >
        {territories.map((t) => {
          const isSelected = t.id === selectedId;
          const isSameRegion = t.meta.regionId === regionId;
          const fill = isSelected
            ? Palette.accent.primary
            : isSameRegion
              ? '#CBD5E1'
              : '#E2E8F0';

          return (
            <Path
              key={t.id}
              d={t.d}
              fill={fill}
              stroke="#FFFFFF"
              strokeWidth={isSelected ? 4 : 2}
              strokeLinejoin="round"
            />
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: 84,
    height: 76,
    borderRadius: Radii.md,
    backgroundColor: Palette.ocean.base,
    borderWidth: 1,
    borderColor: Palette.surface.border,
    padding: 4,
  },
});
