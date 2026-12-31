import { StyleSheet, Text, View } from 'react-native';

import { MediaFigure } from '@/features/country-experience/components/media-figure';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Spacing, Typography } from '@/styles/tokens';
import type { CountryProfile } from '@/types/continental';
import type { CountryExperienceData } from '@/types/country-experience';

const CATEGORY_LABELS: Record<string, string> = {
  language: 'Idioma',
  heritage: 'Patrimônio',
  architecture: 'Arquitetura',
  tradition: 'Manifestação cultural',
  gastronomy: 'Gastronomia',
  symbol: 'Identidade',
  region: 'Diversidade regional',
};

interface CultureSectionProps {
  profile: CountryProfile;
  experience: CountryExperienceData;
}

export function CultureSection({ profile, experience }: CultureSectionProps) {
  const { palette } = useAtlasTheme();

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={[styles.kicker, { color: palette.accent.primary }]}>Identidade</Text>
        <Text style={[styles.title, { color: palette.text.primary }]}>
          Sociedade e cultura
        </Text>
        <Text style={[styles.lead, { color: palette.text.secondary }]}>
          {profile.culturalContext}
        </Text>
      </View>

      <View style={styles.highlightsStack}>
        {experience.culturalHighlights.map((item) => {
          const media = item.mediaId ? experience.media[item.mediaId] : undefined;
          return (
            <View
              key={item.id}
              style={[styles.highlightBlock, { borderTopColor: palette.surface.border }]}
            >
              <Text style={[styles.category, { color: palette.accent.primary }]}>
                {CATEGORY_LABELS[item.category] ?? item.category}
              </Text>
              <Text style={[styles.itemTitle, { color: palette.text.primary }]}>{item.title}</Text>
              <Text style={[styles.body, { color: palette.text.secondary }]}>
                {item.description}
              </Text>
              {media && <MediaFigure media={media} aspectRatio={16 / 9} compact />}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.xl,
  },
  header: {
    gap: 8,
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
    fontSize: 14.5,
    lineHeight: 23,
  },
  highlightsStack: {
    gap: Spacing.xl,
  },
  highlightBlock: {
    borderTopWidth: 1,
    paddingTop: Spacing.md,
    gap: Spacing.sm,
  },
  category: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  itemTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 19,
    fontWeight: '800',
  },
  body: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14.5,
    lineHeight: 23,
  },
});
