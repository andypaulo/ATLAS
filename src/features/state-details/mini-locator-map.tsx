import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { BRAZIL_VIEWBOX, getProjectedBrazilStates } from '@/features/geography/brazil-projection';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Radii } from '@/styles/tokens';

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
  const { palette } = useAtlasTheme();

  return (
    <View
      style={[
        styles.frame,
        {
          backgroundColor: palette.ocean.base,
          borderColor: palette.surface.border,
        },
      ]}
    >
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
            ? palette.accent.primary
            : isSameRegion
              ? palette.surface.miniRegion
              : palette.surface.miniBase;

          return (
            <Path
              key={t.id}
              d={t.d}
              fill={fill}
              stroke={palette.territory.halo}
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
    borderWidth: 1,
    padding: 4,
  },
});
