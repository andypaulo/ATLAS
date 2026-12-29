import { ArrowLeft, Compass, Globe2, Moon, MoonStar } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { SurfacePanel } from '@/components/ui/surface-panel';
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

/** Cabeçalho discreto do ATLAS com logo, escala atual, botão de tema e retorno de histórico. */
export function HeaderBar() {
  const scale = useAtlasStore((s) => s.scale);
  const historyLength = useAtlasStore((s) => s.history.length);
  const goBack = useAtlasStore((s) => s.goBack);
  const { palette, isDark, toggleTheme } = useAtlasTheme();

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
            {SCALE_LABELS[scale]}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
          onPress={toggleTheme}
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
          {isDark ? (
            <MoonStar size={16} color="#FBBF24" fill="#FBBF24" />
          ) : (
            <Moon size={16} color={palette.text.secondary} />
          )}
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
