import type { ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomControls } from '@/components/layout/bottom-controls';
import { ContextPanel } from '@/components/layout/context-panel';
import { CountryContextPanel } from '@/components/layout/country-context-panel';
import { HeaderBar } from '@/components/layout/header-bar';
import { SearchBar } from '@/components/layout/search-bar';
import { RegionFilterBar } from '@/components/navigation/region-filter-bar';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Spacing } from '@/styles/tokens';

interface AtlasShellProps {
  children: ReactNode;
}

/**
 * Shell principal do ATLAS.
 * Mantém o mapa como protagonista em 100% da viewport sobre o oceano batimétrico,
 * deixando o ContextPanel livre para se ancorar diretamente ao estado clicado.
 */
export function AtlasShell({ children }: AtlasShellProps) {
  const { width } = useWindowDimensions();
  const isWide = width >= 900;
  const { palette } = useAtlasTheme();
  const hasCountryExperience = useAtlasStore((s) => s.activeExperienceEntityId !== null);

  return (
    <View style={[styles.root, { backgroundColor: palette.ocean.base }]}>
      {/* Camada do mapa em tela cheia */}
      <View style={styles.mapCanvas}>{children}</View>

      {/* Camada do painel contextual ancorado ao estado selecionado */}
      <View
        style={[styles.panelLayer, !isWide && styles.panelLayerMobile]}
        pointerEvents="box-none"
      >
        <ContextPanel />
        <CountryContextPanel />
      </View>

      {/* Overlays flutuantes (pointerEvents="box-none" preserva interação com o mapa) */}
      <SafeAreaView style={styles.overlay} pointerEvents="box-none">
        <View style={styles.topRow} pointerEvents="box-none">
          <View style={styles.headerWrap} pointerEvents="box-none">
            <HeaderBar />
          </View>
          {!hasCountryExperience && (
            <View style={styles.searchWrap} pointerEvents="box-none">
              <SearchBar />
            </View>
          )}
        </View>

        <View style={styles.bottomRow} pointerEvents="box-none">
          <BottomControls />
          <RegionFilterBar />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  mapCanvas: {
    ...StyleSheet.absoluteFill,
  },
  panelLayer: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingBottom: 72,
    zIndex: 20,
  },
  panelLayerMobile: {
    paddingBottom: 116,
  },
  overlay: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: 'space-between',
    zIndex: 30,
  },
  topRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    zIndex: 30,
  },
  headerWrap: {
    flexShrink: 0,
  },
  searchWrap: {
    flex: 1,
    minWidth: 220,
    alignItems: 'flex-end',
  },
  bottomRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
});
