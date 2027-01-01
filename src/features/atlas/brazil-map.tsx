import { useEffect, useMemo, useRef, useState } from 'react';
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
import {
  COUNTRY_FLAG_URLS,
  getDivisionFlagUrl,
  getParaguayAbbreviation,
} from '@/data/countries/division-display';
import { BRAZIL_STATE_FLAGS } from '@/data/states/brazil-flags';
import { BRAZIL_STATES } from '@/data/states/brazil-states';
import { AtmosphereOverlay } from '@/features/atlas/atmosphere-overlay';
import { CountryExperienceShell } from '@/features/country-experience/country-experience-shell';
import {
  BRAZIL_VIEWBOX,
  getProjectedBrazilCountry,
  getProjectedBrazilStates,
  getProjectedSouthAmericaNeighbors,
  type ProjectedNeighbor,
  type ProjectedTerritory,
} from '@/features/geography/brazil-projection';
import {
  computeBrazilOverviewCamera,
  computeCountryFocusCamera,
  computeCountryRevealProgress,
  computeFocusCamera,
  computeUnificationProgress,
  computeZoomAtPoint,
  isPointNearBounds,
  screenToViewBox,
  URUGUAY_REVEAL_END_SCALE,
  URUGUAY_REVEAL_START_SCALE,
} from '@/features/geography/screen-anchor';
import { getInPlaceParaguayDivisions } from '@/features/geography/paraguay-projection';
import {
  getInPlaceUruguayContested,
  getInPlaceUruguayDivisions,
  type ProjectedAdminDivision,
} from '@/features/geography/uruguay-projection';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Radii, Spacing, Typography, type AtlasPalette } from '@/styles/tokens';

const AnimatedRect = Animated.createAnimatedComponent(Rect);

/** Ordem orgânica de revelação das fronteiras a partir do Brasil para as extremidades. */
const REVEAL_ORDER: Record<string, number> = {
  '858': 0, // Uruguai
  '600': 1, // Paraguai
  '068': 2, // Bolívia
  '604': 3, // Peru
  '170': 4, // Colômbia
  '862': 5, // Venezuela
  '328': 6, // Guiana
  '740': 7, // Suriname
  '254': 8, // Guiana Francesa
  '032': 9, // Argentina
  '218': 10, // Equador
  '152': 11, // Chile
};

/** Países vizinhos já disponíveis para exploração na Fase 2 (UN M49 -> entityId). */
const AVAILABLE_NEIGHBOR_ENTITY_IDS: Record<string, string> = {
  '858': 'country:ury', // Uruguai — piloto Onda 1
  '600': 'country:pry', // Paraguai — Onda 1
};

interface NeighborRevealProps {
  neighbor: ProjectedNeighbor;
  isContinentView: boolean;
  isHovered: boolean;
  isSelected: boolean;
  isAvailable: boolean;
  isDimmed?: boolean;
  revealProgress?: number;
  strokeCompensation?: number;
  selectedStateId: string | null;
  palette: AtlasPalette;
  reducedMotion: boolean;
  onHover: (n: ProjectedNeighbor | null) => void;
  onPress?: (n: ProjectedNeighbor) => void;
}

/**
 * Renderiza cada país vizinho com revelação orgânica escalonada:
 * primeiro os fronteiriços ao Brasil, depois as extremidades; nomes entram por último.
 * Usa transições CSS nativas na web (zero overhead de setNativeProps do Reanimated no SVG).
 */
function OrganicNeighbor({
  neighbor,
  isContinentView,
  isHovered,
  isSelected,
  isAvailable,
  isDimmed = false,
  revealProgress = 0,
  strokeCompensation = 1,
  selectedStateId,
  palette,
  reducedMotion,
  onHover,
  onPress,
}: NeighborRevealProps) {
  const order = REVEAL_ORDER[neighbor.id] ?? 6;
  const delayMs = reducedMotion ? 0 : isContinentView ? order * 55 : 0;
  const durMs = reducedMotion ? 0 : isContinentView ? 420 : 260;

  const cellFade = Math.max(0, 1 - revealProgress);
  const dimFillFactor = isDimmed ? 0.38 : 1;
  const dimStrokeFactor = isDimmed ? 0.42 : 1;
  const dimLabelFactor = isDimmed ? 0.32 : 1;
  const targetFillOpacity =
    (isContinentView ? 1 : selectedStateId ? 0.65 : 0.92) * cellFade * dimFillFactor;
  const targetStrokeOpacity = (isContinentView ? 1 : 0.75) * cellFade * dimStrokeFactor;
  const targetLabelOpacity =
    (isContinentView ? 0.95 : selectedStateId ? 0.42 : 0.78) *
    Math.max(0, 1 - revealProgress * 1.6) *
    dimLabelFactor;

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

  const pathWebProps =
    Platform.OS === 'web'
      ? ({
          onPointerEnter: () => onHover(neighbor),
          onPointerLeave: () => onHover(null),
          style: {
            cursor: isAvailable ? 'pointer' : 'not-allowed',
            transition: `fill-opacity ${durMs}ms ease-out ${delayMs}ms, stroke-opacity ${durMs + 100}ms ease-out ${delayMs}ms, fill 220ms ease-out`,
          },
        } as Record<string, unknown>)
      : {};

  const labelWebProps =
    Platform.OS === 'web'
      ? ({
          style: {
            transition: `opacity ${durMs + 180}ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs + 60}ms`,
          },
        } as Record<string, unknown>)
      : {};

  return (
    <G>
      <Path
        d={neighbor.d}
        fill={
          isSelected
            ? palette.surface.miniRegion
            : isAvailable && !isDimmed
              ? isHovered
                ? palette.regions.sul.hover
                : palette.regions.sul.fill
              : isContinentView && !isDimmed
                ? isHovered
                  ? palette.neighbor.hover
                  : palette.surface.miniRegion
                : isHovered && !isDimmed
                  ? palette.neighbor.hover
                  : palette.neighbor.fill
        }
        fillOpacity={
          (isSelected ? 0.92 : isAvailable ? (isDimmed ? 0.4 : 0.96) : targetFillOpacity) *
          cellFade
        }
        stroke={
          isSelected
            ? palette.territory.borderSelected
            : isAvailable && isHovered && !isDimmed
              ? palette.territory.borderHover
              : isContinentView
                ? palette.territory.borderHover
                : palette.neighbor.border
        }
        strokeOpacity={
          (isSelected || (isAvailable && !isDimmed) ? 1 : targetStrokeOpacity) * cellFade
        }
        strokeWidth={(isSelected ? 1.8 : isContinentView ? 1.05 : 0.9) * strokeCompensation}
        strokeLinejoin="round"
        pointerEvents={revealProgress >= 0.4 ? 'none' : 'auto'}
        onPress={isAvailable && onPress && revealProgress < 0.4 ? () => onPress(neighbor) : undefined}
        {...pathWebProps}
      />
      <G opacity={targetLabelOpacity} pointerEvents="none" {...labelWebProps}>
        <SvgText
          x={labelX}
          y={labelY}
          fill={isContinentView ? palette.text.primary : palette.neighbor.label}
          fontSize={fontSize}
          fontWeight={isContinentView ? '700' : '600'}
          fontStyle={isTerritory ? 'italic' : 'normal'}
          textAnchor="middle"
          letterSpacing={0.5}
        >
          {neighbor.name.toUpperCase()}
        </SvgText>
      </G>
    </G>
  );
}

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
  const [hoveredDivision, setHoveredDivision] = useState<ProjectedAdminDivision | null>(null);
  const [hoveredBrazilCell, setHoveredBrazilCell] = useState(false);

  const selectedStateId = useAtlasStore((s) => s.selectedStateId);
  const selectedCountryEntityId = useAtlasStore((s) => s.selectedCountryEntityId);
  const selectedDivisionId = useAtlasStore((s) => s.selectedDivisionId);
  const activeExperienceEntityId = useAtlasStore((s) => s.activeExperienceEntityId);
  const hoveredStateId = useAtlasStore((s) => s.hoveredStateId);
  const activeRegionId = useAtlasStore((s) => s.activeRegionId);
  const camera = useAtlasStore((s) => s.camera);

  const selectState = useAtlasStore((s) => s.selectState);
  const selectCountry = useAtlasStore((s) => s.selectCountry);
  const selectDivision = useAtlasStore((s) => s.selectDivision);
  const openCountryExperience = useAtlasStore((s) => s.openCountryExperience);
  const closeCountryExperience = useAtlasStore((s) => s.closeCountryExperience);
  const setHoveredState = useAtlasStore((s) => s.setHoveredState);
  const setCamera = useAtlasStore((s) => s.setCamera);

  const reducedMotion = useReducedMotionPreference();

  // Revelação contínua in-place dos 19 departamentos do Uruguai ao dar zoom no país (Opção A)
  const uruguayNeighbor = useMemo(
    () => neighbors.find((n) => n.id === '858') ?? null,
    [neighbors],
  );
  const paraguayNeighbor = useMemo(
    () => neighbors.find((n) => n.id === '600') ?? null,
    [neighbors],
  );
  const centerVb = screenToViewBox(width / 2, height / 2, { width, height }, camera);
  const isCenterNearUruguay = Boolean(
    uruguayNeighbor && isPointNearBounds(centerVb, uruguayNeighbor.bounds, 12),
  );
  const isCenterNearParaguay = Boolean(
    paraguayNeighbor && isPointNearBounds(centerVb, paraguayNeighbor.bounds, 12),
  );
  const isNearUruguay = Boolean(
    (selectedCountryEntityId === 'country:ury' &&
      (activeExperienceEntityId === 'country:ury' || selectedDivisionId !== null)) ||
      isCenterNearUruguay,
  );
  const isNearParaguay = Boolean(
    (selectedCountryEntityId === 'country:pry' &&
      (activeExperienceEntityId === 'country:pry' || selectedDivisionId !== null)) ||
      isCenterNearParaguay,
  );
  const isExploringUruguay =
    (selectedCountryEntityId === 'country:ury' &&
      (activeExperienceEntityId === 'country:ury' || selectedDivisionId !== null)) ||
    (isCenterNearUruguay && camera.scale >= 1.9);
  const isExploringParaguay =
    (selectedCountryEntityId === 'country:pry' &&
      (activeExperienceEntityId === 'country:pry' || selectedDivisionId !== null)) ||
    (isCenterNearParaguay && camera.scale >= 1.9);

  // Mantém o Brasil unificado quando o usuário está explorando Uruguai/Paraguai ou no Country Experience
  const baseUnifyProgress = computeUnificationProgress(
    camera.scale,
    selectedStateId !== null,
  );
  const unifyProgress =
    selectedStateId === null &&
    (isExploringUruguay || isExploringParaguay || activeExperienceEntityId !== null)
      ? 1
      : baseUnifyProgress;
  const isContinentView = unifyProgress >= 0.55;
  const statesBorderOpacity = Math.max(0, 1 - unifyProgress * 1.4);
  const statesLabelOpacity = Math.max(0, 1 - unifyProgress * 1.85);
  const unifiedFillOpacity = Math.min(1, Math.max(0, (unifyProgress - 0.12) / 0.72));
  const unifiedBorderOpacity = Math.min(1, Math.max(0, (unifyProgress - 0.25) / 0.65));
  const unifiedLabelOpacity = Math.min(1, Math.max(0, (unifyProgress - 0.55) / 0.45));

  const uruguayReveal = isNearUruguay
    ? computeCountryRevealProgress(camera.scale, URUGUAY_REVEAL_START_SCALE, URUGUAY_REVEAL_END_SCALE)
    : 0;
  const paraguayReveal = isNearParaguay
    ? computeCountryRevealProgress(camera.scale, URUGUAY_REVEAL_START_SCALE, URUGUAY_REVEAL_END_SCALE)
    : 0;
  const uruguayInPlaceDivisions = useMemo(
    () => (uruguayReveal > 0 ? getInPlaceUruguayDivisions() : []),
    [uruguayReveal],
  );
  const uruguayInPlaceContested = useMemo(
    () => (uruguayReveal > 0 ? getInPlaceUruguayContested() : null),
    [uruguayReveal],
  );
  const paraguayInPlaceDivisions = useMemo(
    () => (paraguayReveal > 0 ? getInPlaceParaguayDivisions() : []),
    [paraguayReveal],
  );
  const selectedDivisionObj = useMemo(() => {
    if (!selectedDivisionId) return null;
    return (
      uruguayInPlaceDivisions.find((d) => d.id === selectedDivisionId) ??
      paraguayInPlaceDivisions.find((d) => d.id === selectedDivisionId) ??
      null
    );
  }, [paraguayInPlaceDivisions, selectedDivisionId, uruguayInPlaceDivisions]);
  const selectedDivisionFlagUrl = selectedDivisionObj
    ? getDivisionFlagUrl(
        selectedDivisionObj.id,
        selectedDivisionObj.id.startsWith('country:pry:') ? 'country:pry' : 'country:ury',
      )
    : null;

  // País selecionado na escala continental (recebe bandeira animada preenchendo a silhueta)
  const activeCountryFlagTarget = useMemo(() => {
    if (selectedStateId || selectedDivisionId) return null;
    const entityId = activeExperienceEntityId ?? selectedCountryEntityId;
    if (!entityId) return null;
    const flagUrl = COUNTRY_FLAG_URLS[entityId];
    if (!flagUrl) return null;
    if (entityId === 'country:bra') {
      return {
        entityId,
        flagUrl,
        d: brazilCountry.d,
        bounds: brazilCountry.bounds,
      };
    }
    const targetNeighbor =
      entityId === 'country:ury'
        ? uruguayNeighbor
        : entityId === 'country:pry'
          ? paraguayNeighbor
          : null;
    if (!targetNeighbor) return null;
    return {
      entityId,
      flagUrl,
      d: targetNeighbor.d,
      bounds: targetNeighbor.bounds,
    };
  }, [
    activeExperienceEntityId,
    brazilCountry.bounds,
    brazilCountry.d,
    paraguayNeighbor,
    selectedCountryEntityId,
    selectedDivisionId,
    selectedStateId,
    uruguayNeighbor,
  ]);

  const strokeCompensation = 1 / Math.sqrt(Math.max(1, camera.scale));

  // Atmosfera sutil de profundidade vinculada continuamente ao progresso de unificação
  const atmosphereProgress = useSharedValue(unifyProgress);

  useEffect(() => {
    atmosphereProgress.value = withTiming(unifyProgress, {
      duration: reducedMotion ? 0 : 180,
      easing: MotionTokens.easing.standard,
    });
  }, [atmosphereProgress, reducedMotion, unifyProgress]);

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

  const divFlagWipe = useSharedValue(0);
  const divTargetX = useSharedValue(0);
  const divTargetY = useSharedValue(0);
  const divTargetW = useSharedValue(0);
  const divTargetH = useSharedValue(0);

  useEffect(() => {
    if (!selectedDivisionObj) {
      divFlagWipe.value = 0;
      return;
    }
    divFlagWipe.value = 0;
    divTargetX.value = selectedDivisionObj.bounds.x;
    divTargetY.value = selectedDivisionObj.bounds.y;
    divTargetW.value = selectedDivisionObj.bounds.width;
    divTargetH.value = selectedDivisionObj.bounds.height;
    if (reducedMotion) {
      divFlagWipe.value = 1;
    } else {
      divFlagWipe.value = withTiming(1, {
        duration: MotionTokens.duration.slow,
        easing: MotionTokens.easing.emphasized,
      });
    }
  }, [divFlagWipe, divTargetH, divTargetW, divTargetX, divTargetY, reducedMotion, selectedDivisionObj]);

  const countryFlagWipe = useSharedValue(0);
  const countryTargetX = useSharedValue(0);
  const countryTargetY = useSharedValue(0);
  const countryTargetW = useSharedValue(0);
  const countryTargetH = useSharedValue(0);

  useEffect(() => {
    if (!activeCountryFlagTarget) {
      countryFlagWipe.value = 0;
      return;
    }
    countryFlagWipe.value = 0;
    countryTargetX.value = activeCountryFlagTarget.bounds.x;
    countryTargetY.value = activeCountryFlagTarget.bounds.y;
    countryTargetW.value = activeCountryFlagTarget.bounds.width;
    countryTargetH.value = activeCountryFlagTarget.bounds.height;
    if (reducedMotion) {
      countryFlagWipe.value = 1;
    } else {
      countryFlagWipe.value = withTiming(1, {
        duration: MotionTokens.duration.slow,
        easing: MotionTokens.easing.emphasized,
      });
    }
  }, [
    activeCountryFlagTarget,
    countryFlagWipe,
    countryTargetH,
    countryTargetW,
    countryTargetX,
    countryTargetY,
    reducedMotion,
  ]);

  const countryFlagWipeProps = useAnimatedProps(() => ({
    x: countryTargetX.value,
    y: countryTargetY.value,
    width: Math.max(0, countryTargetW.value * countryFlagWipe.value),
    height: Math.max(0, countryTargetH.value),
  }));

  const divFlagWipeProps = useAnimatedProps(() => ({
    x: divTargetX.value,
    y: divTargetY.value,
    width: Math.max(0, divTargetW.value * divFlagWipe.value),
    height: Math.max(0, divTargetH.value),
  }));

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

  const hasInitializedCameraRef = useRef(false);
  const prevSelectedStateRef = useRef<string | null>(null);

  useEffect(() => {
    if (!hasInitializedCameraRef.current) {
      hasInitializedCameraRef.current = true;
      prevSelectedStateRef.current = selectedTerritory?.id ?? null;
      setCamera(brazilOverviewCamera);
      return;
    }

    const prevStateId = prevSelectedStateRef.current;
    prevSelectedStateRef.current = selectedTerritory?.id ?? null;

    if (selectedTerritory) {
      const target = computeFocusCamera(selectedTerritory.bounds, selectedTerritory.centroid, {
        width,
        height,
      });
      setCamera(target);
      return;
    }

    // Só retorna para a visão geral do Brasil quando o usuário sai de uma UF brasileira.
    // Nunca sobrescreve a câmera ao fechar o Country Experience ou dar zoom em UY/PY!
    if (prevStateId !== null && !selectedCountryEntityId && !activeExperienceEntityId) {
      setCamera(brazilOverviewCamera);
    }
  }, [activeExperienceEntityId, brazilOverviewCamera, height, selectedCountryEntityId, selectedTerritory, setCamera, width]);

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
      if (event.key !== 'Escape') return;
      const store = useAtlasStore.getState();
      if (store.activeExperienceEntityId) {
        closeCountryExperience();
        // Volta suavemente para o modo continente em vez de pular de volta ao Brasil
        setCamera({ scale: 1, translateX: 0, translateY: 0 });
      } else if (store.selectedStateId) {
        selectState(null);
      } else if (store.selectedDivisionId) {
        selectDivision(null);
      } else if (store.selectedCountryEntityId) {
        selectCountry(null);
        setCamera({ scale: 1, translateX: 0, translateY: 0 });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeCountryExperience, selectCountry, selectDivision, selectState, setCamera]);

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
            target?: EventTarget | null;
            currentTarget?: { getBoundingClientRect?: () => DOMRect };
          }) => {
            // Não zoomeia o mapa quando o usuário rola dentro do Country Experience
            if (useAtlasStore.getState().activeExperienceEntityId !== null) return;
            const target = e.target as { closest?: (sel: string) => Element | null } | null;
            if (target?.closest?.('[data-atlas-country-experience]')) return;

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
    if (activeExperienceEntityId) {
      closeCountryExperience();
      return;
    }
    if (selectedStateId) selectState(null);
    if (selectedDivisionId) selectDivision(null);
    else if (selectedCountryEntityId) selectCountry(null);
  };

  const handleNeighborPress = (neighbor: ProjectedNeighbor) => {
    if (isDragInProgressOrRecent()) return;
    const entityId = AVAILABLE_NEIGHBOR_ENTITY_IDS[neighbor.id];
    if (entityId) {
      // Na visão continental (célula única), clicar no país abre o Country Experience (66% à direita).
      openCountryExperience(entityId);
    }
  };

  const handleExploreCountryDivisions = (entityId: string) => {
    closeCountryExperience();
    if (entityId === 'country:bra') {
      selectCountry(null);
      setCamera(brazilOverviewCamera);
      return;
    }
    if (entityId === 'country:ury' && uruguayNeighbor) {
      selectCountry(null);
      setCamera(
        computeCountryFocusCamera(uruguayNeighbor.bounds, uruguayNeighbor.centroid, {
          width,
          height,
        }),
      );
      return;
    }
    if (entityId === 'country:pry' && paraguayNeighbor) {
      selectCountry(null);
      setCamera(
        computeCountryFocusCamera(
          paraguayNeighbor.bounds,
          paraguayNeighbor.centroid,
          { width, height },
          4.2,
        ),
      );
    }
  };

  const handleLocateDivisionFromExperience = (entityId: string, divisionCode: string) => {
    closeCountryExperience();
    if (entityId === 'country:ury' && uruguayNeighbor) {
      selectCountry('country:ury');
      selectDivision(`country:ury:${divisionCode}`);
      setCamera(
        computeCountryFocusCamera(uruguayNeighbor.bounds, uruguayNeighbor.centroid, {
          width,
          height,
        }),
      );
      return;
    }
    if (entityId === 'country:pry' && paraguayNeighbor) {
      selectCountry('country:pry');
      selectDivision(`country:pry:${divisionCode}`);
      setCamera(
        computeCountryFocusCamera(
          paraguayNeighbor.bounds,
          paraguayNeighbor.centroid,
          { width, height },
          4.2,
        ),
      );
    }
  };

  const handleDivisionPress = (
    divisionId: string,
    countryEntityId: 'country:ury' | 'country:pry' = 'country:ury',
  ) => {
    if (isDragInProgressOrRecent()) return;
    if (selectedCountryEntityId !== countryEntityId) {
      selectCountry(countryEntityId);
    }
    selectDivision(divisionId);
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
              {activeCountryFlagTarget && (
                <>
                  <ClipPath key={`country-clip-${activeCountryFlagTarget.entityId}`} id="selected-country-flag-clip">
                    <Path d={activeCountryFlagTarget.d} />
                  </ClipPath>
                  <ClipPath id="selected-country-flag-wipe">
                    <AnimatedRect animatedProps={countryFlagWipeProps} />
                  </ClipPath>
                </>
              )}
              {selectedDivisionObj && (
                <>
                  <ClipPath key={`div-clip-${selectedDivisionObj.id}`} id="selected-division-flag-clip">
                    <Path d={selectedDivisionObj.d} />
                  </ClipPath>
                  <ClipPath id="selected-division-flag-wipe">
                    <AnimatedRect animatedProps={divFlagWipeProps} />
                  </ClipPath>
                </>
              )}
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

            {/* Países vizinhos + Guiana Francesa (revelação orgânica a partir do Brasil) */}
            <G>
              {(() => {
                const focusedCountryId =
                  uruguayReveal >= 0.35
                    ? 'country:ury'
                    : paraguayReveal >= 0.35
                      ? 'country:pry'
                      : activeExperienceEntityId ?? selectedCountryEntityId ?? null;
                return neighbors.map((neighbor) => {
                  const entityId = AVAILABLE_NEIGHBOR_ENTITY_IDS[neighbor.id];
                  const isAvailable = Boolean(entityId);
                  const isDimmed = Boolean(focusedCountryId && entityId !== focusedCountryId);
                  return (
                    <OrganicNeighbor
                      key={`neighbor-${neighbor.id}`}
                      neighbor={neighbor}
                      isContinentView={isContinentView}
                      isHovered={hoveredNeighbor?.id === neighbor.id}
                      isSelected={Boolean(entityId && selectedCountryEntityId === entityId)}
                      isAvailable={isAvailable}
                      isDimmed={isDimmed}
                      revealProgress={
                        neighbor.id === '858'
                          ? uruguayReveal
                          : neighbor.id === '600'
                            ? paraguayReveal
                            : 0
                      }
                      strokeCompensation={strokeCompensation}
                      selectedStateId={selectedStateId}
                      palette={palette}
                      reducedMotion={reducedMotion}
                      onHover={setHoveredNeighbor}
                      onPress={handleNeighborPress}
                    />
                  );
                });
              })()}
            </G>

            {/* Subdivisões in-place do Paraguai (17 departamentos + Asunción) */}
            {paraguayReveal > 0 && (
              <G
                opacity={paraguayReveal}
                pointerEvents={paraguayReveal >= 0.35 ? 'auto' : 'none'}
              >
                {paraguayInPlaceDivisions.map((div, idx) => {
                  const isDivSelected = selectedDivisionId === div.id;
                  const isDivHovered = hoveredDivision?.id === div.id;
                  const toneKeys = ['norte', 'nordeste', 'centro-oeste', 'sudeste', 'sul'] as const;
                  const tone = palette.regions[toneKeys[idx % toneKeys.length]];
                  const webProps =
                    Platform.OS === 'web'
                      ? ({
                          onPointerEnter: () => setHoveredDivision(div),
                          onPointerLeave: () => setHoveredDivision(null),
                          style: { cursor: 'pointer' },
                        } as Record<string, unknown>)
                      : {};

                  return (
                    <Path
                      key={`in-place-py-${div.id}`}
                      d={div.d}
                      fill={isDivSelected ? palette.accent.primary : isDivHovered ? tone.hover : tone.fill}
                      fillOpacity={selectedDivisionId && !isDivSelected ? 0.58 : 1}
                      stroke={
                        isDivSelected
                          ? palette.territory.borderSelected
                          : isDivHovered
                            ? palette.territory.borderHover
                            : palette.territory.border
                      }
                      strokeWidth={(isDivSelected ? 1.8 : isDivHovered ? 1.3 : 0.75) * strokeCompensation}
                      strokeLinejoin="round"
                      onPress={() => handleDivisionPress(div.id, 'country:pry')}
                      {...webProps}
                    />
                  );
                })}

                {paraguayInPlaceDivisions
                  .filter((d) => d.officialCode === 'PY-ASU')
                  .map((asu) => (
                    <Circle
                      key="in-place-asu-hit"
                      cx={asu.centroid[0]}
                      cy={asu.centroid[1]}
                      r={3.5}
                      fill="transparent"
                      onPress={() => handleDivisionPress(asu.id, 'country:pry')}
                      {...(Platform.OS === 'web'
                        ? ({
                            onPointerEnter: () => setHoveredDivision(asu),
                            onPointerLeave: () => setHoveredDivision(null),
                            style: { cursor: 'pointer' },
                          } as Record<string, unknown>)
                        : {})}
                    />
                  ))}

                {paraguayReveal >= 0.72 && (
                  <G pointerEvents="none" opacity={Math.min(1, (paraguayReveal - 0.72) / 0.28)}>
                    {paraguayInPlaceDivisions.map((div) => {
                      const isDivSelected = selectedDivisionId === div.id;
                      const isDivHovered = hoveredDivision?.id === div.id;
                      return (
                        <SvgText
                          key={`in-place-py-lbl-${div.id}`}
                          x={div.centroid[0]}
                          y={div.centroid[1] + 1.1}
                          fill={isDivSelected ? '#FFFFFF' : palette.text.primary}
                          stroke={isDivSelected ? '#0F172A' : 'none'}
                          strokeWidth={isDivSelected ? 0.55 : 0}
                          fontSize={(isDivSelected || isDivHovered ? 2.8 : 2.3) * (camera.scale >= 6 ? 0.92 : 1)}
                          fontWeight={isDivSelected || isDivHovered ? '800' : '700'}
                          textAnchor="middle"
                        >
                          {getParaguayAbbreviation(div.officialCode)}
                        </SvgText>
                      );
                    })}
                  </G>
                )}
              </G>
            )}

            {/* Subdivisões in-place do Uruguai (Opção A — revelação contínua e reversível no zoom) */}
            {uruguayReveal > 0 && (
              <G
                opacity={uruguayReveal}
                pointerEvents={uruguayReveal >= 0.35 ? 'auto' : 'none'}
              >
                {uruguayInPlaceDivisions.map((div, idx) => {
                  const isDivSelected = selectedDivisionId === div.id;
                  const isDivHovered = hoveredDivision?.id === div.id;
                  const toneKeys = ['norte', 'nordeste', 'centro-oeste', 'sudeste', 'sul'] as const;
                  const tone = palette.regions[toneKeys[idx % toneKeys.length]];
                  const webProps =
                    Platform.OS === 'web'
                      ? ({
                          onPointerEnter: () => setHoveredDivision(div),
                          onPointerLeave: () => setHoveredDivision(null),
                          style: { cursor: 'pointer' },
                        } as Record<string, unknown>)
                      : {};

                  return (
                    <Path
                      key={`in-place-${div.id}`}
                      d={div.d}
                      fill={isDivSelected ? palette.accent.primary : isDivHovered ? tone.hover : tone.fill}
                      fillOpacity={selectedDivisionId && !isDivSelected ? 0.58 : 1}
                      stroke={
                        isDivSelected
                          ? palette.territory.borderSelected
                          : isDivHovered
                            ? palette.territory.borderHover
                            : palette.territory.border
                      }
                      strokeWidth={(isDivSelected ? 1.8 : isDivHovered ? 1.3 : 0.75) * strokeCompensation}
                      strokeLinejoin="round"
                      onPress={() => handleDivisionPress(div.id)}
                      {...webProps}
                    />
                  );
                })}

                {/* Alvo ampliado para Montevidéu (menor departamento do Uruguai) */}
                {uruguayInPlaceDivisions
                  .filter((d) => d.officialCode === 'UY-MO')
                  .map((mvd) => (
                    <Circle
                      key="in-place-mvd-hit"
                      cx={mvd.centroid[0]}
                      cy={mvd.centroid[1]}
                      r={3.2}
                      fill="transparent"
                      onPress={() => handleDivisionPress(mvd.id)}
                      {...(Platform.OS === 'web'
                        ? ({
                            onPointerEnter: () => setHoveredDivision(mvd),
                            onPointerLeave: () => setHoveredDivision(null),
                            style: { cursor: 'pointer' },
                          } as Record<string, unknown>)
                        : {})}
                    />
                  ))}

                {/* Limite contestado (Rincón de Artigas) — traço discreto e não clicável */}
                {uruguayInPlaceContested && (
                  <Path
                    d={uruguayInPlaceContested.d}
                    fill={palette.neighbor.fill}
                    fillOpacity={0.7}
                    stroke={isDark ? '#FBBF24' : '#B45309'}
                    strokeWidth={0.9 * strokeCompensation}
                    strokeDasharray="1.8 1.2"
                    pointerEvents="none"
                  />
                )}

                {/* Siglas dos departamentos aparecem quando o zoom já oferece leitura confortável */}
                {uruguayReveal >= 0.72 && (
                  <G pointerEvents="none" opacity={Math.min(1, (uruguayReveal - 0.72) / 0.28)}>
                    {uruguayInPlaceDivisions.map((div) => {
                      const isDivSelected = selectedDivisionId === div.id;
                      const isDivHovered = hoveredDivision?.id === div.id;
                      return (
                        <SvgText
                          key={`in-place-lbl-${div.id}`}
                          x={div.centroid[0]}
                          y={div.centroid[1] + 1.1}
                          fill={isDivSelected ? '#FFFFFF' : palette.text.primary}
                          fontSize={(isDivSelected || isDivHovered ? 3.2 : 2.6) * (camera.scale >= 6 ? 0.92 : 1)}
                          fontWeight={isDivSelected || isDivHovered ? '800' : '700'}
                          textAnchor="middle"
                        >
                          {div.officialCode.replace('UY-', '')}
                        </SvgText>
                      );
                    })}
                  </G>
                )}
              </G>
            )}

            {/* 27 territórios independentes (dissolvem completamente na unificação para não vazar cor sob o Brasil dimmed) */}
            <G
              opacity={Math.max(0, 1 - unifyProgress * 1.45)}
              pointerEvents={unifyProgress >= 0.65 ? 'none' : 'auto'}
            >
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
                    strokeOpacity={(isOtherSelected ? 0.55 : 1) * statesBorderOpacity}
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

            {/* Bandeira oficial "pintada" progressivamente dentro da divisão selecionada (UY / PY) */}
            {selectedDivisionObj && selectedDivisionFlagUrl && (
              <G key={`div-flag-layer-${selectedDivisionObj.id}`} pointerEvents="none">
                <G clipPath="url(#selected-division-flag-clip)">
                  <G clipPath="url(#selected-division-flag-wipe)">
                    <SvgImage
                      key={`div-flag-img-${selectedDivisionObj.id}`}
                      href={selectedDivisionFlagUrl}
                      x={selectedDivisionObj.bounds.x - 0.5}
                      y={selectedDivisionObj.bounds.y - 0.5}
                      width={selectedDivisionObj.bounds.width + 1}
                      height={selectedDivisionObj.bounds.height + 1}
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </G>
                </G>
                <Path
                  d={selectedDivisionObj.d}
                  fill="none"
                  stroke={palette.accent.primary}
                  strokeWidth={3.8 * strokeCompensation}
                  strokeOpacity={isDark ? 0.48 : 0.32}
                  strokeLinejoin="round"
                />
                <Path
                  d={selectedDivisionObj.d}
                  fill="none"
                  stroke={palette.territory.borderSelected}
                  strokeWidth={1.3 * strokeCompensation}
                  strokeLinejoin="round"
                />
              </G>
            )}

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

            {/* Siglas das UFs nos centróides projetados (dissolvem progressivamente no zoom out) */}
            <G pointerEvents="none" opacity={statesLabelOpacity}>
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

            {/* Camada contínua de unificação do Brasil (cross-fade reversível sobre os 27 estados) */}
            {unifyProgress > 0 && (() => {
              const focusedCountryId =
                uruguayReveal >= 0.35
                  ? 'country:ury'
                  : paraguayReveal >= 0.35
                    ? 'country:pry'
                    : activeExperienceEntityId ?? selectedCountryEntityId ?? null;
              const isBrazilCellDimmed = Boolean(
                focusedCountryId && focusedCountryId !== 'country:bra',
              );
              return (
              <G pointerEvents={unifyProgress >= 0.65 ? 'auto' : 'none'}>
                <Path
                  key="brazil-continent-cell"
                  d={brazilCountry.d}
                  fill={
                    isBrazilCellDimmed
                      ? palette.neighbor.fill
                      : hoveredBrazilCell
                        ? palette.regions.norte.hover
                        : palette.regions.norte.fill
                  }
                  fillOpacity={unifiedFillOpacity * (isBrazilCellDimmed ? 0.48 : 1)}
                  stroke={
                    hoveredBrazilCell && !isBrazilCellDimmed
                      ? palette.territory.borderSelected
                      : isBrazilCellDimmed
                        ? palette.neighbor.border
                        : palette.territory.borderHover
                  }
                  strokeOpacity={unifiedBorderOpacity * (isBrazilCellDimmed ? 0.45 : 1)}
                  strokeWidth={(hoveredBrazilCell && !isBrazilCellDimmed ? 2.1 : 1.5) * strokeCompensation}
                  strokeLinejoin="round"
                  onPress={() => {
                    if (isDragInProgressOrRecent()) return;
                    setHoveredBrazilCell(false);
                    openCountryExperience('country:bra');
                  }}
                  {...(Platform.OS === 'web'
                    ? ({
                        onPointerEnter: () => setHoveredBrazilCell(true),
                        onPointerLeave: () => setHoveredBrazilCell(false),
                        style: {
                          cursor: unifyProgress >= 0.65 ? 'pointer' : 'default',
                          transition: 'fill 260ms ease-out, fill-opacity 280ms ease-out, stroke-opacity 280ms ease-out',
                        },
                      } as Record<string, unknown>)
                    : {})}
                />
                <G pointerEvents="none" opacity={unifiedLabelOpacity * (isBrazilCellDimmed ? 0.35 : 1)}>
                  <SvgText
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
              </G>
              );
            })()}

            {/* Bandeira nacional "pintada" por cima do país selecionado (Brasil, Uruguai ou Paraguai) */}
            {activeCountryFlagTarget &&
              !(activeCountryFlagTarget.entityId === 'country:ury' && uruguayReveal >= 0.35) &&
              !(activeCountryFlagTarget.entityId === 'country:pry' && paraguayReveal >= 0.35) && (
                <G key={`country-flag-layer-${activeCountryFlagTarget.entityId}`} pointerEvents="none">
                  <G clipPath="url(#selected-country-flag-clip)">
                    <G clipPath="url(#selected-country-flag-wipe)">
                      <SvgImage
                        key={`country-flag-img-${activeCountryFlagTarget.entityId}`}
                        href={activeCountryFlagTarget.flagUrl}
                        x={activeCountryFlagTarget.bounds.x - 1}
                        y={activeCountryFlagTarget.bounds.y - 1}
                        width={activeCountryFlagTarget.bounds.width + 2}
                        height={activeCountryFlagTarget.bounds.height + 2}
                        preserveAspectRatio="xMidYMid slice"
                      />
                    </G>
                  </G>
                  <Path
                    d={activeCountryFlagTarget.d}
                    fill="none"
                    stroke={palette.accent.primary}
                    strokeWidth={4.5 * strokeCompensation}
                    strokeOpacity={isDark ? 0.45 : 0.28}
                    strokeLinejoin="round"
                  />
                  <Path
                    d={activeCountryFlagTarget.d}
                    fill="none"
                    stroke={palette.territory.borderSelected}
                    strokeWidth={1.6 * strokeCompensation}
                    strokeLinejoin="round"
                  />
                </G>
              )}
          </Svg>
        </Animated.View>
      </GestureDetector>

      {/* Camada atmosférica sutil de profundidade */}
      <AtmosphereOverlay atmosphereProgress={atmosphereProgress} />

      {/* Identificação discreta no hover (Brasil) */}
      {unifyProgress < 0.65 && hoveredTerritory && hoveredTerritory.id !== selectedStateId && (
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
      {hoveredNeighbor && !hoveredTerritory && !hoveredDivision && (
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
            {hoveredNeighbor.id === '858'
              ? 'EXPLORAR · 19 DEPARTAMENTOS'
              : hoveredNeighbor.id === '600'
                ? 'EXPLORAR · 17 DEPARTAMENTOS'
                : hoveredNeighbor.type === 'territory'
                  ? 'TERRITÓRIO · EM BREVE'
                  : 'EM BREVE'}
          </Text>
        </Animated.View>
      )}

      {/* Identificação no hover dos departamentos do Uruguai (revelação in-place) */}
      {hoveredDivision && (
        <Animated.View
          entering={getTooltipEntering(reducedMotion)}
          exiting={getFadeExiting(reducedMotion)}
          style={[styles.tooltip, { backgroundColor: palette.surface.tooltipBg }]}
          pointerEvents="none"
        >
          <Text style={[styles.tooltipText, { color: palette.text.inverse }]}>
            {hoveredDivision.name} ({hoveredDivision.officialCode})
          </Text>
          <Text style={styles.tooltipSub}>
            {hoveredDivision.id.startsWith('country:pry:')
              ? 'PARAGUAI · DEPARTAMENTO'
              : 'URUGUAI · DEPARTAMENTO'}
          </Text>
        </Animated.View>
      )}
      {/* Country Experience (Fase 2 — atlas editorial de 66% à direita / tela cheia no mobile) */}
      <CountryExperienceShell
        onExploreCountryDivisions={handleExploreCountryDivisions}
        onLocateDivision={handleLocateDivisionFromExperience}
      />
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
