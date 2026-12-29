/**
 * Subsistema de Motion Design do ATLAS.
 * Centraliza durações, curvas e respeito a prefers-reduced-motion.
 */

import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { Easing } from 'react-native-reanimated';

export const MotionTokens = {
  duration: {
    fast: 150,
    normal: 280,
    slow: 480,
    camera: 600,
  },
  easing: {
    standard: Easing.out(Easing.cubic),
    emphasized: Easing.bezier(0.22, 1, 0.36, 1),
  },
  spring: {
    camera: { damping: 20, stiffness: 180, mass: 0.9 },
    panel: { damping: 22, stiffness: 220, mass: 0.85 },
  },
} as const;

/**
 * Hook reativo para respeitar a preferência de movimento reduzido do sistema.
 */
export function useReducedMotionPreference(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduced(enabled);
    });

    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      (enabled) => setReduced(enabled),
    );

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  return reduced;
}
