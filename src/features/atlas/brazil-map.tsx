import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import {
  BRAZIL_VIEWBOX,
  getProjectedBrazilStates,
  type ProjectedTerritory,
} from '@/features/geography/brazil-projection';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Palette } from '@/styles/tokens';

/** Rótulos de capitais/estados muito pequenos recebem deslocamento ou fonte menor. */
const SMALL_LABEL_IDS = new Set(['53', '28', '27', '24', '25', '33', '32']);

function getTerritoryFill(territory: ProjectedTerritory, isSelected: boolean): string {
  const regionPalette = Palette.regions[territory.meta.regionId];
  return isSelected ? regionPalette.hover : regionPalette.fill;
}

/**
 * Motor cartográfico do Brasil (Fase 2).
 * Renderiza os 27 territórios oficiais do IBGE como paths SVG independentes
 * sobre fundo oceânico batimétrico claro.
 */
export function BrazilMap() {
  const territories = useMemo(() => getProjectedBrazilStates(), []);
  const selectedStateId = useAtlasStore((s) => s.selectedStateId);
  const selectState = useAtlasStore((s) => s.selectState);

  return (
    <View style={styles.container}>
      <Svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${BRAZIL_VIEWBOX.width} ${BRAZIL_VIEWBOX.height}`}
        preserveAspectRatio="xMidYMid meet"
        accessibilityLabel="Mapa interativo do Brasil com 27 unidades federativas"
      >
        {/* Oceano batimétrico suave (inspirado na referência editorial) */}
        <Rect
          x={0}
          y={0}
          width={BRAZIL_VIEWBOX.width}
          height={BRAZIL_VIEWBOX.height}
          fill={Palette.ocean.base}
        />
        <Ellipse cx={610} cy={430} rx={420} ry={340} fill={Palette.ocean.shelf} opacity={0.45} />
        <Ellipse cx={770} cy={520} rx={280} ry={220} fill={Palette.ocean.deep} opacity={0.35} />
        <Ellipse cx={240} cy={690} rx={220} ry={120} fill={Palette.ocean.shelf} opacity={0.35} />

        {/* Rótulo oceânico */}
        <SvgText
          x={745}
          y={590}
          fill={Palette.ocean.label}
          fontSize={16}
          fontWeight="600"
          letterSpacing={4}
          textAnchor="middle"
          opacity={0.75}
        >
          OCEANO
        </SvgText>
        <SvgText
          x={745}
          y={612}
          fill={Palette.ocean.label}
          fontSize={16}
          fontWeight="600"
          letterSpacing={4}
          textAnchor="middle"
          opacity={0.75}
        >
          ATLÂNTICO
        </SvgText>

        {/* 27 territórios independentes */}
        <G>
          {territories.map((territory) => {
            const isSelected = selectedStateId === territory.id;
            return (
              <Path
                key={territory.id}
                d={territory.d}
                fill={getTerritoryFill(territory, isSelected)}
                stroke={isSelected ? Palette.territory.borderSelected : Palette.territory.border}
                strokeWidth={isSelected ? 2 : 1.5}
                strokeLinejoin="round"
                onPress={() => selectState(territory.id)}
              />
            );
          })}
        </G>

        {/* Siglas das UFs posicionadas nos centróides projetados */}
        <G pointerEvents="none">
          {territories.map((territory) => {
            const [cx, cy] = territory.centroid;
            const isSmall = SMALL_LABEL_IDS.has(territory.id);
            const isSelected = selectedStateId === territory.id;

            return (
              <SvgText
                key={`label-${territory.id}`}
                x={cx}
                y={cy + 3.5}
                fill={isSelected ? Palette.text.primary : Palette.text.secondary}
                fontSize={isSmall ? 8.5 : 11}
                fontWeight={isSelected ? '700' : '600'}
                textAnchor="middle"
                letterSpacing={0.6}
              >
                {territory.meta.abbreviation}
              </SvgText>
            );
          })}
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ocean.base,
  },
});
