import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { useAtlasTheme } from '@/hooks/use-atlas-theme';

interface AtmosphereOverlayProps {
  /** Progresso contínuo da escala continental (0 = Brasil, 1 = América do Sul). */
  atmosphereProgress: SharedValue<number>;
}

const AMBIENT_PARTICLES = [
  { cx: 110, cy: 140, r: 1.6, o: 0.28 },
  { cx: 290, cy: 620, r: 1.2, o: 0.22 },
  { cx: 840, cy: 190, r: 1.4, o: 0.26 },
  { cx: 920, cy: 520, r: 1.8, o: 0.24 },
  { cx: 180, cy: 410, r: 1.1, o: 0.2 },
  { cx: 760, cy: 680, r: 1.3, o: 0.24 },
  { cx: 640, cy: 90, r: 1.2, o: 0.22 },
  { cx: 430, cy: 710, r: 1.5, o: 0.2 },
];

/**
 * Camada atmosférica sutil de profundidade (pointerEvents="none"):
 * - Leve mudança de iluminação entre a escala nacional e a continental.
 * - Partículas quase imperceptíveis que acompanham a identidade do ATLAS.
 * Nunca cobre nem esconde o mapa durante a transição.
 */
export function AtmosphereOverlay({ atmosphereProgress }: AtmosphereOverlayProps) {
  const { isDark } = useAtlasTheme();

  const glowColor = isDark ? '#38BDF8' : '#FFFFFF';
  const edgeTint = isDark ? '#020617' : '#BAE6FD';
  const particleColor = isDark ? '#BAE6FD' : '#FFFFFF';

  const lightingStyle = useAnimatedStyle(() => ({
    opacity: 0.08 + atmosphereProgress.value * 0.14,
    transform: [{ scale: 1.04 - atmosphereProgress.value * 0.04 }],
  }));

  const particlesStyle = useAnimatedStyle(() => ({
    opacity: 0.18 + atmosphereProgress.value * 0.32,
    transform: [{ translateY: (1 - atmosphereProgress.value) * 14 }],
  }));

  return (
    <View style={styles.root} pointerEvents="none">
      {/* Iluminação atmosférica suave (dá profundidade entre fundo e territórios) */}
      <Animated.View style={[styles.layer, lightingStyle]}>
        <Svg width="100%" height="100%" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
          <Defs>
            <RadialGradient id="atlas-atmo-glow" cx="50%" cy="48%" r="58%">
              <Stop offset="0%" stopColor={glowColor} stopOpacity="0.35" />
              <Stop offset="68%" stopColor={glowColor} stopOpacity="0" />
              <Stop offset="100%" stopColor={edgeTint} stopOpacity="0.38" />
            </RadialGradient>
          </Defs>
          <Rect x={0} y={0} width={1000} height={800} fill="url(#atlas-atmo-glow)" />
        </Svg>
      </Animated.View>

      {/* Partículas quase imperceptíveis */}
      <Animated.View style={[styles.layer, particlesStyle]}>
        <Svg width="100%" height="100%" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
          {AMBIENT_PARTICLES.map((p) => (
            <Circle
              key={`${p.cx}-${p.cy}`}
              cx={p.cx}
              cy={p.cy}
              r={p.r}
              fill={particleColor}
              opacity={p.o}
            />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
    zIndex: 12,
  },
  layer: {
    ...StyleSheet.absoluteFill,
  },
});
