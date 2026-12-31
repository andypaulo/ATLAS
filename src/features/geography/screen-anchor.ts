import { BRAZIL_VIEWBOX } from '@/features/geography/brazil-projection';
import type { CameraState } from '@/types/geography';

export interface PanelAnchor {
  left: number;
  top: number;
  side: 'right' | 'left';
  pointerTop: number;
}

interface Viewport {
  width: number;
  height: number;
}

interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

const GAP = 20;
const MARGIN_X = 16;
const SAFE_TOP = 76;
const SAFE_BOTTOM = 72;

export const MIN_CAMERA_ZOOM = 0.9;
export const MAX_CAMERA_ZOOM = 12;
/** Abaixo deste zoom, o mapa transiciona da escala Brasil (27 UFs) para América do Sul. */
export const CONTINENT_SCALE_THRESHOLD = 1.28;
export const TO_CONTINENT_THRESHOLD = 1.24;
export const TO_COUNTRY_THRESHOLD = 1.34;
/** Faixa contínua de zoom em que os 27 estados se unificam progressivamente em 1 célula. */
export const UNIFY_START_SCALE = 1.48;
export const UNIFY_END_SCALE = 1.12;
/** Faixa contínua de zoom em que o Uruguai revela seus 19 departamentos in-place. */
export const URUGUAY_REVEAL_START_SCALE = 2.0;
export const URUGUAY_REVEAL_END_SCALE = 3.4;

export function isPointNearBounds(
  point: [number, number],
  bounds: Bounds,
  padding = 0,
): boolean {
  return (
    point[0] >= bounds.x - padding &&
    point[0] <= bounds.x + bounds.width + padding &&
    point[1] >= bounds.y - padding &&
    point[1] <= bounds.y + bounds.height + padding
  );
}

/**
 * Retorna o progresso contínuo (0 = célula única do país, 1 = subdivisões ADM1 visíveis)
 * diretamente vinculado ao zoom atual da câmera. Totalmente reversível.
 */
export function computeCountryRevealProgress(
  scale: number,
  startScale: number,
  endScale: number,
): number {
  if (endScale <= startScale) return scale >= endScale ? 1 : 0;
  const raw = (scale - startScale) / (endScale - startScale);
  return Math.min(1, Math.max(0, raw));
}

/**
 * Retorna o progresso contínuo (0 = 27 estados divididos, 1 = Brasil unificado)
 * diretamente vinculado ao zoom atual da câmera. Totalmente reversível.
 */
export function computeUnificationProgress(
  scale: number,
  hasSelectedState: boolean,
): number {
  if (hasSelectedState) return 0;
  const raw = (UNIFY_START_SCALE - scale) / (UNIFY_START_SCALE - UNIFY_END_SCALE);
  return Math.min(1, Math.max(0, raw));
}

/**
 * Calcula zoom ancorado na posição exata do cursor para que o ponto geográfico
 * sob o mouse permaneça imóvel enquanto a câmera aproxima ou afasta.
 */
export function computeZoomAtPoint(
  prev: CameraState,
  factor: number,
  pointerX: number,
  pointerY: number,
  viewport: Viewport,
): CameraState {
  const nextScale = Math.min(MAX_CAMERA_ZOOM, Math.max(MIN_CAMERA_ZOOM, prev.scale * factor));
  if (nextScale <= 1) {
    return { scale: nextScale, translateX: 0, translateY: 0 };
  }

  const cx = viewport.width / 2;
  const cy = viewport.height / 2;
  const relX = pointerX - cx;
  const relY = pointerY - cy;
  const ratio = nextScale / prev.scale;

  return clampCamera({
    scale: nextScale,
    translateX: relX - (relX - prev.translateX) * ratio,
    translateY: relY - (relY - prev.translateY) * ratio,
  });
}

/**
 * Calcula a câmera inicial com enfoque no Brasil inteiro dentro da viewport.
 */
export function computeBrazilOverviewCamera(
  bounds: Bounds,
  centroid: [number, number],
  viewport: Viewport,
): CameraState {
  const fitScale = Math.min(
    viewport.width / BRAZIL_VIEWBOX.width,
    viewport.height / BRAZIL_VIEWBOX.height,
  );
  const offsetX = (viewport.width - BRAZIL_VIEWBOX.width * fitScale) / 2;
  const offsetY = (viewport.height - BRAZIL_VIEWBOX.height * fitScale) / 2;

  const targetScale = Math.min(
    (BRAZIL_VIEWBOX.width * 0.84) / Math.max(1, bounds.width),
    (BRAZIL_VIEWBOX.height * 0.84) / Math.max(1, bounds.height),
  );
  const scale = Math.min(2.2, Math.max(1.55, targetScale));

  const baseX = offsetX + centroid[0] * fitScale;
  const baseY = offsetY + centroid[1] * fitScale;
  const cx = viewport.width / 2;
  const cy = viewport.height / 2;

  return clampCamera({
    scale,
    translateX: -(baseX - cx) * scale,
    translateY: -(baseY - cy) * scale,
  });
}

/**
 * Limita translação proporcionalmente ao zoom para que o mapa nunca saia da tela
 * e retorne suavemente ao centro ao afastar (zoom out).
 */
export function clampCamera(camera: CameraState): CameraState {
  const scale = Math.min(MAX_CAMERA_ZOOM, Math.max(MIN_CAMERA_ZOOM, camera.scale));
  if (scale <= 1) {
    return { scale, translateX: 0, translateY: 0 };
  }
  const maxOffsetX = (scale - 1) * 460;
  const maxOffsetY = (scale - 1) * 380;
  return {
    scale,
    translateX: Math.min(maxOffsetX, Math.max(-maxOffsetX, camera.translateX)),
    translateY: Math.min(maxOffsetY, Math.max(-maxOffsetY, camera.translateY)),
  };
}

/**
 * Calcula a câmera cinematográfica para centralizar suavemente um estado na viewport,
 * ajustando o zoom proporcionalmente ao tamanho do território (ex: AM suave, DF próximo).
 */
export function computeFocusCamera(
  bounds: Bounds,
  centroid: [number, number],
  viewport: Viewport,
): CameraState {
  const fitScale = Math.min(
    viewport.width / BRAZIL_VIEWBOX.width,
    viewport.height / BRAZIL_VIEWBOX.height,
  );
  const offsetX = (viewport.width - BRAZIL_VIEWBOX.width * fitScale) / 2;
  const offsetY = (viewport.height - BRAZIL_VIEWBOX.height * fitScale) / 2;

  const stateW = Math.max(12, bounds.width);
  const stateH = Math.max(12, bounds.height);
  const fitRatio = Math.min(
    (BRAZIL_VIEWBOX.width * 0.42) / stateW,
    (BRAZIL_VIEWBOX.height * 0.42) / stateH,
  );
  const scale = Math.min(2.6, Math.max(1.4, fitRatio));

  const baseX = offsetX + centroid[0] * fitScale;
  const baseY = offsetY + centroid[1] * fitScale;
  const cx = viewport.width / 2;
  const cy = viewport.height / 2;

  // Desloca levemente para a esquerda em telas largas (painel à direita)
  // e para cima no mobile (bottom sheet compacto na base).
  const focusBiasX = viewport.width >= 900 ? -viewport.width * 0.08 : 0;
  const focusBiasY = viewport.width < 900 ? -viewport.height * 0.14 : 0;

  return clampCamera({
    scale,
    translateX: focusBiasX - (baseX - cx) * scale,
    translateY: focusBiasY - (baseY - cy) * scale,
  });
}

/**
 * Converte um ponto do viewBox SVG (960×820, xMidYMid meet) para coordenadas reais
 * da viewport, respeitando a transformação de câmera (origem central no React Native).
 */
export function viewBoxToScreen(
  x: number,
  y: number,
  viewport: Viewport,
  camera: CameraState,
): [number, number] {
  const fitScale = Math.min(
    viewport.width / BRAZIL_VIEWBOX.width,
    viewport.height / BRAZIL_VIEWBOX.height,
  );
  const offsetX = (viewport.width - BRAZIL_VIEWBOX.width * fitScale) / 2;
  const offsetY = (viewport.height - BRAZIL_VIEWBOX.height * fitScale) / 2;

  const baseX = offsetX + x * fitScale;
  const baseY = offsetY + y * fitScale;

  const cx = viewport.width / 2;
  const cy = viewport.height / 2;

  return [
    cx + (baseX - cx) * camera.scale + camera.translateX,
    cy + (baseY - cy) * camera.scale + camera.translateY,
  ];
}

/**
 * Inverso de `viewBoxToScreen`: converte um ponto da viewport (ex.: centro da tela)
 * para coordenadas do viewBox SVG (960×820), permitindo detectar qual país está em foco no zoom.
 */
export function screenToViewBox(
  screenX: number,
  screenY: number,
  viewport: Viewport,
  camera: CameraState,
): [number, number] {
  const fitScale = Math.min(
    viewport.width / BRAZIL_VIEWBOX.width,
    viewport.height / BRAZIL_VIEWBOX.height,
  );
  const offsetX = (viewport.width - BRAZIL_VIEWBOX.width * fitScale) / 2;
  const offsetY = (viewport.height - BRAZIL_VIEWBOX.height * fitScale) / 2;

  const cx = viewport.width / 2;
  const cy = viewport.height / 2;
  const safeScale = Math.max(0.001, camera.scale);

  const baseX = (screenX - cx - camera.translateX) / safeScale + cx;
  const baseY = (screenY - cy - camera.translateY) / safeScale + cy;

  return [(baseX - offsetX) / fitScale, (baseY - offsetY) / fitScale];
}

/**
 * Calcula a câmera cinematográfica para focar um país continental e revelar suas
 * subdivisões ADM1 confortavelmente dentro da área livre da viewport.
 */
export function computeCountryFocusCamera(
  bounds: Bounds,
  centroid: [number, number],
  viewport: Viewport,
  minScale = 5.2,
): CameraState {
  const fitScale = Math.min(
    viewport.width / BRAZIL_VIEWBOX.width,
    viewport.height / BRAZIL_VIEWBOX.height,
  );
  const offsetX = (viewport.width - BRAZIL_VIEWBOX.width * fitScale) / 2;
  const offsetY = (viewport.height - BRAZIL_VIEWBOX.height * fitScale) / 2;

  const targetScale = Math.min(
    (BRAZIL_VIEWBOX.width * 0.42) / Math.max(12, bounds.width),
    (BRAZIL_VIEWBOX.height * 0.46) / Math.max(12, bounds.height),
  );
  const scale = Math.min(MAX_CAMERA_ZOOM, Math.max(minScale, targetScale));

  const baseX = offsetX + centroid[0] * fitScale;
  const baseY = offsetY + centroid[1] * fitScale;
  const cx = viewport.width / 2;
  const cy = viewport.height / 2;

  const focusBiasX = viewport.width >= 900 ? -viewport.width * 0.1 : 0;
  const focusBiasY = viewport.width < 900 ? -viewport.height * 0.15 : 0;

  return clampCamera({
    scale,
    translateX: focusBiasX - (baseX - cx) * scale,
    translateY: focusBiasY - (baseY - cy) * scale,
  });
}

/**
 * Calcula a posição ancorada do painel contextual à direita do estado clicado,
 * acompanhando zoom e pan. Se não couber à direita (ex: litoral leste), inverte
 * automaticamente para a esquerda.
 */
export function computePanelAnchor(
  bounds: Bounds,
  centroid: [number, number],
  viewport: Viewport,
  camera: CameraState,
  panelWidth: number,
  panelHeight: number,
): PanelAnchor {
  const [leftScreen] = viewBoxToScreen(bounds.x, centroid[1], viewport, camera);
  const [rightScreen, centerYScreen] = viewBoxToScreen(
    bounds.x + bounds.width,
    centroid[1],
    viewport,
    camera,
  );

  let side: 'right' | 'left' = 'right';
  let left = rightScreen + GAP;

  if (left + panelWidth > viewport.width - MARGIN_X) {
    const candidateLeft = leftScreen - GAP - panelWidth;
    if (candidateLeft >= MARGIN_X) {
      side = 'left';
      left = candidateLeft;
    } else {
      left = Math.max(MARGIN_X, viewport.width - MARGIN_X - panelWidth);
    }
  }

  const maxTop = Math.max(SAFE_TOP, viewport.height - SAFE_BOTTOM - panelHeight);
  const idealTop = centerYScreen - panelHeight / 2;
  const top = Math.min(maxTop, Math.max(SAFE_TOP, idealTop));

  const pointerTop = Math.min(panelHeight - 28, Math.max(24, centerYScreen - top));

  return { left, top, side, pointerTop };
}
