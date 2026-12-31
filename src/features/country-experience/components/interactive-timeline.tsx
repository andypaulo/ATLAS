import { Compass, MapPin } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { useReducedMotionPreference } from '@/animations/tokens';
import type { ContentSource } from '@/data/countries/ury/sources';
import { MediaFigure } from '@/features/country-experience/components/media-figure';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { Radii, Spacing, Typography } from '@/styles/tokens';
import type { EditorialMedia, TimelineEvent } from '@/types/country-experience';

interface InteractiveTimelineProps {
  events: TimelineEvent[];
  mediaMap: Record<string, EditorialMedia>;
  sourcesById: Record<string, ContentSource>;
  isWide: boolean;
  onLocateDivision?: (divisionCode: string) => void;
}

/**
 * Linha do tempo editorial interativa.
 * Selecionar qualquer marco abre sua apresentação contextual com imagem/documento,
 * explicação, consequências, atalho para localizar no mapa e fontes rastreáveis.
 */
export function InteractiveTimeline({
  events,
  mediaMap,
  sourcesById,
  isWide,
  onLocateDivision,
}: InteractiveTimelineProps) {
  const { palette } = useAtlasTheme();
  const reducedMotion = useReducedMotionPreference();
  const [activeId, setActiveId] = useState<string>(events[0]?.id ?? '');

  const activeEvent = events.find((e) => e.id === activeId) ?? events[0];
  if (!activeEvent) return null;

  const primaryMedia = activeEvent.mediaIds
    .map((id) => mediaMap[id])
    .find((m): m is EditorialMedia => Boolean(m));

  return (
    <View style={styles.root}>
      <ScrollView
        horizontal={isWide}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={isWide ? styles.railHorizontal : styles.railVertical}
      >
        {events.map((event) => {
          const isSelected = event.id === activeEvent.id;
          return (
            <Pressable
              key={event.id}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => setActiveId(event.id)}
              style={({ pressed }) => [
                styles.railItem,
                isWide && styles.railItemWide,
                {
                  borderColor: isSelected ? palette.accent.primary : palette.surface.border,
                  backgroundColor: isSelected ? palette.accent.primarySoft : 'transparent',
                },
                pressed && { opacity: 0.78 },
              ]}
            >
              <Text
                style={[
                  styles.railDate,
                  { color: isSelected ? palette.accent.primary : palette.text.muted },
                ]}
              >
                {event.dateLabel}
              </Text>
              <Text
                style={[
                  styles.railTitle,
                  { color: isSelected ? palette.text.primary : palette.text.secondary },
                ]}
                numberOfLines={2}
              >
                {event.title}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Animated.View
        key={activeEvent.id}
        entering={reducedMotion ? undefined : FadeIn.duration(260)}
        style={[
          styles.detailPane,
          { borderTopColor: palette.surface.border, borderBottomColor: palette.surface.border },
        ]}
      >
        <View style={styles.detailHeader}>
          <Text style={[styles.detailDate, { color: palette.accent.primary }]}>
            {activeEvent.dateLabel}
          </Text>
          <Text style={[styles.detailTitle, { color: palette.text.primary }]}>
            {activeEvent.title}
          </Text>
          <Text style={[styles.detailSummary, { color: palette.text.secondary }]}>
            {activeEvent.summary}
          </Text>
        </View>

        {primaryMedia && <MediaFigure media={primaryMedia} aspectRatio={16 / 9} />}

        <View style={styles.narrativeGrid}>
          <View style={styles.narrativeBlock}>
            <Text style={[styles.microHeading, { color: palette.text.muted }]}>Contexto</Text>
            <Text style={[styles.body, { color: palette.text.secondary }]}>
              {activeEvent.explanation}
            </Text>
          </View>
          <View style={styles.narrativeBlock}>
            <Text style={[styles.microHeading, { color: palette.text.muted }]}>
              Consequências
            </Text>
            <Text style={[styles.body, { color: palette.text.secondary }]}>
              {activeEvent.consequences}
            </Text>
          </View>
        </View>

        {activeEvent.relatedDivisionCodes &&
          activeEvent.relatedDivisionCodes.length > 0 &&
          onLocateDivision && (
            <View style={styles.locateRow}>
              <Compass size={13} color={palette.accent.primary} />
              <Text style={[styles.locateLabel, { color: palette.text.muted }]}>
                Território relacionado:
              </Text>
              {activeEvent.relatedDivisionCodes.map((code) => (
                <Pressable
                  key={code}
                  onPress={() => onLocateDivision(code)}
                  style={[
                    styles.locateChip,
                    {
                      backgroundColor: palette.accent.primarySoft,
                      borderColor: palette.accent.primary,
                    },
                  ]}
                >
                  <MapPin size={11} color={palette.accent.primary} />
                  <Text style={[styles.locateChipText, { color: palette.accent.primary }]}>
                    Localizar {code} no mapa
                  </Text>
                </Pressable>
              ))}
            </View>
          )}

        {activeEvent.sourceIds.length > 0 && (
          <Text style={[styles.sourcesLine, { color: palette.text.muted }]}>
            Fontes:{' '}
            {activeEvent.sourceIds
              .map((id) => sourcesById[id]?.institution)
              .filter(Boolean)
              .join(' · ')}
          </Text>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.md,
  },
  railHorizontal: {
    gap: Spacing.sm,
    paddingBottom: 2,
  },
  railVertical: {
    gap: Spacing.xs,
  },
  railItem: {
    borderWidth: 1,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.sm,
    gap: 2,
  },
  railItemWide: {
    width: 176,
  },
  railDate: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  railTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },
  detailPane: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: Spacing.lg,
    gap: Spacing.md,
  },
  detailHeader: {
    gap: 6,
  },
  detailDate: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  detailTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
  },
  detailSummary: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '500',
  },
  narrativeGrid: {
    gap: Spacing.md,
  },
  narrativeBlock: {
    gap: 5,
  },
  microHeading: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  body: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 14,
    lineHeight: 22,
  },
  locateRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingTop: 2,
  },
  locateLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '600',
  },
  locateChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  locateChipText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  sourcesLine: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontStyle: 'italic',
  },
});
