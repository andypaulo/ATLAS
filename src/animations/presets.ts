import { FadeIn, FadeInDown, FadeInRight, FadeOut } from 'react-native-reanimated';

import { MotionTokens } from '@/animations/tokens';

/**
 * Presets reutilizáveis do subsistema de motion do ATLAS.
 * Mantém durações e curvas consistentes e respeita prefers-reduced-motion.
 */
export function getPanelEntering(reducedMotion: boolean) {
  if (reducedMotion) return undefined;
  return FadeInRight.duration(MotionTokens.duration.normal).easing(MotionTokens.easing.emphasized);
}

export function getStaggeredItemEntering(index: number, reducedMotion: boolean) {
  if (reducedMotion) return undefined;
  return FadeInDown.duration(MotionTokens.duration.normal)
    .delay(Math.min(index, 4) * 45)
    .easing(MotionTokens.easing.standard);
}

export function getDropdownEntering(reducedMotion: boolean) {
  if (reducedMotion) return undefined;
  return FadeIn.duration(MotionTokens.duration.fast).easing(MotionTokens.easing.standard);
}

export function getTooltipEntering(reducedMotion: boolean) {
  if (reducedMotion) return undefined;
  return FadeIn.duration(140);
}

export function getFadeExiting(reducedMotion: boolean) {
  if (reducedMotion) return undefined;
  return FadeOut.duration(MotionTokens.duration.fast);
}
