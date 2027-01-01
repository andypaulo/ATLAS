import { ExternalLink } from 'lucide-react-native';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import type { ContentSource } from '@/data/countries/ury/sources';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Spacing, Typography } from '@/styles/tokens';
import type { CountryExperienceData } from '@/types/country-experience';

interface SourcesSectionProps {
  sources: ContentSource[];
  experience: CountryExperienceData;
}

export function SourcesSection({ sources, experience }: SourcesSectionProps) {
  const { palette } = useAtlasTheme();
  const mediaList = Object.values(experience.media);

  const openUrl = (url: string) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      void Linking.openURL(url);
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={[styles.kicker, { color: palette.accent.primary }]}>Rastreabilidade</Text>
        <Text style={[styles.title, { color: palette.text.primary }]}>
          Fontes e referências
        </Text>
        <Text style={[styles.lead, { color: palette.text.secondary }]}>
          Dados estatísticos, registros históricos e licenças de imagem verificados com ano de
          referência explícito.
        </Text>
      </View>

      <View style={styles.group}>
        <Text style={[styles.groupTitle, { color: palette.text.muted }]}>
          Instituições, censos e bibliografia
        </Text>
        {sources.map((src) => (
          <Pressable
            key={src.id}
            onPress={() => openUrl(src.url)}
            style={({ pressed }) => [
              styles.row,
              { borderTopColor: palette.surface.border },
              pressed && { opacity: 0.72 },
            ]}
          >
            <View style={styles.rowMain}>
              <Text style={[styles.rowTitle, { color: palette.text.primary }]}>
                {src.institution}
              </Text>
              <Text style={[styles.rowSub, { color: palette.text.secondary }]}>{src.title}</Text>
              <Text style={[styles.rowMeta, { color: palette.text.muted }]}>
                {src.referenceYear ? `Referência: ${src.referenceYear} · ` : ''}
                Acesso: {src.accessDate}
              </Text>
            </View>
            <ExternalLink size={14} color={palette.text.muted} />
          </Pressable>
        ))}
      </View>

      <View style={styles.group}>
        <Text style={[styles.groupTitle, { color: palette.text.muted }]}>
          Créditos e licenças de mídia
        </Text>
        {mediaList.map((media) => (
          <Pressable
            key={media.id}
            onPress={() => openUrl(media.sourceUrl)}
            style={({ pressed }) => [
              styles.row,
              { borderTopColor: palette.surface.border },
              pressed && { opacity: 0.72 },
            ]}
          >
            <View style={styles.rowMain}>
              <Text style={[styles.rowTitle, { color: palette.text.primary }]}>{media.title}</Text>
              <Text style={[styles.rowMeta, { color: palette.text.muted }]}>
                {media.credit} · {media.license}
                {media.yearLabel ? ` · ${media.yearLabel}` : ''}
              </Text>
            </View>
            <ExternalLink size={14} color={palette.text.muted} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.xl,
  },
  header: {
    gap: 6,
  },
  kicker: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  lead: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14,
    lineHeight: 21,
  },
  group: {
    gap: 4,
  },
  groupTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    borderTopWidth: 1,
    paddingVertical: Spacing.sm + 2,
  },
  rowMain: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13.5,
    fontWeight: '700',
  },
  rowSub: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 12.5,
    lineHeight: 18,
  },
  rowMeta: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
  },
});
