import { ChevronLeft, ChevronRight, Compass, MapPin } from 'lucide-react-native';
import { useRef, useState, type ComponentRef } from 'react';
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

const RAIL_CARD_STEP = 188;

/**
 * Linha do tempo editorial interativa com barra de navegação horizontal (anterior/próximo)
 * e indicador de progresso.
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
  const railRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const activeIndex = Math.max(
    0,
    events.findIndex((e) => e.id === activeId),
  );
  const activeEvent = events[activeIndex] ?? events[0];
  if (!activeEvent) return null;

  const primaryMedia = activeEvent.mediaIds
    .map((id) => mediaMap[id])
    .find((m): m is EditorialMedia => Boolean(m));

  const goToIndex = (nextIdx: number) => {
    const clamped = Math.min(events.length - 1, Math.max(0, nextIdx));
    const target = events[clamped];
    if (!target) return;
    setActiveId(target.id);
    if (isWide) {
      railRef.current?.scrollTo({
        x: Math.max(0, (clamped - 1) * RAIL_CARD_STEP),
        animated: !reducedMotion,
      });
    }
  };

  return (
    <View style={styles.root}>
      {/* Barra de navegação da linha do tempo (anterior / progresso / próximo) */}
      <View style={styles.navBar}>
        <Text style={[styles.navCounter, { color: palette.text.muted }]}>
          Marco {activeIndex + 1} de {events.length}
        </Text>
        <View style={styles.navButtons}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Marco anterior"
            disabled={activeIndex === 0}
            onPress={() => goToIndex(activeIndex - 1)}
            style={({ pressed }) => [
              styles.navBtn,
              {
                borderColor: palette.surface.border,
                backgroundColor: palette.surface.pill,
                opacity: activeIndex === 0 ? 0.4 : pressed ? 0.75 : 1,
              },
            ]}
          >
            <ChevronLeft size={15} color={palette.text.primary} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Próximo marco"
            disabled={activeIndex === events.length - 1}
            onPress={() => goToIndex(activeIndex + 1)}
            style={({ pressed }) => [
              styles.navBtn,
              {
                borderColor: palette.surface.border,
                backgroundColor: palette.surface.pill,
                opacity: activeIndex === events.length - 1 ? 0.4 : pressed ? 0.75 : 1,
              },
            ]}
          >
            <ChevronRight size={15} color={palette.text.primary} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        ref={railRef}
        horizontal={isWide}
        showsHorizontalScrollIndicator={isWide}
        contentContainerStyle={isWide ? styles.railHorizontal : styles.railVertical}
      >
        {events.map((event, idx) => {
          const isSelected = event.id === activeEvent.id;
          return (
            <Pressable
              key={event.id}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => goToIndex(idx)}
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
    gap: Spacing.sm + 2,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  navCounter: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  navButtons: {
    flexDirection: 'row',
    gap: 6,
  },
  navBtn: {
    width: 30,
    height: 30,
    borderRadius: Radii.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  railHorizontal: {
    gap: Spacing.sm,
    paddingBottom: 10,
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
    paddingVertical: Spacing.md + 2,
    gap: Spacing.md,
  },
  detailHeader: {
    gap: 5,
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
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 26,
  },
  detailSummary: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13.5,
    lineHeight: 20,
    fontWeight: '500',
  },
  narrativeGrid: {
    gap: Spacing.md,
  },
  narrativeBlock: {
    gap: 4,
  },
  microHeading: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  body: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13.5,
    lineHeight: 21,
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
