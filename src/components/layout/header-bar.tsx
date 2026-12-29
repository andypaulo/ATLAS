import { ArrowLeft, Compass, Globe2 } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { SurfacePanel } from '@/components/ui/surface-panel';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Palette, Radii, Spacing, Typography } from '@/styles/tokens';

const SCALE_LABELS = {
  country: 'Brasil · 27 UFs',
  region: 'Visão Regional',
  state: 'Unidade Federativa',
  continent: 'Continente',
  planet: 'Planeta',
} as const;

/** Cabeçalho discreto do ATLAS com logo, escala atual e retorno de histórico. */
export function HeaderBar() {
  const scale = useAtlasStore((s) => s.scale);
  const historyLength = useAtlasStore((s) => s.history.length);
  const goBack = useAtlasStore((s) => s.goBack);

  return (
    <SurfacePanel style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.logoMark}>
          <Globe2 size={16} color={Palette.accent.primary} />
        </View>
        <Text style={styles.title}>ATLAS</Text>
        <View style={styles.scalePill}>
          <Compass size={12} color={Palette.text.secondary} />
          <Text style={styles.scaleText}>{SCALE_LABELS[scale]}</Text>
        </View>
      </View>

      {historyLength > 0 && (
        <IconButton accessibilityLabel="Voltar para seleção anterior" onPress={goBack}>
          <ArrowLeft size={16} color={Palette.text.primary} />
        </IconButton>
      )}
    </SurfacePanel>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logoMark: {
    width: 28,
    height: 28,
    borderRadius: Radii.sm,
    backgroundColor: Palette.accent.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.md,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: Palette.text.primary,
  },
  scalePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Palette.surface.pill,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  scaleText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '600',
    color: Palette.text.secondary,
  },
});
