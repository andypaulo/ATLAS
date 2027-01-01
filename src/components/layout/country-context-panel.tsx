import {
  ArrowLeft,
  ChevronsDown,
  Info,
  MapPin,
  Sparkles,
  Users,
  X,
} from 'lucide-react-native';
import { useMemo, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Animated from 'react-native-reanimated';

import { getFadeExiting, getPanelEntering } from '@/animations/presets';
import { useReducedMotionPreference } from '@/animations/tokens';
import { IconButton } from '@/components/ui/icon-button';
import { SurfacePanel } from '@/components/ui/surface-panel';
import {
  getDivisionFlagUrl,
  getParaguayAbbreviation,
} from '@/data/countries/division-display';
import { PARAGUAY_DIVISIONS } from '@/data/countries/pry/divisions';
import {
  URUGUAY_CONTESTED_FEATURE_NOTE,
  URUGUAY_DIVISIONS,
} from '@/data/countries/ury/divisions';
import { ParaguayDivisionsMap } from '@/features/atlas/paraguay-divisions-map';
import { UruguayDivisionsMap } from '@/features/atlas/uruguay-divisions-map';
import { getInPlaceParaguayDivisions } from '@/features/geography/paraguay-projection';
import { computePanelAnchor } from '@/features/geography/screen-anchor';
import { getInPlaceUruguayDivisions } from '@/features/geography/uruguay-projection';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Radii, Spacing, Typography } from '@/styles/tokens';
import { formatAreaKm2, formatDensity, formatPopulation } from '@/utils/format';

const WIDE_BREAKPOINT = 900;
const ANCHORED_PANEL_WIDTH = 340;

interface ScrollMetrics {
  offsetY: number;
  layoutHeight: number;
  contentHeight: number;
}

const INITIAL_SCROLL: ScrollMetrics = {
  offsetY: 0,
  layoutHeight: 0,
  contentHeight: 0,
};

/**
 * Modal contextual padronizado para divisões administrativas da Fase 2 (ex.: departamentos do Uruguai).
 * Segue exatamente o mesmo contrato visual do `ContextPanel` do Brasil:
 * - Desktop: ancorado ao lado do território selecionado, seta indicadora, barra de rolagem fina,
 *   gradiente inferior, "Role para descobrir mais" e indicador de progresso.
 * - Mobile: bottom sheet compacto expansível por toque.
 *
 * O `ContextPanel` do Brasil permanece 100% intacto e separado.
 */
export function CountryContextPanel() {
  const { width, height } = useWindowDimensions();
  const isWide = width >= WIDE_BREAKPOINT;
  const { palette } = useAtlasTheme();
  const reducedMotion = useReducedMotionPreference();

  const selectedCountryEntityId = useAtlasStore((s) => s.selectedCountryEntityId);
  const selectedDivisionId = useAtlasStore((s) => s.selectedDivisionId);
  const camera = useAtlasStore((s) => s.camera);
  const selectDivision = useAtlasStore((s) => s.selectDivision);
  const openCountryExperience = useAtlasStore((s) => s.openCountryExperience);

  const [expanded, setExpanded] = useState(false);
  const [scroll, setScroll] = useState<ScrollMetrics>(INITIAL_SCROLL);

  const isUruguay = selectedCountryEntityId === 'country:ury';
  const isParaguay = selectedCountryEntityId === 'country:pry';

  const division = useMemo(() => {
    if (isUruguay) return URUGUAY_DIVISIONS.find((d) => d.id === selectedDivisionId) ?? null;
    if (isParaguay) return PARAGUAY_DIVISIONS.find((d) => d.id === selectedDivisionId) ?? null;
    return null;
  }, [isParaguay, isUruguay, selectedDivisionId]);

  const projectedDivision = useMemo(() => {
    if (isUruguay) {
      return getInPlaceUruguayDivisions().find((d) => d.id === selectedDivisionId) ?? null;
    }
    if (isParaguay) {
      return getInPlaceParaguayDivisions().find((d) => d.id === selectedDivisionId) ?? null;
    }
    return null;
  }, [isParaguay, isUruguay, selectedDivisionId]);

  // Só aparece quando uma divisão administrativa está selecionada.
  // A visão de país inteiro usa o `CountryExperienceShell`.
  if ((!isUruguay && !isParaguay) || !division) return null;

  const countryLabel = isParaguay ? 'PARAGUAI' : 'URUGUAI';
  const countryEntityId = isParaguay ? 'country:pry' : 'country:ury';

  const panelHeight = isWide ? Math.min(height - 170, 520) : expanded ? Math.min(height * 0.62, 460) : 216;
  const anchor =
    isWide && projectedDivision
      ? computePanelAnchor(
          // Aproxima um bounds pequeno centrado no centróide do departamento
          {
            x: projectedDivision.centroid[0] - 8,
            y: projectedDivision.centroid[1] - 8,
            width: 16,
            height: 16,
          },
          projectedDivision.centroid,
          { width, height },
          camera,
          ANCHORED_PANEL_WIDTH,
          panelHeight,
        )
      : null;

  const maxScroll = Math.max(0, scroll.contentHeight - scroll.layoutHeight);
  const canScroll = maxScroll > 8;
  const progress = canScroll ? Math.min(1, Math.max(0, scroll.offsetY / maxScroll)) : 1;
  const showHint = canScroll && scroll.offsetY < 16;

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScroll({
      offsetY: e.nativeEvent.contentOffset.y,
      layoutHeight: e.nativeEvent.layoutMeasurement.height,
      contentHeight: e.nativeEvent.contentSize.height,
    });
  };

  const handleLayout = (e: LayoutChangeEvent) => {
    const h = e.nativeEvent.layout.height;
    setScroll((prev) => ({ ...prev, layoutHeight: h }));
  };

  const monogram = isParaguay
    ? getParaguayAbbreviation(division.officialCode)
    : division.officialCode.replace('UY-', '');
  const flagUrl = getDivisionFlagUrl(division.id, countryEntityId);

  return (
    <Animated.View
      key={division.id}
      entering={getPanelEntering(reducedMotion)}
      exiting={getFadeExiting(reducedMotion)}
      style={[
        isWide ? styles.anchoredWrap : styles.mobileWrap,
        isWide && anchor
          ? { left: anchor.left, top: anchor.top, width: ANCHORED_PANEL_WIDTH, maxHeight: panelHeight }
          : { maxHeight: panelHeight },
      ]}
    >
      {isWide && anchor && (
        <View
          pointerEvents="none"
          style={[
            styles.pointer,
            anchor.side === 'right' ? styles.pointerLeft : styles.pointerRight,
            {
              top: anchor.pointerTop,
              backgroundColor: palette.surface.panel,
              borderColor: palette.surface.border,
            },
          ]}
        />
      )}

      <SurfacePanel style={styles.panel}>
        {!isWide && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={expanded ? 'Recolher painel' : 'Expandir painel'}
            onPress={() => setExpanded((prev) => !prev)}
            style={styles.handleWrap}
          >
            <View style={[styles.handle, { backgroundColor: palette.surface.handle }]} />
          </Pressable>
        )}

        {/* Cabeçalho fixo (padrão visual dos estados brasileiros) */}
        <View style={[styles.header, { borderBottomColor: palette.surface.border }]}>
          <View
            style={[
              styles.flagBadge,
              {
                backgroundColor: palette.accent.primarySoft,
                borderColor: palette.surface.border,
                overflow: 'hidden',
              },
            ]}
          >
            {flagUrl ? (
              <Image
                source={{ uri: flagUrl }}
                resizeMode="cover"
                style={styles.flagImg}
                accessibilityLabel={`Bandeira de ${countryLabel}`}
              />
            ) : (
              <Text style={[styles.monogramText, { color: palette.accent.primary }]}>
                {monogram}
              </Text>
            )}
          </View>
          <View style={styles.titleBlock}>
            <Text style={[styles.eyebrow, { color: palette.accent.primary }]}>
              {countryLabel} · {monogram}
            </Text>
            <Text style={[styles.title, { color: palette.text.primary }]} numberOfLines={1}>
              {division.name}
            </Text>
            <Text style={[styles.subtitle, { color: palette.text.secondary }]} numberOfLines={1}>
              {division.nomenclature.charAt(0).toUpperCase() + division.nomenclature.slice(1)} · Capital: {division.capital ?? '—'}
            </Text>
          </View>
          <IconButton
            accessibilityLabel={`Abrir Country Experience de ${countryLabel}`}
            onPress={() => {
              selectDivision(null);
              openCountryExperience(countryEntityId);
            }}
          >
            <ArrowLeft size={15} color={palette.text.secondary} />
          </IconButton>
          <IconButton
            accessibilityLabel="Fechar detalhes do departamento"
            onPress={() => selectDivision(null)}
          >
            <X size={16} color={palette.text.secondary} />
          </IconButton>
        </View>

        {/* Corpo rolável */}
        <View style={styles.bodyWrap}>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator
            scrollEventThrottle={16}
            onScroll={handleScroll}
            onLayout={handleLayout}
            onContentSizeChange={(_w, h) => setScroll((prev) => ({ ...prev, contentHeight: h }))}
          >
            <View style={styles.statsGrid}>
              <View style={[styles.statCard, { backgroundColor: palette.surface.pill }]}>
                <Users size={12} color={palette.text.muted} />
                <Text style={[styles.statLabel, { color: palette.text.muted }]}>
                  População ({division.population?.referenceYear})
                </Text>
                <Text style={[styles.statValue, { color: palette.text.primary }]}>
                  {division.population ? formatPopulation(division.population.value) : '—'}
                </Text>
              </View>
              <View style={[styles.statCard, { backgroundColor: palette.surface.pill }]}>
                <MapPin size={12} color={palette.text.muted} />
                <Text style={[styles.statLabel, { color: palette.text.muted }]}>Área</Text>
                <Text style={[styles.statValue, { color: palette.text.primary }]}>
                  {division.areaKm2 ? formatAreaKm2(division.areaKm2) : '—'}
                </Text>
              </View>
              <View style={[styles.statCardWide, { backgroundColor: palette.surface.pill }]}>
                <Text style={[styles.statLabel, { color: palette.text.muted }]}>Densidade</Text>
                <Text style={[styles.statValue, { color: palette.text.primary }]}>
                  {division.population && division.areaKm2
                    ? formatDensity(division.population.value, division.areaKm2)
                    : '—'}
                </Text>
              </View>
            </View>

            <View style={styles.textBlock}>
              <Text style={[styles.blockTitle, { color: palette.text.primary }]}>
                Panorama regional
              </Text>
              <Text style={[styles.body, { color: palette.text.secondary }]}>
                {division.regionalSummary}
              </Text>
            </View>

            <View style={styles.textBlock}>
              <View style={styles.titleRow}>
                <Sparkles size={13} color={palette.accent.primary} />
                <Text style={[styles.blockTitle, { color: palette.text.primary }]}>
                  Curiosidades
                </Text>
              </View>
              {division.curiosities.map((item, idx) => (
                <View key={idx} style={styles.bulletRow}>
                  <Info size={12} color={palette.accent.primary} style={styles.bulletIcon} />
                  <Text style={[styles.body, styles.bulletText, { color: palette.text.secondary }]}>
                    {item}
                  </Text>
                </View>
              ))}
            </View>

            {division.officialCode === URUGUAY_CONTESTED_FEATURE_NOTE.shapeISO && (
              <View
                style={[
                  styles.noteCard,
                  { backgroundColor: palette.surface.pill, borderColor: palette.surface.border },
                ]}
              >
                <Text style={[styles.noteTitle, { color: palette.text.primary }]}>
                  Nota cartográfica — {URUGUAY_CONTESTED_FEATURE_NOTE.shapeName}
                </Text>
                <Text style={[styles.noteBody, { color: palette.text.secondary }]}>
                  {URUGUAY_CONTESTED_FEATURE_NOTE.note}
                </Text>
              </View>
            )}

            {isUruguay && (
              <UruguayDivisionsMap
                selectedDivisionId={division.id}
                onSelectDivision={selectDivision}
              />
            )}
            {isParaguay && (
              <ParaguayDivisionsMap
                selectedDivisionId={division.id}
                onSelectDivision={selectDivision}
              />
            )}
          </ScrollView>

          {/* Gradiente inferior + indicação "Role para descobrir mais" + barra de progresso */}
          {canScroll && (
            <View
              pointerEvents="none"
              style={[
                styles.bottomHint,
                Platform.OS === 'web'
                  ? ({
                      backgroundImage: `linear-gradient(to bottom, rgba(${palette.surface.fadeRgb},0), rgba(${palette.surface.fadeRgb},0.94) 55%)`,
                    } as Record<string, unknown>)
                  : null,
              ]}
            >
              {showHint && (
                <View style={styles.hintRow}>
                  <ChevronsDown size={13} color={palette.accent.primary} />
                  <Text style={[styles.hintText, { color: palette.text.secondary }]}>
                    Role para descobrir mais
                  </Text>
                </View>
              )}
              <View style={[styles.track, { backgroundColor: palette.surface.track }]}>
                <View
                  style={[
                    styles.trackFill,
                    {
                      backgroundColor: palette.accent.primary,
                      width: `${Math.max(12, Math.round(progress * 100))}%`,
                    },
                  ]}
                />
              </View>
            </View>
          )}
        </View>
      </SurfacePanel>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  anchoredWrap: {
    position: 'absolute',
    zIndex: 25,
  },
  mobileWrap: {
    width: '100%',
    alignSelf: 'center',
    zIndex: 25,
  },
  pointer: {
    position: 'absolute',
    width: 12,
    height: 12,
    transform: [{ rotate: '45deg' }],
    borderWidth: 1,
    zIndex: 1,
  },
  pointerLeft: {
    left: -6,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  pointerRight: {
    right: -6,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  panel: {
    overflow: 'hidden',
    maxHeight: '100%',
  },
  handleWrap: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 4,
  },
  handle: {
    width: 38,
    height: 4,
    borderRadius: 99,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderBottomWidth: 1,
  },
  flagBadge: {
    width: 40,
    height: 28,
    borderRadius: Radii.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flagImg: {
    width: '100%',
    height: '100%',
  },
  monogramText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  titleBlock: {
    flex: 1,
    minWidth: 0,
  },
  eyebrow: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  title: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.md,
    fontWeight: '800',
  },
  subtitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
  },
  bodyWrap: {
    position: 'relative',
    flexShrink: 1,
  },
  scroll: {
    flexGrow: 0,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: 44,
    gap: Spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  statCard: {
    flexBasis: '48%',
    flexGrow: 1,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radii.sm,
    gap: 2,
  },
  statCardWide: {
    flexBasis: '100%',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radii.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
  },
  statValue: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs + 1,
    fontWeight: '700',
  },
  textBlock: {
    gap: 5,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  blockTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  body: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 12.5,
    lineHeight: 18,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  bulletIcon: {
    marginTop: 3,
  },
  bulletText: {
    flex: 1,
  },
  noteCard: {
    padding: Spacing.sm,
    borderRadius: Radii.sm,
    borderWidth: 1,
    gap: 4,
  },
  noteTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  noteBody: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    lineHeight: 16,
  },
  bottomHint: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 18,
    paddingHorizontal: Spacing.md,
    paddingBottom: 8,
    gap: 5,
  },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  hintText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10.5,
    fontWeight: '700',
  },
  track: {
    height: 3,
    borderRadius: 99,
    overflow: 'hidden',
  },
  trackFill: {
    height: '100%',
    borderRadius: 99,
  },
});
