import { Search, X } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput } from 'react-native';

import { SurfacePanel } from '@/components/ui/surface-panel';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Palette, Spacing, Typography } from '@/styles/tokens';

/** Barra superior secundária para busca rápida por estado ou capital. */
export function SearchBar() {
  const searchQuery = useAtlasStore((s) => s.searchQuery);
  const setSearchQuery = useAtlasStore((s) => s.setSearchQuery);

  return (
    <SurfacePanel muted style={styles.container}>
      <Search size={15} color={Palette.text.muted} />
      <TextInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Buscar estado ou capital..."
        placeholderTextColor={Palette.text.muted}
        accessibilityLabel="Buscar estado ou capital"
        style={styles.input}
        returnKeyType="search"
      />
      {searchQuery.length > 0 && (
        <Pressable
          accessibilityLabel="Limpar busca"
          onPress={() => setSearchQuery('')}
          hitSlop={8}
        >
          <X size={14} color={Palette.text.secondary} />
        </Pressable>
      )}
    </SurfacePanel>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    height: 40,
    maxWidth: 320,
    width: '100%',
  },
  input: {
    flex: 1,
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.sm,
    color: Palette.text.primary,
    paddingVertical: 0,
  },
});
