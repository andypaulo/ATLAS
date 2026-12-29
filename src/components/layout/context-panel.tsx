import { ArrowLeft, Landmark, MapPin, Sparkles, Users, X } from 'lucide-react-native';
import { useMemo } from 'react';
import { Image, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';

import { getFadeExiting, getPanelEntering, getStaggeredItemEntering } from '@/animations/presets';
import { useReducedMotionPreference } from '@/animations/tokens';
import { IconButton } from '@/components/ui/icon-button';
import { SurfacePanel } from '@/components/ui/surface-panel';
import { BRAZIL_REGIONS } from '@/data/regions/brazil-regions';
import { BRAZIL_STATE_FLAGS } from '@/data/states/brazil-flags';
import { BRAZIL_STATES } from '@/data/states/brazil-states';
import { getProjectedBrazilStates } from '@/features/geography/brazil-projection';
import { computePanelAnchor } from '@/features/geography/screen-anchor';
import { MiniLocatorMap } from '@/features/state-details/mini-locator-map';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Palette, Radii, Spacing, Typography } from '@/styles/tokens';
import { formatAreaKm2, formatDensity, formatPopulation } from '@/utils/format';

const WIDE_BREAKPOINT = 900;
const ANCHORED_PANEL_WIDTH = 340;

/**
 * Painel contextual ancorado à direita do território selecionado (com inversão
 * automática para a esquerda quando próximo da borda leste), acompanhando zoom e pan.
 * Em telas estreitas (< 900px), atua como card compacto inferior.
 */
export function ContextPanel() {
  const { width, height } = useWindowDimensions();
  const isWide = width >= WIDE_BREAKPOINT;

  const selectedStateId = useAtlasStore((s) => s.selectedStateId);
  const camera = useAtlasStore((s) => s.camera);
  const historyLength = useAtlasStore((s) => s.history.length);
  const selectState = useAtlasStore((s) => s.selectState);
  const goBack = useAtlasStore((s) => s.goBack);
  const reducedMotion = useReducedMotionPreference();

  const territories = useMemo(() => getProjectedBrazilStates(), []);

  if (!selectedStateId) return null;
  const state = BRAZIL_STATES[selectedStateId];
  if (!state) return null;

  const region = BRAZIL_REGIONS.find((r) => r.id === state.regionId);
  const flagSource = BRAZIL_STATE_FLAGS[state.id];
  const territory = territories.find((t) => t.id === selectedStateId);
  const maxPanelHeight = Math.min(440, Math.max(280, height - 160));

  const anchor =
    isWide && territory
      ? computePanelAnchor(
          territory.bounds,
          territory.centroid,
          { width, height },
          camera,
          ANCHORED_PANEL_WIDTH,
          maxPanelHeight,
        )
      : null;

  return (
    <Animated.View
      key={state.id}
      entering={getPanelEntering(reducedMotion)}
      exiting={getFadeExiting(reducedMotion)}
      style={[
        styles.animatedWrap,
        anchor
          ? {
              position: 'absolute',
              left: anchor.left,
              top: anchor.top,
              width: ANCHORED_PANEL_WIDTH,
              maxHeight: maxPanelHeight,
            }
          : styles.compactWrap,
      ]}
    >
      <SurfacePanel style={[styles.panel, { maxHeight: maxPanelHeight }]}>
        {/* Seta visual vinculando o painel ao estado selecionado */}
        {anchor && (
          <View
            pointerEvents="none"
            style={[
              styles.pointer,
              { top: anchor.pointerTop },
              anchor.side === 'right' ? styles.pointerLeftEdge : styles.pointerRightEdge,
            ]}
          />
        )}
      {/* Cabeçalho fixo do painel */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.eyebrowRow}>
            <View
              style={[
                styles.regionDot,
                { backgroundColor: region?.hoverColor ?? Palette.accent.primary },
              ]}
            />
            <Text style={styles.eyebrow}>
              {(region?.name ?? state.regionId).toUpperCase()} · IBGE {state.id}
            </Text>
          </View>
          <Text style={styles.title}>
            {state.name} <Text style={styles.abbr}>({state.abbreviation})</Text>
          </Text>
        </View>

        <View style={styles.headerActions}>
          {historyLength > 1 && (
            <IconButton accessibilityLabel="Voltar para seleção anterior" onPress={goBack}>
              <ArrowLeft size={15} color={Palette.text.secondary} />
            </IconButton>
          )}
          <IconButton
            accessibilityLabel="Fechar painel de detalhes"
            onPress={() => selectState(null)}
          >
            <X size={16} color={Palette.text.secondary} />
          </IconButton>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Bandeira oficial + Mini mapa de localização */}
        <Animated.View
          entering={getStaggeredItemEntering(0, reducedMotion)}
          style={styles.visualRow}
        >
          {flagSource && (
            <View style={styles.flagFrame}>
              <Image source={flagSource} style={styles.flagImage} resizeMode="contain" />
            </View>
          )}
          <MiniLocatorMap selectedId={state.id} regionId={state.regionId} />
        </Animated.View>

        {/* Apresentação */}
        <Animated.Text
          entering={getStaggeredItemEntering(1, reducedMotion)}
          style={styles.description}
        >
          {state.description}
        </Animated.Text>

        {/* Indicadores geográficos (tabular-nums) */}
        <Animated.View
          entering={getStaggeredItemEntering(2, reducedMotion)}
          style={styles.statsGrid}
        >
          <View style={styles.statCard}>
            <View style={styles.statLabelRow}>
              <MapPin size={12} color={Palette.accent.primary} />
              <Text style={styles.statLabel}>Capital</Text>
            </View>
            <Text style={styles.statValue}>{state.capital}</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statLabelRow}>
              <Users size={12} color={Palette.accent.primary} />
              <Text style={styles.statLabel}>População ({state.population.referenceYear})</Text>
            </View>
            <Text style={[styles.statValue, styles.tabular]}>
              {formatPopulation(state.population.value)}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Área territorial</Text>
            <Text style={[styles.statValue, styles.tabular]}>{formatAreaKm2(state.area)}</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Densidade</Text>
            <Text style={[styles.statValue, styles.tabular]}>
              {formatDensity(state.population.value, state.area)}
            </Text>
          </View>
        </Animated.View>

        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Gentílico:</Text>
          <Text style={styles.metaValue}>{state.demonym}</Text>
        </View>

        {/* Curiosidades */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Sparkles size={13} color={Palette.accent.primary} />
            <Text style={styles.sectionTitle}>Curiosidades</Text>
          </View>
          {state.curiosities.map((item) => (
            <View key={item} style={styles.bulletRow}>
              <View style={styles.bullet} />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Cultura e história */}
        {state.culturalNotes && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Landmark size={13} color={Palette.accent.primary} />
              <Text style={styles.sectionTitle}>Cultura e história</Text>
            </View>
            <Text style={styles.bodyText}>{state.culturalNotes}</Text>
          </View>
        )}

        {/* Fonte oficial */}
        <Text style={styles.source}>
          Fonte: IBGE — Censo Demográfico {state.population.referenceYear} e Malhas Territoriais
        </Text>
      </ScrollView>
      </SurfacePanel>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  animatedWrap: {
    zIndex: 25,
  },
  compactWrap: {
    width: '100%',
    maxWidth: 368,
    alignSelf: 'center',
  },
  panel: {
    width: '100%',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  pointer: {
    position: 'absolute',
    width: 12,
    height: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderColor: Palette.surface.border,
    transform: [{ rotate: '45deg' }],
  },
  pointerLeftEdge: {
    left: -6,
    borderLeftWidth: 1,
    borderBottomWidth: 1,
  },
  pointerRightEdge: {
    right: -6,
    borderRightWidth: 1,
    borderTopWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  headerLeft: {
    flex: 1,
    gap: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  regionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.15)',
  },
  eyebrow: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: Palette.text.muted,
  },
  title: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xl,
    fontWeight: '700',
    color: Palette.text.primary,
  },
  abbr: {
    fontSize: Typography.size.md,
    fontWeight: '600',
    color: Palette.text.muted,
  },
  scroll: {
    flexGrow: 0,
  },
  scrollContent: {
    gap: Spacing.md,
    paddingBottom: Spacing.xs,
  },
  visualRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  flagFrame: {
    flex: 1,
    height: 76,
    borderRadius: Radii.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Palette.surface.border,
    backgroundColor: Palette.surface.pill,
  },
  flagImage: {
    width: '100%',
    height: '100%',
  },
  description: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.sm,
    lineHeight: 20,
    color: Palette.text.secondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  statCard: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: Palette.surface.pill,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: 2,
  },
  statLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
    color: Palette.text.muted,
  },
  statValue: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.sm,
    fontWeight: '700',
    color: Palette.text.primary,
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  metaLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '600',
    color: Palette.text.muted,
  },
  metaValue: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '700',
    color: Palette.text.primary,
  },
  section: {
    gap: Spacing.xs,
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Palette.surface.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '700',
    letterSpacing: 0.4,
    color: Palette.text.primary,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  bullet: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: Palette.accent.primary,
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    lineHeight: 18,
    color: Palette.text.secondary,
  },
  bodyText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    lineHeight: 18,
    color: Palette.text.secondary,
  },
  source: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    color: Palette.text.muted,
    paddingTop: Spacing.xs,
  },
});
