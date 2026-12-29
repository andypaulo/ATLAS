import { X } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { SurfacePanel } from '@/components/ui/surface-panel';
import { BRAZIL_STATE_INDEX } from '@/data/states/brazil-index';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Palette, Spacing, Typography } from '@/styles/tokens';

/**
 * Painel contextual de informações do território.
 * Visível apenas quando há uma unidade federativa selecionada.
 */
export function ContextPanel() {
  const selectedStateId = useAtlasStore((s) => s.selectedStateId);
  const selectState = useAtlasStore((s) => s.selectState);

  if (!selectedStateId) return null;
  const meta = BRAZIL_STATE_INDEX[selectedStateId];

  return (
    <SurfacePanel style={styles.panel}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>
            {meta ? `${meta.regionId.toUpperCase()} · IBGE ${meta.id}` : 'TERRITÓRIO SELECIONADO'}
          </Text>
          <Text style={styles.title}>
            {meta ? `${meta.name} (${meta.abbreviation})` : `UF #${selectedStateId}`}
          </Text>
        </View>
        <IconButton
          accessibilityLabel="Fechar painel de detalhes"
          onPress={() => selectState(null)}
        >
          <X size={16} color={Palette.text.secondary} />
        </IconButton>
      </View>
      <Text style={styles.placeholder}>
        Dados oficiais do IBGE, bandeira e curiosidades serão carregados na Fase 4.
      </Text>
    </SurfacePanel>
  );
}

const styles = StyleSheet.create({
  panel: {
    padding: Spacing.lg,
    width: '100%',
    maxWidth: 360,
    gap: Spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Palette.accent.primary,
  },
  title: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.lg,
    fontWeight: '700',
    color: Palette.text.primary,
  },
  placeholder: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.sm,
    lineHeight: 20,
    color: Palette.text.secondary,
  },
});
