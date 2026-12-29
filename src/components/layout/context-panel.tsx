import {
  ArrowLeft,
  ChevronsDown,
  Landmark,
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
 * Painel contextual do território selecionado.
 * - Desktop (>= 900px): ancorado à direita do estado, cabeçalho fixo, barra de rolagem
 *   fina visível, gradiente inferior, indicação "Role para descobrir mais" e progresso.
 * - Mobile (< 900px): bottom sheet compacto com alça visual para expandir/recolher
 *   preservando a visão do mapa.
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

  return (
    <ContextPanelBody
      key={state.id}
      stateId={state.id}
      isWide={isWide}
      width={width}
      height={height}
      camera={camera}
      historyLength={historyLength}
      territories={territories}
      reducedMotion={reducedMotion}
      onClose={() => selectState(null)}
      onBack={goBack}
    />
  );
}

interface ContextPanelBodyProps {
  stateId: string;
  isWide: boolean;
  width: number;
  height: number;
  camera: { scale: number; translateX: number; translateY: number };
  historyLength: number;
  territories: ReturnType<typeof getProjectedBrazilStates>;
  reducedMotion: boolean;
  onClose: () => void;
  onBack: () => void;
}

function ContextPanelBody({
  stateId,
  isWide,
  width,
  height,
  camera,
  historyLength,
  territories,
  reducedMotion,
  onClose,
  onBack,
}: ContextPanelBodyProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [scroll, setScroll] = useState<ScrollMetrics>(INITIAL_SCROLL);

  const state = BRAZIL_STATES[stateId];
  const region = BRAZIL_REGIONS.find((r) => r.id === state.regionId);
  const flagSource = BRAZIL_STATE_FLAGS[state.id];
  const territory = territories.find((t) => t.id === stateId);

  const desktopMaxHeight = Math.min(440, Math.max(280, height - 160));
  const mobileHeight = mobileExpanded
    ? Math.round(height * 0.6)
    : Math.min(248, Math.round(height * 0.31));
  const maxPanelHeight = isWide ? desktopMaxHeight : mobileHeight;

  const anchor =
    isWide && territory
      ? computePanelAnchor(
          territory.bounds,
          territory.centroid,
          { width, height },
          camera,
          ANCHORED_PANEL_WIDTH,
          desktopMaxHeight,
        )
      : null;

  const scrollableRange = Math.max(0, scroll.contentHeight - scroll.layoutHeight);
  const hasOverflow = scrollableRange > 8;
  const atBottom = !hasOverflow || scroll.offsetY >= scrollableRange - 8;
  const hasScrolled = scroll.offsetY > 10;
  const progress = hasOverflow ? Math.min(1, Math.max(0, scroll.offsetY / scrollableRange)) : 1;

  const showScrollCue = (isWide || mobileExpanded) && hasOverflow && !atBottom;
  const showHintLabel = showScrollCue && !hasScrolled;

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent;
    setScroll({
      offsetY: contentOffset.y,
      layoutHeight: layoutMeasurement.height,
      contentHeight: contentSize.height,
    });
  };

  const handleLayout = (e: LayoutChangeEvent) => {
    const nextHeight = e.nativeEvent.layout.height;
    setScroll((prev) =>
      prev.layoutHeight === nextHeight ? prev : { ...prev, layoutHeight: nextHeight },
    );
  };

  const handleContentSizeChange = (_w: number, nextContentHeight: number) => {
    setScroll((prev) =>
      prev.contentHeight === nextContentHeight
        ? prev
        : { ...prev, contentHeight: nextContentHeight },
    );
  };

  const webScrollAttr =
    Platform.OS === 'web'
      ? ({ dataSet: { atlasPanelScroll: 'true' } } as Record<string, unknown>)
      : {};

  return (
    <Animated.View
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
              maxHeight: desktopMaxHeight,
            }
          : styles.compactWrap,
      ]}
    >
      <SurfacePanel style={[styles.panel, { maxHeight: maxPanelHeight }]}>
        {/* Seta visual vinculando o painel ao estado selecionado (desktop) */}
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

        {/* Alça visual expansível (mobile) */}
        {!isWide && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              mobileExpanded ? 'Recolher painel do estado' : 'Expandir painel do estado'
            }
            onPress={() => setMobileExpanded((prev) => !prev)}
            style={styles.handleHitArea}
          >
            <View style={styles.handleBar} />
            <Text style={styles.handleLabel}>
              {mobileExpanded ? 'Toque para recolher' : 'Toque para ver mais detalhes'}
            </Text>
          </Pressable>
        )}

        {/* Cabeçalho fixo */}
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
              <IconButton accessibilityLabel="Voltar para seleção anterior" onPress={onBack}>
                <ArrowLeft size={15} color={Palette.text.secondary} />
              </IconButton>
            )}
            <IconButton accessibilityLabel="Fechar painel de detalhes" onPress={onClose}>
              <X size={16} color={Palette.text.secondary} />
            </IconButton>
          </View>
        </View>

        {/* Área rolável independente com barra fina visível + gradiente inferior */}
        <View style={styles.scrollWrap}>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={true}
            scrollEnabled={isWide || mobileExpanded}
            scrollEventThrottle={16}
            onScroll={handleScroll}
            onLayout={handleLayout}
            onContentSizeChange={handleContentSizeChange}
            {...webScrollAttr}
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

          {/* Gradiente inferior indicando continuação do conteúdo */}
          {showScrollCue && Platform.OS === 'web' && (
            <View
              pointerEvents="none"
              style={[
                styles.bottomFade,
                {
                  backgroundImage:
                    'linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.96))',
                } as object,
              ]}
            />
          )}
        </View>

        {/* Indicação inicial de rolagem + barra horizontal de progresso */}
        {(isWide || mobileExpanded) && hasOverflow && (
          <View style={styles.scrollFooter} pointerEvents="none">
            {showHintLabel && (
              <View style={styles.scrollHintRow}>
                <ChevronsDown size={13} color={Palette.accent.primary} />
                <Text style={styles.scrollHintText}>Role para descobrir mais</Text>
              </View>
            )}
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.max(18, Math.round(progress * 100))}%` },
                ]}
              />
            </View>
          </View>
        )}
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
    maxWidth: 420,
    alignSelf: 'center',
  },
  panel: {
    width: '100%',
    padding: Spacing.lg,
    gap: Spacing.sm,
    overflow: 'visible',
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
  handleHitArea: {
    alignItems: 'center',
    gap: 4,
    paddingBottom: 2,
    marginTop: -6,
  },
  handleBar: {
    width: 40,
    height: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(15, 23, 42, 0.22)',
  },
  handleLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
    color: Palette.text.muted,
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
  scrollWrap: {
    flexShrink: 1,
    position: 'relative',
    minHeight: 0,
  },
  scroll: {
    flexGrow: 0,
    paddingRight: 6,
  },
  scrollContent: {
    gap: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  bottomFade: {
    position: 'absolute',
    left: 0,
    right: 6,
    bottom: 0,
    height: 44,
  },
  scrollFooter: {
    gap: 6,
    paddingTop: 2,
  },
  scrollHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  scrollHintText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '600',
    color: Palette.text.secondary,
  },
  progressTrack: {
    width: '100%',
    height: 3,
    borderRadius: 999,
    backgroundColor: 'rgba(15, 23, 42, 0.1)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: Palette.accent.primary,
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
