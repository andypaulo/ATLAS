import { StyleSheet, Text, View } from 'react-native';

import type { ContentSource } from '@/data/countries/ury/sources';
import { InteractiveTimeline } from '@/features/country-experience/components/interactive-timeline';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Spacing, Typography } from '@/styles/tokens';
import type { CountryProfile } from '@/types/continental';
import type { CountryExperienceData } from '@/types/country-experience';

interface HistorySectionProps {
  profile: CountryProfile;
  experience: CountryExperienceData;
  sourcesById: Record<string, ContentSource>;
  isWide: boolean;
  onLocateDivision?: (divisionCode: string) => void;
}

export function HistorySection({
  profile,
  experience,
  sourcesById,
  isWide,
  onLocateDivision,
}: HistorySectionProps) {
  const { palette } = useAtlasTheme();

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={[styles.kicker, { color: palette.accent.primary }]}>Linha do tempo</Text>
        <Text style={[styles.title, { color: palette.text.primary }]}>
          Formação histórica e política
        </Text>
        <Text style={[styles.lead, { color: palette.text.secondary }]}>
          Selecione um marco abaixo para explorar seu contexto, consequências, documentos e
          territórios associados no mapa.
        </Text>
      </View>

      <InteractiveTimeline
        events={experience.timelineEvents}
        mediaMap={experience.media}
        sourcesById={sourcesById}
        isWide={isWide}
        onLocateDivision={onLocateDivision}
      />

      <View style={styles.proseStack}>
        {profile.colonialHistory && (
          <View style={styles.proseBlock}>
            <Text style={[styles.subTitle, { color: palette.text.primary }]}>
              Período colonial
            </Text>
            <Text style={[styles.body, { color: palette.text.secondary }]}>
              {profile.colonialHistory}
            </Text>
          </View>
        )}

        <View style={styles.proseBlock}>
          <Text style={[styles.subTitle, { color: palette.text.primary }]}>
            Independência e construção do Estado
          </Text>
          <Text style={[styles.body, { color: palette.text.secondary }]}>
            {profile.independenceOrStatus}
          </Text>
        </View>

        <View style={styles.proseBlock}>
          <Text style={[styles.subTitle, { color: palette.text.primary }]}>
            Formação contemporânea
          </Text>
          <Text style={[styles.body, { color: palette.text.secondary }]}>
            {profile.modernFormation}
          </Text>
        </View>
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
  proseStack: {
    gap: Spacing.lg,
  },
  proseBlock: {
    gap: 6,
  },
  subTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 15,
    fontWeight: '800',
  },
  body: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14.5,
    lineHeight: 23,
  },
});
