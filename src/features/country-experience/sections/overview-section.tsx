import { ArrowRight, ExternalLink } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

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
  const [flagFailed, setFlagFailed] = useState(false);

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

  const openFlagSource = () => {
    if (!flagMedia) return;
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.open(flagMedia.sourceUrl, '_blank', 'noopener,noreferrer');
    } else {
      void Linking.openURL(flagMedia.sourceUrl);
    }
  };

  return (
    <View style={styles.root}>
      {/* Hero editorial compacto: bandeira proporcional ao lado da identificação */}
      <View style={styles.heroRow}>
        {flagMedia && !flagFailed && (
          <Pressable
            onPress={openFlagSource}
            style={[
              styles.flagThumb,
              {
                backgroundColor: palette.surface.pill,
                borderColor: palette.surface.border,
              },
            ]}
          >
            <Image
              source={
                typeof flagMedia.source === 'string' ? { uri: flagMedia.source } : flagMedia.source
              }
              resizeMode="cover"
              style={styles.flagImg}
              accessibilityLabel={flagMedia.title}
              onError={() => setFlagFailed(true)}
            />
          </Pressable>
        )}

        <View style={styles.heroText}>
          <Text style={[styles.eyebrow, { color: palette.accent.primary }]}>
            {experience.heroEyebrow}
          </Text>
          <Text style={[styles.headline, { color: palette.text.primary }]}>
            {profile.officialName}
          </Text>
          {flagMedia && (
            <Pressable onPress={openFlagSource} style={styles.creditLink}>
              <Text style={[styles.creditText, { color: palette.text.muted }]} numberOfLines={1}>
                {flagMedia.credit} · {flagMedia.license}
                {flagMedia.yearLabel ? ` · ${flagMedia.yearLabel}` : ''}
              </Text>
              <ExternalLink size={10} color={palette.text.muted} />
            </Pressable>
          )}
        </View>
      </View>

      <Text style={[styles.lead, { color: palette.text.secondary }]}>
        {experience.heroSummary}
      </Text>

      {/* Faixa compacta de indicadores (separados por filetes, sem cards pesados) */}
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
        <ArrowRight size={15} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.lg,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  flagThumb: {
    width: 112,
    height: 72,
    borderRadius: Radii.sm,
    borderWidth: 1,
    overflow: 'hidden',
    flexShrink: 0,
  },
  flagImg: {
    width: '100%',
    height: '100%',
  },
  heroText: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  eyebrow: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  headline: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 27,
    letterSpacing: -0.3,
  },
  creditLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
  },
  creditText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
  },
  lead: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14,
    lineHeight: 21,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: Spacing.sm + 2,
    rowGap: Spacing.sm + 2,
  },
  metricItem: {
    width: '33.33%',
    minWidth: 120,
    paddingRight: Spacing.sm,
    gap: 2,
  },
  metricLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  metricValue: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13,
    fontWeight: '700',
  },
  block: {
    gap: 6,
  },
  sectionKicker: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.85,
    textTransform: 'uppercase',
  },
  body: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13.5,
    lineHeight: 21,
  },
  highlightsList: {
    gap: 6,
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
    paddingVertical: 12,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radii.md,
  },
  ctaText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
