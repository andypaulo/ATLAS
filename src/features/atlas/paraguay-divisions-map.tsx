import { useMemo, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G, Path, Text as SvgText } from 'react-native-svg';

import { getParaguayAbbreviation } from '@/data/countries/division-display';
import {
  getProjectedParaguayDivisions,
  PARAGUAY_VIEWBOX,
} from '@/features/geography/paraguay-projection';
import type { ProjectedAdminDivision } from '@/features/geography/uruguay-projection';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Radii, Spacing, Typography } from '@/styles/tokens';

interface ParaguayDivisionsMapProps {
  selectedDivisionId: string | null;
  onSelectDivision: (divisionId: string) => void;
}

const REGION_KEYS = ['norte', 'nordeste', 'centro-oeste', 'sudeste', 'sul'] as const;

function getDivisionFill(
  code: string,
  palette: ReturnType<typeof useAtlasTheme>['palette'],
  isActive: boolean,
): string {
  const hash = code.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const key = REGION_KEYS[hash % REGION_KEYS.length];
  return isActive ? palette.regions[key].hover : palette.regions[key].fill;
}

/**
 * Mini-mapa interativo das 18 divisões do Paraguai (17 departamentos + Assunção)
 * dentro do modal contextual, seguindo o mesmo padrão do Uruguai.
 */
export function ParaguayDivisionsMap({
  selectedDivisionId,
  onSelectDivision,
}: ParaguayDivisionsMapProps) {
  const { palette } = useAtlasTheme();
  const divisions = useMemo(() => getProjectedParaguayDivisions(), []);
  const [hovered, setHovered] = useState<ProjectedAdminDivision | null>(null);

  return (
    <View
      style={[
        styles.wrap,
        { backgroundColor: palette.ocean.base, borderColor: palette.surface.border },
      ]}
    >
      <Svg
        width="100%"
        height={230}
        viewBox={`0 0 ${PARAGUAY_VIEWBOX.width} ${PARAGUAY_VIEWBOX.height}`}
        preserveAspectRatio="xMidYMid meet"
        accessibilityLabel="Mapa interativo dos 17 departamentos e Assunção do Paraguai"
      >
        <G>
          {divisions.map((div) => {
            const isSelected = selectedDivisionId === div.id;
            const isHovered = hovered?.id === div.id;
            const webProps =
              Platform.OS === 'web'
                ? ({
                    onPointerEnter: () => setHovered(div),
                    onPointerLeave: () => setHovered(null),
                    style: {
                      cursor: 'pointer',
                      transition: 'fill 160ms ease-out, fill-opacity 160ms ease-out',
                    },
                  } as Record<string, unknown>)
                : {};

            return (
              <Path
                key={div.id}
                d={div.d}
                fill={
                  isSelected
                    ? palette.accent.primary
                    : getDivisionFill(div.officialCode, palette, isHovered)
                }
                fillOpacity={selectedDivisionId && !isSelected ? 0.52 : 1}
                stroke={
                  isSelected
                    ? palette.territory.borderSelected
                    : isHovered
                      ? palette.territory.borderHover
                      : palette.territory.border
                }
                strokeWidth={isSelected ? 1.8 : isHovered ? 1.4 : 0.85}
                strokeLinejoin="round"
                onPress={() => onSelectDivision(div.id)}
                {...webProps}
              />
            );
          })}

          {/* Alvo ampliado para Assunção (menor unidade em área) */}
          {divisions
            .filter((d) => d.officialCode === 'PY-ASU')
            .map((asu) => (
              <Circle
                key="py-asu-hit-target"
                cx={asu.centroid[0]}
                cy={asu.centroid[1]}
                r={10}
                fill="transparent"
                onPress={() => onSelectDivision(asu.id)}
                {...(Platform.OS === 'web'
                  ? ({
                      onPointerEnter: () => setHovered(asu),
                      onPointerLeave: () => setHovered(null),
                      style: { cursor: 'pointer' },
                    } as Record<string, unknown>)
                  : {})}
              />
            ))}

          {/* Sigla do departamento em foco ou hover */}
          {divisions
            .filter((d) => d.id === selectedDivisionId || d.id === hovered?.id)
            .map((d) => (
              <G key={`lbl-py-${d.id}`} pointerEvents="none">
                <SvgText
                  x={d.centroid[0]}
                  y={d.centroid[1] + 3}
                  fill="none"
                  stroke={palette.territory.halo}
                  strokeWidth={3.2}
                  strokeLinejoin="round"
                  fontSize={9.5}
                  fontWeight="800"
                  textAnchor="middle"
                >
                  {getParaguayAbbreviation(d.officialCode)}
                </SvgText>
                <SvgText
                  x={d.centroid[0]}
                  y={d.centroid[1] + 3}
                  fill={palette.text.primary}
                  fontSize={9.5}
                  fontWeight="800"
                  textAnchor="middle"
                >
                  {getParaguayAbbreviation(d.officialCode)}
                </SvgText>
              </G>
            ))}
        </G>
      </Svg>

      <View style={styles.captionRow}>
        <Text style={[styles.caption, { color: palette.text.secondary }]} numberOfLines={1}>
          {hovered
            ? `${hovered.name} (${getParaguayAbbreviation(hovered.officialCode)})`
            : 'Toque em um departamento para explorar'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: Radii.md,
    borderWidth: 1,
    overflow: 'hidden',
    paddingTop: Spacing.xs,
  },
  captionRow: {
    paddingHorizontal: Spacing.sm,
    paddingBottom: Spacing.xs,
    alignItems: 'center',
  },
  caption: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '600',
  },
});
