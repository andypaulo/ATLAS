import { useEffect, useMemo, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Ellipse,
  G,
  Line,
  Path,
  Rect,
  Image as SvgImage,
  Text as SvgText,
} from 'react-native-svg';

import { getFadeExiting, getTooltipEntering } from '@/animations/presets';
import { MotionTokens, useReducedMotionPreference } from '@/animations/tokens';
import { BRAZIL_STATE_FLAGS } from '@/data/states/brazil-flags';
import { BRAZIL_STATES } from '@/data/states/brazil-states';
import { AtmosphereOverlay } from '@/features/atlas/atmosphere-overlay';
import {
  BRAZIL_VIEWBOX,
  getProjectedBrazilCountry,
  getProjectedBrazilStates,
  getProjectedSouthAmericaNeighbors,
  type ProjectedNeighbor,
  type ProjectedTerritory,
} from '@/features/geography/brazil-projection';
import {
  TO_CONTINENT_THRESHOLD,
  TO_COUNTRY_THRESHOLD,
  computeBrazilOverviewCamera,
  computeFocusCamera,
  computeZoomAtPoint,
} from '@/features/geography/screen-anchor';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Radii, Spacing, Typography, type AtlasPalette } from '@/styles/tokens';

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const BORDER_DASH_LEN = 3200;

/** Rótulos de estados com área reduzida usam fonte menor para evitar sobreposição. */
const SMALL_LABEL_IDS = new Set(['53', '28', '27', '24', '25', '33', '32']);

const DRAG_THRESHOLD_PX = 8;
const DRAG_COOLDOWN_MS = 180;

/** Estado leve fora do ciclo React para distinguir drag de clique (AP -> RS). */
const dragTracker = {
  active: false,
  moved: false,
  endedAt: 0,
  startX: 0,
  startY: 0,
  pointerDown: false,
  pointerMoved: false,
};

function beginDrag() {
  dragTracker.active = true;
  dragTracker.moved = true;
}

function finishDrag() {
  if (dragTracker.moved) {
    dragTracker.endedAt = Date.now();
  }
  dragTracker.active = false;
  dragTracker.moved = false;
}

function startPointer(x: number, y: number) {
  dragTracker.pointerDown = true;
  dragTracker.pointerMoved = false;
  dragTracker.startX = x;
  dragTracker.startY = y;
}

function movePointer(x: number, y: number) {
  if (!dragTracker.pointerDown || dragTracker.pointerMoved) return;
  if (Math.hypot(x - dragTracker.startX, y - dragTracker.startY) >= DRAG_THRESHOLD_PX) {
    dragTracker.pointerMoved = true;
  }
}

function endPointer() {
  if (dragTracker.pointerMoved) {
    dragTracker.endedAt = Date.now();
  }
  dragTracker.pointerDown = false;
  dragTracker.pointerMoved = false;
}

function cancelPointer() {
  dragTracker.pointerDown = false;
  dragTracker.pointerMoved = false;
}

function isDragInProgressOrRecent(): boolean {
  return (
    dragTracker.active ||
    dragTracker.moved ||
    dragTracker.pointerMoved ||
    Date.now() - dragTracker.endedAt < DRAG_COOLDOWN_MS
  );
}

function getTerritoryFill(
  territory: ProjectedTerritory,
  palette: AtlasPalette,
  isHovered: boolean,
  isRegionFocused: boolean,
): string {
  const regionPalette = palette.regions[territory.meta.regionId];
  return isHovered || isRegionFocused ? regionPalette.hover : regionPalette.fill;
}

/**
 * Motor cartográfico interativo do Brasil (Fase 3).
 * - DEFAULT: cor cartográfica regional limpa + borda branca nítida.
 * - HOVER: realce imediato + identificação discreta.
 * - SELECTED: bandeira oficial recortada no formato exato do território via ClipPath.
 * - Zoom & Pan fluidos via Gestures + wheel (web), sem bloquear seleção por toque/clique.
 */
export function BrazilMap() {
  const { width, height } = useWindowDimensions();
  const { palette, isDark } = useAtlasTheme();
  const territories = useMemo(() => getProjectedBrazilStates(), []);
  const neighbors = useMemo(() => getProjectedSouthAmericaNeighbors(), []);
  const brazilCountry = useMemo(() => getProjectedBrazilCountry(), []);
  const [hoveredNeighbor, setHoveredNeighbor] = useState<ProjectedNeighbor | null>(null);
  const [hoveredBrazilCell, setHoveredBrazilCell] = useState(false);

  const selectedStateId = useAtlasStore((s) => s.selectedStateId);
  const hoveredStateId = useAtlasStore((s) => s.hoveredStateId);
  const activeRegionId = useAtlasStore((s) => s.activeRegionId);
  const camera = useAtlasStore((s) => s.camera);
  const [isContinentView, setIsContinentView] = useState(false);

  const selectState = useAtlasStore((s) => s.selectState);
  const setHoveredState = useAtlasStore((s) => s.setHoveredState);
  const setCamera = useAtlasStore((s) => s.setCamera);

  const reducedMotion = useReducedMotionPreference();

  // Atmosfera (vento reativo ao scroll, nuvens laterais e desenho progressivo das bordas)
  const windEnergy = useSharedValue(0);
  const windDirection = useSharedValue(1);
  const cloudProgress = useSharedValue(0);
  const borderDrawProgress = useSharedValue(0);

  const borderDrawProps = useAnimatedProps(() => ({
    strokeDashoffset: BORDER_DASH_LEN * (1 - borderDrawProgress.value),
  }));

  // Histerese + delay coordenado com as nuvens na viagem Brasil ↔ América do Sul
  const desiredContinent =
    !selectedStateId &&
    (isContinentView
      ? camera.scale < TO_COUNTRY_THRESHOLD
      : camera.scale < TO_CONTINENT_THRESHOLD);

  useEffect(() => {
    if (desiredContinent === isContinentView) return;

    if (reducedMotion) {
      borderDrawProgress.value = desiredContinent ? 1 : 0;
      const instant = setTimeout(() => setIsContinentView(desiredContinent), 0);
      return () => clearTimeout(instant);
    }

    // Dispara passagem das nuvens laterais e realiza a troca no auge (~300ms)
    cloudProgress.value = withSequence(
      withTiming(1, { duration: 300, easing: MotionTokens.easing.emphasized }),
      withTiming(0, { duration: 640, easing: MotionTokens.easing.standard }),
    );

    const switchTimer = setTimeout(() => {
      setIsContinentView(desiredContinent);
      if (desiredContinent) {
        borderDrawProgress.value = 0;
        borderDrawProgress.value = withTiming(1, {
          duration: 920,
          easing: MotionTokens.easing.emphasized,
        });
      } else {
        borderDrawProgress.value = 0;
      }
    }, 300);

    return () => clearTimeout(switchTimer);
  }, [borderDrawProgress, cloudProgress, desiredContinent, isContinentView, reducedMotion]);

  const brazilOverviewCamera = useMemo(
    () =>
      computeBrazilOverviewCamera(brazilCountry.bounds, brazilCountry.centroid, {
        width,
        height,
      }),
    [brazilCountry.bounds, brazilCountry.centroid, height, width],
  );

  const selectedTerritory = useMemo(
    () => territories.find((t) => t.id === selectedStateId) ?? null,
    [territories, selectedStateId],
  );

  const hoveredTerritory = useMemo(
    () => territories.find((t) => t.id === hoveredStateId) ?? null,
    [territories, hoveredStateId],
  );

  const [readyFlagId, setReadyFlagId] = useState<string | null>(null);

  // Motion de entrada do mapa, câmera interpolada e "pintura" progressiva da bandeira
  const entranceOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const entranceScale = useSharedValue(reducedMotion ? 1 : 0.96);
  const camX = useSharedValue(camera.translateX);
  const camY = useSharedValue(camera.translateY);
  const camScale = useSharedValue(camera.scale);
  const flagWipeProgress = useSharedValue(0);
  const flagTargetX = useSharedValue(0);
  const flagTargetY = useSharedValue(0);
  const flagTargetW = useSharedValue(0);
  const flagTargetH = useSharedValue(0);

  // Garante que a bandeira correta esteja decodificada (e após breve tempo ocioso)
  // antes de disparar a animação de pintura — evita piscar a bandeira anterior na Cloudflare.
  useEffect(() => {
    if (!selectedTerritory) {
      flagWipeProgress.value = 0;
      return;
    }

    const targetId = selectedTerritory.id;
    const flagAsset = BRAZIL_STATE_FLAGS[targetId];
    flagWipeProgress.value = 0;
    flagTargetX.value = selectedTerritory.bounds.x;
    flagTargetY.value = selectedTerritory.bounds.y;
    flagTargetW.value = selectedTerritory.bounds.width;
    flagTargetH.value = selectedTerritory.bounds.height;

    if (!flagAsset) return;

    let cancelled = false;
    let started = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const triggerPaint = () => {
      if (cancelled || started) return;
      started = true;
      timer = setTimeout(() => {
        if (cancelled) return;
        setReadyFlagId(targetId);
        if (reducedMotion) {
          flagWipeProgress.value = 1;
        } else {
          flagWipeProgress.value = withTiming(1, {
            duration: MotionTokens.duration.slow,
            easing: MotionTokens.easing.emphasized,
          });
        }
      }, 60);
    };

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const candidate = flagAsset as unknown as
        | string
        | { uri?: string; default?: string }
        | number;
      const resolved =
        typeof Image.resolveAssetSource === 'function'
          ? Image.resolveAssetSource(flagAsset)
          : undefined;
      const uri =
        typeof candidate === 'string'
          ? candidate
          : typeof candidate === 'object' && candidate !== null
            ? candidate.uri ?? candidate.default ?? resolved?.uri
            : resolved?.uri;
      if (uri) {
        const loader = new window.Image();
        loader.onload = triggerPaint;
        loader.onerror = triggerPaint;
        loader.src = uri;
        if (loader.complete) triggerPaint();
      } else {
        triggerPaint();
      }
    } else {
      triggerPaint();
    }

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [
    flagTargetH,
    flagTargetW,
    flagTargetX,
    flagTargetY,
    flagWipeProgress,
    reducedMotion,
    selectedTerritory,
  ]);

  const flagWipeProps = useAnimatedProps(() => ({
    x: flagTargetX.value,
    y: flagTargetY.value,
    width: Math.max(0, flagTargetW.value * flagWipeProgress.value),
    height: Math.max(0, flagTargetH.value),
  }));

  useEffect(() => {
    if (reducedMotion) {
      entranceOpacity.value = 1;
      entranceScale.value = 1;
      return;
    }
    entranceOpacity.value = withTiming(1, {
      duration: MotionTokens.duration.slow,
      easing: MotionTokens.easing.emphasized,
    });
    entranceScale.value = withSpring(1, MotionTokens.spring.camera);
  }, [entranceOpacity, entranceScale, reducedMotion]);

  useEffect(() => {
    // Inicia focado no Brasil inteiro; ao selecionar uma UF, aproxima suavemente no estado.
    if (!selectedTerritory) {
      setCamera(brazilOverviewCamera);
      return;
    }
    const target = computeFocusCamera(selectedTerritory.bounds, selectedTerritory.centroid, {
      width,
      height,
    });
    setCamera(target);
  }, [brazilOverviewCamera, height, selectedTerritory, setCamera, width]);

  useEffect(() => {
    if (reducedMotion || dragTracker.active) {
      camX.value = camera.translateX;
      camY.value = camera.translateY;
      camScale.value = camera.scale;
      return;
    }
    const timing = {
      duration: MotionTokens.duration.slow,
      easing: MotionTokens.easing.emphasized,
    };
    camX.value = withTiming(camera.translateX, timing);
    camY.value = withTiming(camera.translateY, timing);
    camScale.value = withTiming(camera.scale, timing);
  }, [camScale, camX, camY, camera.scale, camera.translateX, camera.translateY, reducedMotion]);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && useAtlasStore.getState().selectedStateId) {
        selectState(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectState]);

  const animatedCanvasStyle = useAnimatedStyle(() => ({
    opacity: entranceOpacity.value,
    transform: [
      { translateX: camX.value },
      { translateY: camY.value },
      { scale: camScale.value * entranceScale.value },
    ],
  }));

  const composedGesture = useMemo(() => {
    const pan = Gesture.Pan()
      .minDistance(DRAG_THRESHOLD_PX)
      .onStart(() => {
        beginDrag();
      })
      .onChange((event) => {
        // Sincronização leve ao final evita lag de animação during-drag no mobile
        setCamera({
          translateX: useAtlasStore.getState().camera.translateX + event.changeX,
          translateY: useAtlasStore.getState().camera.translateY + event.changeY,
        });
      })
      .onFinalize(() => {
        finishDrag();
      });

    const pinch = Gesture.Pinch()
      .onStart(() => {
        beginDrag();
      })
      .onChange((event) => {
        setCamera({
          scale: useAtlasStore.getState().camera.scale * event.scaleChange,
        });
      })
      .onFinalize(() => {
        finishDrag();
      });

    return Gesture.Simultaneous(pan, pinch);
  }, [setCamera]);

  const webInteractionProps =
    Platform.OS === 'web'
      ? ({
          onWheel: (e: {
            deltaY: number;
            clientX?: number;
            clientY?: number;
            preventDefault?: () => void;
            currentTarget?: { getBoundingClientRect?: () => DOMRect };
          }) => {
            e.preventDefault?.();
            const isZoomIn = e.deltaY < 0;
            const factor = isZoomIn ? 1.09 : 0.92;
            const current = useAtlasStore.getState().camera;
            const rect = e.currentTarget?.getBoundingClientRect?.();
            const pointerX = (e.clientX ?? width / 2) - (rect?.left ?? 0);
            const pointerY = (e.clientY ?? height / 2) - (rect?.top ?? 0);

            // Zoom ancorado exatamente na posição do mouse
            const next = computeZoomAtPoint(current, factor, pointerX, pointerY, {
              width,
              height,
            });
            setCamera(next);

            // Vento proporcional à velocidade de scroll (dissipa ao parar)
            if (!reducedMotion) {
              const speed = Math.min(1, Math.max(0.28, Math.abs(e.deltaY) / 140));
              windDirection.value = isZoomIn ? 1 : -1;
              windEnergy.value = withSequence(
                withTiming(speed, { duration: 90 }),
                withTiming(0, { duration: 380, easing: MotionTokens.easing.standard }),
              );
            }
          },
          onPointerDownCapture: (e: { clientX: number; clientY: number }) => {
            startPointer(e.clientX, e.clientY);
          },
          onPointerMoveCapture: (e: { clientX: number; clientY: number }) => {
            movePointer(e.clientX, e.clientY);
          },
          onPointerUpCapture: () => {
            endPointer();
          },
          onPointerCancelCapture: () => {
            cancelPointer();
          },
        } as Record<string, unknown>)
      : {};

  const handleStatePress = (stateId: string) => {
    if (isDragInProgressOrRecent()) return;
    selectState(stateId);
  };

  const dismissSelection = () => {
    if (isDragInProgressOrRecent()) return;
    if (selectedStateId) selectState(null);
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.ocean.base }]} {...webInteractionProps}>
      <Pressable
        style={StyleSheet.absoluteFill}
        accessibilityRole="none"
        onPress={dismissSelection}
      />
      <GestureDetector gesture={composedGesture}>
        <Animated.View style={[styles.canvas, animatedCanvasStyle]}>
          <Svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${BRAZIL_VIEWBOX.width} ${BRAZIL_VIEWBOX.height}`}
            preserveAspectRatio="xMidYMid meet"
            accessibilityLabel="Mapa interativo do Brasil com 27 unidades federativas"
          >
            <Defs>
              {selectedTerritory && (
                <>
                  <ClipPath key={`clip-${selectedTerritory.id}`} id="selected-flag-clip">
                    <Path d={selectedTerritory.d} />
                  </ClipPath>
                  <ClipPath id="selected-flag-wipe">
                    <AnimatedRect animatedProps={flagWipeProps} />
                  </ClipPath>
                </>
              )}
            </Defs>

            {/* Oceano batimétrico suave (clicar fora dos estados oculta o card) */}
            <Rect
              x={0}
              y={0}
              width={BRAZIL_VIEWBOX.width}
              height={BRAZIL_VIEWBOX.height}
              fill={palette.ocean.base}
              onPress={dismissSelection}
            />
            <G pointerEvents="none">
              <Ellipse cx={610} cy={430} rx={420} ry={340} fill={palette.ocean.shelf} opacity={0.45} />
              <Ellipse cx={770} cy={520} rx={280} ry={220} fill={palette.ocean.deep} opacity={0.35} />
              <Ellipse cx={240} cy={690} rx={220} ry={120} fill={palette.ocean.shelf} opacity={0.35} />
            </G>

            {/* Rótulo oceânico */}
            <G pointerEvents="none">
              <SvgText
                x={760}
                y={500}
                fill={palette.ocean.label}
                fontSize={13}
                fontWeight="600"
                letterSpacing={3.5}
                textAnchor="middle"
                opacity={0.75}
              >
                OCEANO
              </SvgText>
              <SvgText
                x={760}
                y={518}
                fill={palette.ocean.label}
                fontSize={13}
                fontWeight="600"
                letterSpacing={3.5}
                textAnchor="middle"
                opacity={0.75}
              >
                ATLÂNTICO
              </SvgText>
            </G>

            {/* Países vizinhos + Guiana Francesa (mesma camada cartográfica, availability: coming-soon) */}
            <G>
              {neighbors.map((neighbor) => {
                const isNeighborHovered = hoveredNeighbor?.id === neighbor.id;
                const neighborWebProps =
                  Platform.OS === 'web'
                    ? ({
                        onPointerEnter: () => setHoveredNeighbor(neighbor),
                        onPointerLeave: () => setHoveredNeighbor(null),
                        style: { cursor: 'not-allowed' },
                      } as Record<string, unknown>)
                    : {};

                return (
                  <G key={`neighbor-${neighbor.id}`}>
                    <Path
                      d={neighbor.d}
                      fill={
                        isContinentView
                          ? isNeighborHovered
                            ? palette.neighbor.hover
                            : palette.surface.miniRegion
                          : isNeighborHovered
                            ? palette.neighbor.hover
                            : palette.neighbor.fill
                      }
                      fillOpacity={isContinentView ? 1 : selectedStateId ? 0.65 : 1}
                      stroke={isContinentView ? 'none' : palette.neighbor.border}
                      strokeWidth={0.9}
                      strokeLinejoin="round"
                      {...neighborWebProps}
                    />
                    {/* Animação de desenho em tempo real das bordas na visão continental */}
                    {isContinentView && (
                      <AnimatedPath
                        d={neighbor.d}
                        fill="none"
                        stroke={palette.territory.borderHover}
                        strokeWidth={1.15}
                        strokeLinejoin="round"
                        strokeDasharray={[BORDER_DASH_LEN, BORDER_DASH_LEN]}
                        animatedProps={borderDrawProps}
                        pointerEvents="none"
                      />
                    )}
                  </G>
                );
              })}
            </G>

            {/* Nomes discretos dos países vizinhos (destacados na escala América do Sul) */}
            <G pointerEvents="none">
              {neighbors.map((neighbor) => {
                const [cx, cy] = neighbor.centroid;
                const isTerritory = neighbor.type === 'territory';
                const labelX =
                  neighbor.id === '152'
                    ? cx - 26
                    : neighbor.id === '218'
                      ? cx + 36
                      : neighbor.id === '604'
                        ? cx - 18
                        : neighbor.id === '254'
                          ? cx + 8
                          : cx;
                const labelY =
                  neighbor.id === '254'
                    ? cy - 12
                    : neighbor.id === '328'
                      ? cy - 10
                      : neighbor.id === '740'
                        ? cy - 2
                        : cy + 3;
                const fontSize =
                  neighbor.id === '254' || neighbor.id === '740' || neighbor.id === '328'
                    ? isContinentView
                      ? 6.2
                      : 5.5
                    : neighbor.id === '858' || neighbor.id === '218'
                      ? isContinentView
                        ? 7.5
                        : 6.5
                      : isContinentView
                        ? 9.5
                        : 8;

                return (
                  <SvgText
                    key={`neighbor-label-${neighbor.id}`}
                    x={labelX}
                    y={labelY}
                    fill={isContinentView ? palette.text.primary : palette.neighbor.label}
                    fontSize={fontSize}
                    fontWeight={isContinentView ? '700' : '600'}
                    fontStyle={isTerritory ? 'italic' : 'normal'}
                    textAnchor="middle"
                    letterSpacing={0.5}
                    opacity={isContinentView ? 0.95 : selectedStateId ? 0.45 : 0.85}
                  >
                    {neighbor.name.toUpperCase()}
                  </SvgText>
                );
              })}
            </G>

            {/* Visão continental (América do Sul): Brasil como célula única clicável */}
            {isContinentView ? (
              <G>
                <Path
                  key="brazil-continent-cell"
                  d={brazilCountry.d}
                  fill={
                    hoveredBrazilCell
                      ? palette.regions.norte.hover
                      : palette.regions.norte.fill
                  }
                  stroke="none"
                  strokeLinejoin="round"
                  onPress={() => {
                    if (isDragInProgressOrRecent()) return;
                    setHoveredBrazilCell(false);
                    setCamera(brazilOverviewCamera);
                  }}
                  {...(Platform.OS === 'web'
                    ? ({
                        onPointerEnter: () => setHoveredBrazilCell(true),
                        onPointerLeave: () => setHoveredBrazilCell(false),
                        style: { cursor: 'pointer' },
                      } as Record<string, unknown>)
                    : {})}
                />
                {/* Borda externa do Brasil desenhada em tempo real na escala continental */}
                <AnimatedPath
                  d={brazilCountry.d}
                  fill="none"
                  stroke={
                    hoveredBrazilCell
                      ? palette.territory.borderSelected
                      : palette.territory.borderHover
                  }
                  strokeWidth={hoveredBrazilCell ? 2.1 : 1.5}
                  strokeLinejoin="round"
                  strokeDasharray={[BORDER_DASH_LEN, BORDER_DASH_LEN]}
                  animatedProps={borderDrawProps}
                  pointerEvents="none"
                />
                <SvgText
                  pointerEvents="none"
                  x={brazilCountry.centroid[0]}
                  y={brazilCountry.centroid[1] + 5}
                  fill={palette.text.primary}
                  fontSize={16}
                  fontWeight="800"
                  letterSpacing={3.2}
                  textAnchor="middle"
                >
                  BRASIL
                </SvgText>
                <SvgText
                  pointerEvents="none"
                  x={brazilCountry.centroid[0]}
                  y={brazilCountry.centroid[1] + 20}
                  fill={palette.text.secondary}
                  fontSize={8.5}
                  fontWeight="600"
                  letterSpacing={1.1}
                  textAnchor="middle"
                >
                  CLIQUE PARA EXPLORAR
                </SvgText>
              </G>
            ) : (
            <>
            {/* 27 territórios independentes (DEFAULT / HOVER / filtro regional) */}
            <G>
              {territories.map((territory) => {
                const isHovered = hoveredStateId === territory.id;
                const isSelected = selectedStateId === territory.id;
                const isOtherSelected = selectedStateId !== null && !isSelected;
                const isRegionDimmed =
                  activeRegionId !== null && territory.meta.regionId !== activeRegionId;
                const isRegionFocused =
                  activeRegionId !== null && territory.meta.regionId === activeRegionId;

                const hoverProps =
                  Platform.OS === 'web'
                    ? ({
                        onPointerEnter: () => setHoveredState(territory.id),
                        onPointerLeave: () => setHoveredState(null),
                      } as Record<string, unknown>)
                    : {};

                return (
                  <Path
                    key={territory.id}
                    d={territory.d}
                    fill={getTerritoryFill(territory, palette, isHovered, isRegionFocused)}
                    fillOpacity={isRegionDimmed && !isSelected ? 0.3 : isOtherSelected ? 0.56 : 1}
                    stroke={
                      isHovered && !isSelected
                        ? palette.territory.borderHover
                        : palette.territory.border
                    }
                    strokeOpacity={isOtherSelected ? 0.55 : 1}
                    strokeWidth={territory.id === '53' ? 1.4 : isHovered && !isSelected ? 1.6 : 0.9}
                    strokeLinejoin="round"
                    onPress={() => handleStatePress(territory.id)}
                    {...hoverProps}
                  />
                );
              })}

              {/* Área ampliada de toque/clique para o Distrito Federal (53) */}
              {territories
                .filter((t) => t.id === '53')
                .map((df) => (
                  <Circle
                    key="df-hit-target"
                    cx={df.centroid[0]}
                    cy={df.centroid[1]}
                    r={12}
                    fill="transparent"
                    onPress={() => handleStatePress('53')}
                    {...(Platform.OS === 'web'
                      ? ({
                          onPointerEnter: () => setHoveredState('53'),
                          onPointerLeave: () => setHoveredState(null),
                        } as Record<string, unknown>)
                      : {})}
                  />
                ))}
            </G>

            {/* Bandeira oficial "pintada" progressivamente dentro do contorno do território */}
            {selectedTerritory &&
              BRAZIL_STATE_FLAGS[selectedTerritory.id] &&
              readyFlagId === selectedTerritory.id && (
              <G key={`flag-layer-${selectedTerritory.id}`} pointerEvents="none">
                <G clipPath="url(#selected-flag-clip)">
                  <G clipPath="url(#selected-flag-wipe)">
                    <SvgImage
                      key={`flag-img-${selectedTerritory.id}`}
                      href={BRAZIL_STATE_FLAGS[selectedTerritory.id]}
                      x={selectedTerritory.bounds.x}
                      y={selectedTerritory.bounds.y}
                      width={selectedTerritory.bounds.width}
                      height={selectedTerritory.bounds.height}
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </G>
                </G>
                {/* Contorno luminoso discreto + halo + borda de foco nítida */}
                <Path
                  d={selectedTerritory.d}
                  fill="none"
                  stroke={palette.accent.primary}
                  strokeWidth={6.5}
                  strokeOpacity={isDark ? 0.45 : 0.28}
                  strokeLinejoin="round"
                />
                <Path
                  d={selectedTerritory.d}
                  fill="none"
                  stroke={palette.territory.halo}
                  strokeWidth={3.2}
                  strokeLinejoin="round"
                />
                <Path
                  d={selectedTerritory.d}
                  fill="none"
                  stroke={palette.territory.borderSelected}
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                />
              </G>
            )}

            {/* Elementos cartográficos progressivos no estado em foco (capital) */}
            {selectedTerritory && BRAZIL_STATES[selectedTerritory.id] && (
              <G pointerEvents="none">
                <Circle
                  cx={selectedTerritory.centroid[0]}
                  cy={selectedTerritory.centroid[1] + (selectedTerritory.id === '53' ? 0 : 12)}
                  r={2.8}
                  fill={palette.accent.primary}
                  stroke="#FFFFFF"
                  strokeWidth={1.4}
                />
                <SvgText
                  x={selectedTerritory.centroid[0]}
                  y={selectedTerritory.centroid[1] + (selectedTerritory.id === '53' ? 14 : 23)}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={2.8}
                  strokeLinejoin="round"
                  fontSize={7.5}
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {BRAZIL_STATES[selectedTerritory.id].capital}
                </SvgText>
                <SvgText
                  x={selectedTerritory.centroid[0]}
                  y={selectedTerritory.centroid[1] + (selectedTerritory.id === '53' ? 14 : 23)}
                  fill="#0F172A"
                  fontSize={7.5}
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {BRAZIL_STATES[selectedTerritory.id].capital}
                </SvgText>
              </G>
            )}

            {/* Siglas das UFs nos centróides projetados */}
            <G pointerEvents="none">
              {territories.map((territory) => {
                const [cx, cy] = territory.centroid;
                const isDF = territory.id === '53';
                const isSmall = SMALL_LABEL_IDS.has(territory.id);
                const isSelected = selectedStateId === territory.id;
                const isRegionDimmed =
                  activeRegionId !== null && territory.meta.regionId !== activeRegionId;
                const labelX = isDF ? cx + 24 : cx;
                const labelY = isDF ? cy - 6 : cy + 3.5;

                return (
                  <G key={`label-${territory.id}`} opacity={isRegionDimmed && !isSelected ? 0.35 : 1}>
                    {isDF && (
                      <Line
                        x1={cx + 6}
                        y1={cy - 1}
                        x2={labelX - 9}
                        y2={labelY - 3}
                        stroke={palette.territory.borderSelected}
                        strokeWidth={0.9}
                      />
                    )}
                    {(isSelected || isDF) && (
                      <SvgText
                        x={labelX}
                        y={labelY}
                        fill="none"
                        stroke={isSelected ? '#FFFFFF' : palette.territory.halo}
                        strokeWidth={3.2}
                        strokeLinejoin="round"
                        fontSize={isDF ? 9.5 : isSmall ? 9 : 11.5}
                        fontWeight="800"
                        textAnchor="middle"
                        letterSpacing={0.6}
                      >
                        {territory.meta.abbreviation}
                      </SvgText>
                    )}
                    <SvgText
                      x={labelX}
                      y={labelY}
                      fill={
                        isSelected
                          ? '#0F172A'
                          : isDF
                            ? palette.text.primary
                            : palette.text.secondary
                      }
                      fontSize={isDF ? 9.5 : isSmall ? (isSelected ? 9 : 8.5) : isSelected ? 11.5 : 11}
                      fontWeight={isSelected || isDF ? '800' : '600'}
                      textAnchor="middle"
                      letterSpacing={0.6}
                    >
                      {territory.meta.abbreviation}
                    </SvgText>
                  </G>
                );
              })}
            </G>
            </>
            )}
          </Svg>
        </Animated.View>
      </GestureDetector>

      {/* Camada atmosférica: vento reativo ao scroll + nuvens na transição País ↔ Continente */}
      <AtmosphereOverlay
        windEnergy={windEnergy}
        cloudProgress={cloudProgress}
        windDirection={windDirection}
      />

      {/* Identificação discreta no hover (Brasil) */}
      {hoveredTerritory && hoveredTerritory.id !== selectedStateId && (
        <Animated.View
          entering={getTooltipEntering(reducedMotion)}
          exiting={getFadeExiting(reducedMotion)}
          style={[styles.tooltip, { backgroundColor: palette.surface.tooltipBg }]}
          pointerEvents="none"
        >
          <Text style={[styles.tooltipText, { color: palette.text.inverse }]}>
            {hoveredTerritory.meta.name} ({hoveredTerritory.meta.abbreviation})
          </Text>
          <Text style={styles.tooltipSub}>{hoveredTerritory.meta.regionId.toUpperCase()}</Text>
        </Animated.View>
      )}

      {/* Aviso discreto de indisponibilidade no hover (América do Sul - em breve) */}
      {hoveredNeighbor && !hoveredTerritory && (
        <Animated.View
          entering={getTooltipEntering(reducedMotion)}
          exiting={getFadeExiting(reducedMotion)}
          style={[styles.tooltip, { backgroundColor: palette.surface.tooltipBg }]}
          pointerEvents="none"
        >
          <Text style={[styles.tooltipText, { color: palette.text.inverse }]}>
            {hoveredNeighbor.name}
          </Text>
          <Text style={styles.tooltipSub}>
            {hoveredNeighbor.type === 'territory' ? 'TERRITÓRIO · EM BREVE' : 'EM BREVE'}
          </Text>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  canvas: {
    flex: 1,
  },
  tooltip: {
    position: 'absolute',
    bottom: 72,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  tooltipText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '700',
  },
  tooltipSub: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.6,
    color: '#94A3B8',
  },
});
