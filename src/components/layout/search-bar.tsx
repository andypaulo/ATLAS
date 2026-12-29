import { Search, X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';

import { getDropdownEntering, getFadeExiting } from '@/animations/presets';
import { useReducedMotionPreference } from '@/animations/tokens';
import { SurfacePanel } from '@/components/ui/surface-panel';
import { BRAZIL_STATE_FLAGS } from '@/data/states/brazil-flags';
import { BRAZIL_STATES } from '@/data/states/brazil-states';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Radii, Spacing, Typography } from '@/styles/tokens';
import { normalizeText } from '@/utils/format';

const ALL_STATES = Object.values(BRAZIL_STATES).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

/** Barra superior secundária com busca instantânea (sem acento) e foco discreto. */
export function SearchBar() {
  const [focused, setFocused] = useState(false);
  const searchQuery = useAtlasStore((s) => s.searchQuery);
  const setSearchQuery = useAtlasStore((s) => s.setSearchQuery);
  const selectState = useAtlasStore((s) => s.selectState);
  const reducedMotion = useReducedMotionPreference();
  const { palette } = useAtlasTheme();

  const normalized = normalizeText(searchQuery);

  const results = useMemo(() => {
    if (!normalized) return [];
    return ALL_STATES.filter(
      (st) =>
        normalizeText(st.name).includes(normalized) ||
        normalizeText(st.abbreviation).includes(normalized) ||
        normalizeText(st.capital).includes(normalized),
    ).slice(0, 6);
  }, [normalized]);

  const handleSelect = (stateId: string) => {
    selectState(stateId);
    setSearchQuery('');
  };

  const webInputAttr =
    Platform.OS === 'web'
      ? ({ dataSet: { atlasSearchInput: 'true' } } as Record<string, unknown>)
      : {};

  return (
    <View style={styles.wrapper}>
      <SurfacePanel
        muted
        style={[
          styles.container,
          focused && { borderColor: palette.accent.primary },
        ]}
      >
        <Search size={15} color={focused ? palette.accent.primary : palette.text.muted} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Buscar estado ou capital..."
          placeholderTextColor={palette.text.muted}
          accessibilityLabel="Buscar estado ou capital"
          style={[
            styles.input,
            { color: palette.text.primary },
            Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : undefined,
          ]}
          returnKeyType="search"
          {...webInputAttr}
        />
        {searchQuery.length > 0 && (
          <Pressable
            accessibilityLabel="Limpar busca"
            onPress={() => setSearchQuery('')}
            hitSlop={8}
          >
            <X size={14} color={palette.text.secondary} />
          </Pressable>
        )}
      </SurfacePanel>

      {normalized.length > 0 && (
        <Animated.View
          entering={getDropdownEntering(reducedMotion)}
          exiting={getFadeExiting(reducedMotion)}
          style={styles.dropdownWrap}
        >
          <SurfacePanel style={styles.dropdown}>
            {results.length === 0 ? (
              <Text style={[styles.empty, { color: palette.text.muted }]}>
                Nenhum estado ou capital encontrado.
              </Text>
            ) : (
              <ScrollView keyboardShouldPersistTaps="handled" style={styles.list}>
                {results.map((item) => (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    onPress={() => handleSelect(item.id)}
                    style={({ pressed }) => [
                      styles.resultRow,
                      pressed && { backgroundColor: palette.accent.primarySoft },
                    ]}
                  >
                    <Image
                      source={BRAZIL_STATE_FLAGS[item.id]}
                      style={[
                        styles.flagThumb,
                        {
                          borderColor: palette.surface.border,
                          backgroundColor: palette.surface.pill,
                        },
                      ]}
                      resizeMode="contain"
                    />
                    <View style={styles.resultMeta}>
                      <Text style={[styles.resultName, { color: palette.text.primary }]}>
                        {item.name}{' '}
                        <Text style={[styles.resultAbbr, { color: palette.text.muted }]}>
                          ({item.abbreviation})
                        </Text>
                      </Text>
                      <Text style={[styles.resultSub, { color: palette.text.secondary }]}>
                        Capital: {item.capital}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </ScrollView>
            )}
          </SurfacePanel>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    maxWidth: 320,
    zIndex: 40,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    height: 40,
  },
  input: {
    flex: 1,
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.sm,
    paddingVertical: 0,
    borderWidth: 0,
  },
  dropdownWrap: {
    position: 'absolute',
    top: 46,
    left: 0,
    right: 0,
  },
  dropdown: {
    paddingVertical: Spacing.xs,
    maxHeight: 280,
    overflow: 'hidden',
  },
  list: {
    maxHeight: 264,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  flagThumb: {
    width: 28,
    height: 20,
    borderRadius: Radii.sm / 2,
    borderWidth: 1,
  },
  resultMeta: {
    flex: 1,
  },
  resultName: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.sm,
    fontWeight: '600',
  },
  resultAbbr: {
    fontSize: Typography.size.xs,
  },
  resultSub: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
  },
  empty: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
});
