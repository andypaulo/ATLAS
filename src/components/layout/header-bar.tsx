import { ArrowLeft, Compass, Globe2, Moon, MoonStar } from 'lucide-react-native';
import { useEffect, useMemo } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type GestureResponderEvent,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { MotionTokens, useReducedMotionPreference } from '@/animations/tokens';
import { IconButton } from '@/components/ui/icon-button';
import { SurfacePanel } from '@/components/ui/surface-panel';
import { getProjectedSouthAmericaNeighbors } from '@/features/geography/brazil-projection';
import {
  CONTINENT_SCALE_THRESHOLD,
  isPointNearBounds,
  screenToViewBox,
  URUGUAY_REVEAL_START_SCALE,
} from '@/features/geography/screen-anchor';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Radii, Spacing, Typography } from '@/styles/tokens';

const SCALE_LABELS = {
  country: 'Brasil · 27 UFs',
  region: 'Visão Regional',
  state: 'Unidade Federativa',
  continent: 'Continente',
  planet: 'Planeta',
} as const;

type ViewTransitionDoc = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
  };
};

/** Cabeçalho discreto do ATLAS com logo, escala atual, botão de tema animado e histórico. */
export function HeaderBar() {
  const { width, height } = useWindowDimensions();
  const scale = useAtlasStore((s) => s.scale);
  const selectedStateId = useAtlasStore((s) => s.selectedStateId);
  const selectedCountryEntityId = useAtlasStore((s) => s.selectedCountryEntityId);
  const selectedDivisionId = useAtlasStore((s) => s.selectedDivisionId);
  const camera = useAtlasStore((s) => s.camera);
  const cameraScale = camera.scale;
  const historyLength = useAtlasStore((s) => s.history.length);
  const goBack = useAtlasStore((s) => s.goBack);
  const { palette, isDark, toggleTheme } = useAtlasTheme();
  const neighbors = useMemo(() => getProjectedSouthAmericaNeighbors(), []);
  const uruguayBounds = useMemo(
    () => neighbors.find((n) => n.id === '858')?.bounds ?? null,
    [neighbors],
  );
  const paraguayBounds = useMemo(
    () => neighbors.find((n) => n.id === '600')?.bounds ?? null,
    [neighbors],
  );
  const centerVb = screenToViewBox(width / 2, height / 2, { width, height }, camera);
  const isZoomedOnUruguay = Boolean(
    uruguayBounds && cameraScale >= 1.9 && isPointNearBounds(centerVb, uruguayBounds, 12),
  );
  const isZoomedOnParaguay = Boolean(
    paraguayBounds && cameraScale >= 1.9 && isPointNearBounds(centerVb, paraguayBounds, 12),
  );
  const isContinentView =
    !selectedStateId &&
    !selectedCountryEntityId &&
    !isZoomedOnUruguay &&
    !isZoomedOnParaguay &&
    cameraScale < CONTINENT_SCALE_THRESHOLD;
  const scaleLabel =
    selectedCountryEntityId === 'country:ury' || isZoomedOnUruguay
      ? selectedDivisionId
        ? `Uruguai · ${selectedDivisionId.replace('country:ury:', '')}`
        : cameraScale >= URUGUAY_REVEAL_START_SCALE || selectedCountryEntityId === 'country:ury'
          ? 'Uruguai · 19 dep.'
          : 'Uruguai'
      : selectedCountryEntityId === 'country:pry' || isZoomedOnParaguay
        ? selectedDivisionId
          ? `Paraguai · ${selectedDivisionId.replace('country:pry:', '')}`
          : cameraScale >= URUGUAY_REVEAL_START_SCALE || selectedCountryEntityId === 'country:pry'
            ? 'Paraguai · 17 dep.'
            : 'Paraguai'
        : isContinentView
          ? 'América do Sul'
          : SCALE_LABELS[scale];
  const reducedMotion = useReducedMotionPreference();

  const iconRotation = useSharedValue(0);
  const iconScale = useSharedValue(1);

  useEffect(() => {
    if (reducedMotion) {
      iconRotation.value = 0;
      iconScale.value = 1;
      return;
    }
    iconRotation.value = isDark ? -32 : 24;
    iconScale.value = 0.78;
    iconRotation.value = withTiming(0, {
      duration: MotionTokens.duration.normal,
      easing: MotionTokens.easing.emphasized,
    });
    iconScale.value = withSpring(1, MotionTokens.spring.panel);
  }, [iconRotation, iconScale, isDark, reducedMotion]);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${iconRotation.value}deg` }, { scale: iconScale.value }],
  }));

  const handleToggleTheme = (event: GestureResponderEvent) => {
    if (Platform.OS !== 'web' || reducedMotion || typeof document === 'undefined') {
      toggleTheme();
      return;
    }

    const doc = document as ViewTransitionDoc;
    if (typeof doc.startViewTransition !== 'function') {
      toggleTheme();
      return;
    }

    const nativeEvent = event.nativeEvent as { pageX?: number; pageY?: number };
    const x = nativeEvent.pageX ?? 180;
    const y = nativeEvent.pageY ?? 36;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      toggleTheme();
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 2560,
            easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {
        // Fallback silencioso se o navegador cancelar a view transition
      });
  };

  return (
    <SurfacePanel style={styles.container}>
      <View style={styles.brand}>
        <View style={[styles.logoMark, { backgroundColor: palette.accent.primarySoft }]}>
          <Globe2 size={16} color={palette.accent.primary} />
        </View>
        <Text style={[styles.title, { color: palette.text.primary }]}>ATLAS</Text>
        <View style={[styles.scalePill, { backgroundColor: palette.surface.pill }]}>
          <Compass size={12} color={palette.text.secondary} />
          <Text style={[styles.scaleText, { color: palette.text.secondary }]}>
            {scaleLabel}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
          onPress={handleToggleTheme}
          style={({ pressed }) => [
            styles.themeBtn,
            isDark
              ? styles.themeBtnDark
              : {
                  backgroundColor: palette.surface.pill,
                  borderColor: palette.surface.border,
                },
            pressed && styles.pressed,
          ]}
        >
          <Animated.View style={animatedIconStyle}>
            {isDark ? (
              <MoonStar size={16} color="#FBBF24" fill="#FBBF24" />
            ) : (
              <Moon size={16} color={palette.text.secondary} />
            )}
          </Animated.View>
        </Pressable>

        {historyLength > 0 && (
          <IconButton accessibilityLabel="Voltar para seleção anterior" onPress={goBack}>
            <ArrowLeft size={16} color={palette.text.primary} />
          </IconButton>
        )}
      </View>
    </SurfacePanel>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  logoMark: {
    width: 28,
    height: 28,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.md,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  scalePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  scaleText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '600',
  },
  themeBtn: {
    width: 32,
    height: 32,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeBtnDark: {
    backgroundColor: 'rgba(251, 191, 36, 0.16)',
    borderColor: 'rgba(251, 191, 36, 0.55)',
    shadowColor: '#FBBF24',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.75,
    shadowRadius: 10,
    elevation: 6,
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.94 }],
  },
});
