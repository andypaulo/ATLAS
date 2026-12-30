import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg, { Ellipse, Line } from 'react-native-svg';

import { useAtlasTheme } from '@/hooks/use-atlas-theme';

interface AtmosphereOverlayProps {
  /** Energia do vento (0..1) derivada da velocidade de scroll. */
  windEnergy: SharedValue<number>;
  /** Progresso de passagem das nuvens laterais (0 = fora, 1 = cruzando a tela). */
  cloudProgress: SharedValue<number>;
  /** Direção da viagem: -1 afastando (país → continente), 1 aproximando. */
  windDirection: SharedValue<number>;
}

/**
 * Camada atmosférica leve (pointerEvents="none") para dar sensação de voo:
 * - Linhas de vento discretas reativas à velocidade do scroll.
 * - Nuvens laterais suaves que cruzam a tela na transição País ↔ Continente.
 */
export function AtmosphereOverlay({
  windEnergy,
  cloudProgress,
  windDirection,
}: AtmosphereOverlayProps) {
  const { isDark } = useAtlasTheme();

  const windColor = isDark ? 'rgba(186, 230, 253, 0.34)' : 'rgba(255, 255, 255, 0.72)';
  const cloudFill = isDark ? '#1E3A5F' : '#FFFFFF';
  const cloudHighlight = isDark ? '#2B4E7A' : '#F0F9FF';

  const windLeftStyle = useAnimatedStyle(() => ({
    opacity: windEnergy.value * 0.85,
    transform: [
      { translateY: windDirection.value * (1 - windEnergy.value) * 32 },
      { scaleY: 0.85 + windEnergy.value * 0.45 },
    ],
  }));

  const windRightStyle = useAnimatedStyle(() => ({
    opacity: windEnergy.value * 0.85,
    transform: [
      { translateY: windDirection.value * (1 - windEnergy.value) * -28 },
      { scaleY: 0.85 + windEnergy.value * 0.45 },
    ],
  }));

  const cloudLeftStyle = useAnimatedStyle(() => ({
    opacity: cloudProgress.value * (isDark ? 0.42 : 0.72),
    transform: [
      { translateX: -220 + cloudProgress.value * 210 },
      { scale: 0.94 + cloudProgress.value * 0.08 },
    ],
  }));

  const cloudRightStyle = useAnimatedStyle(() => ({
    opacity: cloudProgress.value * (isDark ? 0.42 : 0.72),
    transform: [
      { translateX: 220 - cloudProgress.value * 210 },
      { scale: 0.94 + cloudProgress.value * 0.08 },
    ],
  }));

  return (
    <View style={styles.root} pointerEvents="none">
      {/* Vento esquerdo */}
      <Animated.View style={[styles.windLeft, windLeftStyle]}>
        <Svg width={120} height="100%" viewBox="0 0 120 800" preserveAspectRatio="none">
          <Line x1={26} y1={90} x2={26} y2={240} stroke={windColor} strokeWidth={1.6} strokeLinecap="round" />
          <Line x1={52} y1={210} x2={52} y2={420} stroke={windColor} strokeWidth={1.2} strokeLinecap="round" />
          <Line x1={38} y1={480} x2={38} y2={670} stroke={windColor} strokeWidth={1.8} strokeLinecap="round" />
          <Line x1={74} y1={310} x2={74} y2={490} stroke={windColor} strokeWidth={1} strokeLinecap="round" />
        </Svg>
      </Animated.View>

      {/* Vento direito */}
      <Animated.View style={[styles.windRight, windRightStyle]}>
        <Svg width={120} height="100%" viewBox="0 0 120 800" preserveAspectRatio="none">
          <Line x1={90} y1={130} x2={90} y2={310} stroke={windColor} strokeWidth={1.5} strokeLinecap="round" />
          <Line x1={64} y1={330} x2={64} y2={540} stroke={windColor} strokeWidth={1.2} strokeLinecap="round" />
          <Line x1={82} y1={520} x2={82} y2={710} stroke={windColor} strokeWidth={1.8} strokeLinecap="round" />
          <Line x1={44} y1={170} x2={44} y2={320} stroke={windColor} strokeWidth={1} strokeLinecap="round" />
        </Svg>
      </Animated.View>

      {/* Nuvem lateral esquerda (sem blur pesado para manter 60fps) */}
      <Animated.View style={[styles.cloudLeft, cloudLeftStyle]}>
        <Svg width={460} height={820} viewBox="0 0 460 820">
          <Ellipse cx={80} cy={170} rx={210} ry={115} fill={cloudFill} opacity={0.82} />
          <Ellipse cx={150} cy={290} rx={220} ry={125} fill={cloudHighlight} opacity={0.78} />
          <Ellipse cx={60} cy={470} rx={230} ry={145} fill={cloudFill} opacity={0.85} />
          <Ellipse cx={140} cy={640} rx={210} ry={130} fill={cloudHighlight} opacity={0.8} />
        </Svg>
      </Animated.View>

      {/* Nuvem lateral direita */}
      <Animated.View style={[styles.cloudRight, cloudRightStyle]}>
        <Svg width={460} height={820} viewBox="0 0 460 820">
          <Ellipse cx={380} cy={180} rx={210} ry={120} fill={cloudFill} opacity={0.82} />
          <Ellipse cx={300} cy={340} rx={225} ry={130} fill={cloudHighlight} opacity={0.78} />
          <Ellipse cx={400} cy={510} rx={230} ry={140} fill={cloudFill} opacity={0.85} />
          <Ellipse cx={310} cy={660} rx={210} ry={125} fill={cloudHighlight} opacity={0.8} />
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
  windLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 120,
  },
  windRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 120,
  },
  cloudLeft: {
    position: 'absolute',
    left: -120,
    top: -40,
    bottom: -40,
    justifyContent: 'center',
  },
  cloudRight: {
    position: 'absolute',
    right: -120,
    top: -40,
    bottom: -40,
    justifyContent: 'center',
  },
});
