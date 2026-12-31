import { StyleSheet, Text, View } from 'react-native';

import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Spacing, Typography } from '@/styles/tokens';
import type { CountryProfile } from '@/types/continental';
import type { CountryExperienceData } from '@/types/country-experience';

interface IndigenousSectionProps {
  profile: CountryProfile;
  experience: CountryExperienceData;
}

export function IndigenousSection({ profile, experience }: IndigenousSectionProps) {
  const { palette } = useAtlasTheme();

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={[styles.kicker, { color: palette.accent.primary }]}>
          Memória e presença viva
        </Text>
        <Text style={[styles.title, { color: palette.text.primary }]}>Povos originários</Text>
        <Text style={[styles.lead, { color: palette.text.secondary }]}>
          {profile.indigenousHistory}
        </Text>
      </View>

      <View style={styles.groupsStack}>
        {experience.indigenousGroups.map((group) => (
          <View
            key={group.id}
            style={[styles.groupBlock, { borderTopColor: palette.surface.border }]}
          >
            <Text style={[styles.groupName, { color: palette.text.primary }]}>{group.name}</Text>
            <Text style={[styles.groupMeta, { color: palette.text.muted }]}>
              Território histórico: {group.historicalRegion}
            </Text>
            {group.languageFamily && (
              <Text style={[styles.groupMeta, { color: palette.text.muted }]}>
                Família linguística: {group.languageFamily}
              </Text>
            )}
            <Text style={[styles.body, { color: palette.text.secondary }]}>{group.summary}</Text>
            {group.contemporaryPresence && (
              <View style={[styles.todayRow, { borderLeftColor: palette.accent.primary }]}>
                <Text style={[styles.todayLabel, { color: palette.accent.primary }]}>
                  Presença contemporânea
                </Text>
                <Text style={[styles.todayText, { color: palette.text.secondary }]}>
                  {group.contemporaryPresence}
                </Text>
              </View>
            )}
          </View>
        ))}
      </View>

      <View style={[styles.noteBlock, { borderLeftColor: palette.accent.gold }]}>
        <Text style={[styles.noteKicker, { color: palette.text.primary }]}>
          Nota sobre a continuidade histórica
        </Text>
        <Text style={[styles.body, { color: palette.text.secondary }]}>
          {experience.indigenousContemporaryNote}
        </Text>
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
  groupsStack: {
    gap: Spacing.lg,
  },
  groupBlock: {
    borderTopWidth: 1,
    paddingTop: Spacing.md,
    gap: 6,
  },
  groupName: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 18,
    fontWeight: '800',
  },
  groupMeta: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 12,
    fontWeight: '600',
  },
  body: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14.5,
    lineHeight: 23,
  },
  todayRow: {
    borderLeftWidth: 2,
    paddingLeft: Spacing.sm + 2,
    marginTop: 4,
    gap: 2,
  },
  todayLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  todayText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13.5,
    lineHeight: 20,
  },
  noteBlock: {
    borderLeftWidth: 3,
    paddingLeft: Spacing.md,
    gap: 6,
  },
  noteKicker: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13,
    fontWeight: '800',
  },
});
