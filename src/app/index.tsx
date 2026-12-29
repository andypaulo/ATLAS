import { StyleSheet, Text, View } from 'react-native';

import { AtlasShell } from '@/components/layout/atlas-shell';
import { Palette, Spacing, Typography } from '@/styles/tokens';

/**
 * Tela principal do ATLAS.
 * Na Fase 1, exibe o oceano batimétrico e o shell de navegação pronto para
 * receber o motor cartográfico brasileiro (27 UFs) na Fase 2.
 */
export default function AtlasHomeScreen() {
  return (
    <AtlasShell>
      <View style={styles.oceanStage}>
        <Text style={styles.oceanLabel}>ATLANTIC OCEAN</Text>
        <Text style={styles.stageHint}>
          Motor cartográfico (27 UFs · IBGE) será acoplado na Fase 2
        </Text>
      </View>
    </AtlasShell>
  );
}

const styles = StyleSheet.create({
  oceanStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Palette.ocean.base,
  },
  oceanLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.sm,
    fontWeight: '600',
    letterSpacing: 4,
    color: Palette.ocean.label,
  },
  stageHint: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    color: Palette.text.muted,
  },
});
