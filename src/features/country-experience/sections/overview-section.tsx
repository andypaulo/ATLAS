import { ArrowRight } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MediaFigure } from '@/features/country-experience/components/media-figure';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Radii, Spacing, Typography } from '@/styles/tokens';
import type { CountryProfile } from '@/types/continental';
import type { CountryExperienceData } from '@/types/country-experience';
import { formatAreaKm2, formatDensity, formatPopulation } from '@/utils/format';

interface OverviewSectionProps {
  profile: CountryProfile;
  experience: CountryExperienceData;
  onExploreDivisions: () => void;
}

export function OverviewSection({
  profile,
  experience,
  onExploreDivisions,
}: OverviewSectionProps) {
  const { palette } = useAtlasTheme();
  const flagMedia = experience.media[experience.flagMediaId];

  const metrics = [
    { label: 'Capital', value: profile.capital },
    {
      label: `População (${profile.population.referenceYear})`,
      value: formatPopulation(profile.population.value),
    },
    { label: 'Área terrestre', value: formatAreaKm2(profile.areaKm2) },
    { label: 'Densidade', value: formatDensity(profile.population.value, profile.areaKm2) },
    { label: 'Idiomas', value: profile.languages.join(', ') },
    { label: 'Moeda', value: `${profile.currency.name} (${profile.currency.code})` },
  ];

  return (
    <View style={styles.root}>
      {/* Hero editorial */}
      <View style={styles.hero}>
        <Text style={[styles.eyebrow, { color: palette.accent.primary }]}>
          {experience.heroEyebrow}
        </Text>
        <Text style={[styles.headline, { color: palette.text.primary }]}>
          {profile.officialName}
        </Text>
        <Text style={[styles.lead, { color: palette.text.secondary }]}>
          {experience.heroSummary}
        </Text>
      </View>

      {flagMedia && <MediaFigure media={flagMedia} aspectRatio={16 / 9} />}

      {/* Faixa limpa de indicadores (separados por filetes, sem cards pesados) */}
      <View
        style={[
          styles.metricsGrid,
          { borderTopColor: palette.surface.border, borderBottomColor: palette.surface.border },
        ]}
      >
        {metrics.map((m) => (
          <View key={m.label} style={styles.metricItem}>
            <Text style={[styles.metricLabel, { color: palette.text.muted }]}>{m.label}</Text>
            <Text style={[styles.metricValue, { color: palette.text.primary }]}>{m.value}</Text>
          </View>
        ))}
      </View>

      {/* Síntese narrativa */}
      <View style={styles.block}>
        <Text style={[styles.sectionKicker, { color: palette.text.muted }]}>
          Síntese geográfica
        </Text>
        <Text style={[styles.body, { color: palette.text.secondary }]}>
          {profile.introduction}
        </Text>
      </View>

      <View style={styles.block}>
        <Text style={[styles.sectionKicker, { color: palette.text.muted }]}>
          Características do território
        </Text>
        <View style={styles.highlightsList}>
          {experience.geographyHighlights.map((item, idx) => (
            <View
              key={idx}
              style={[styles.highlightRow, { borderLeftColor: palette.accent.primary }]}
            >
              <Text style={[styles.body, { color: palette.text.secondary }]}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* CTA principal: adentrar o país no mapa e revelar suas subdivisões */}
      <Pressable
        accessibilityRole="button"
        onPress={onExploreDivisions}
        style={({ pressed }) => [
          styles.cta,
          { backgroundColor: palette.accent.primary },
          pressed && { opacity: 0.88, transform: [{ scale: 0.99 }] },
        ]}
      >
        <Text style={styles.ctaText}>
          Explorar {profile.adminNomenclature.count} {profile.adminNomenclature.plural} no mapa
        </Text>
        <ArrowRight size={16} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.xl,
  },
  hero: {
    gap: Spacing.xs + 2,
  },
  eyebrow: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  headline: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  lead: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 15.5,
    lineHeight: 24,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: Spacing.md,
    rowGap: Spacing.md,
  },
  metricItem: {
    width: '33.33%',
    minWidth: 140,
    paddingRight: Spacing.md,
    gap: 2,
  },
  metricLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  metricValue: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14,
    fontWeight: '700',
  },
  block: {
    gap: Spacing.sm,
  },
  sectionKicker: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  body: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14.5,
    lineHeight: 23,
  },
  highlightsList: {
    gap: Spacing.sm,
  },
  highlightRow: {
    borderLeftWidth: 2,
    paddingLeft: Spacing.sm + 2,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radii.md,
  },
  ctaText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
