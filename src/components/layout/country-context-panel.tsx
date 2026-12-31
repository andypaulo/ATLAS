import { ArrowLeft, BookOpen, Compass, ExternalLink, Info, MapPin, X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated from 'react-native-reanimated';

import { getFadeExiting, getPanelEntering } from '@/animations/presets';
import { useReducedMotionPreference } from '@/animations/tokens';
import { IconButton } from '@/components/ui/icon-button';
import { SurfacePanel } from '@/components/ui/surface-panel';
import {
  URUGUAY_CONTESTED_FEATURE_NOTE,
  URUGUAY_DIVISIONS,
} from '@/data/countries/ury/divisions';
import { URUGUAY_PROFILE } from '@/data/countries/ury/profile';
import { URUGUAY_SOURCES_BY_ID } from '@/data/countries/ury/sources';
import { UruguayDivisionsMap } from '@/features/atlas/uruguay-divisions-map';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Radii, Spacing, Typography } from '@/styles/tokens';
import { formatAreaKm2, formatDensity, formatPopulation } from '@/utils/format';

type CountryTab = 'overview' | 'history' | 'divisions' | 'sources';

const TABS: { id: CountryTab; label: string }[] = [
  { id: 'overview', label: 'Geral' },
  { id: 'divisions', label: '19 Dep.' },
  { id: 'history', label: 'História' },
  { id: 'sources', label: 'Fontes' },
];

/**
 * Painel contextual da Fase 2 (América do Sul) — piloto Uruguai.
 * Separado do `ContextPanel` do Brasil para preservar integralmente o comportamento v1.
 */
export function CountryContextPanel() {
  const { width, height } = useWindowDimensions();
  const isWide = width >= 900;
  const { palette } = useAtlasTheme();
  const reducedMotion = useReducedMotionPreference();

  const selectedCountryEntityId = useAtlasStore((s) => s.selectedCountryEntityId);
  const selectedDivisionId = useAtlasStore((s) => s.selectedDivisionId);
  const selectCountry = useAtlasStore((s) => s.selectCountry);
  const selectDivision = useAtlasStore((s) => s.selectDivision);

  const [activeTab, setActiveTab] = useState<CountryTab>('overview');

  const selectedDivision = useMemo(
    () => URUGUAY_DIVISIONS.find((d) => d.id === selectedDivisionId) ?? null,
    [selectedDivisionId],
  );

  if (selectedCountryEntityId !== 'country:ury') return null;

  const panelMaxHeight = isWide ? Math.min(height - 170, 620) : Math.min(height * 0.62, 460);

  return (
    <Animated.View
      entering={getPanelEntering(reducedMotion)}
      exiting={getFadeExiting(reducedMotion)}
      style={[
        styles.wrapper,
        isWide ? styles.wrapperDesktop : styles.wrapperMobile,
        { maxHeight: panelMaxHeight },
      ]}
    >
      <SurfacePanel style={styles.panel}>
        {/* Cabeçalho fixo */}
        <View style={[styles.header, { borderBottomColor: palette.surface.border }]}>
          <View style={styles.headerLeft}>
            {selectedDivision && (
              <IconButton
                accessibilityLabel="Voltar para o Uruguai"
                onPress={() => selectDivision(null)}
              >
                <ArrowLeft size={16} color={palette.text.primary} />
              </IconButton>
            )}
            <View style={styles.titleBlock}>
              <Text style={[styles.eyebrow, { color: palette.accent.primary }]}>
                {selectedDivision
                  ? `URUGUAI · ${selectedDivision.officialCode}`
                  : 'AMÉRICA DO SUL · PAÍS'}
              </Text>
              <Text style={[styles.title, { color: palette.text.primary }]} numberOfLines={1}>
                {selectedDivision ? selectedDivision.name : URUGUAY_PROFILE.displayName}
              </Text>
              <Text style={[styles.subtitle, { color: palette.text.secondary }]} numberOfLines={1}>
                {selectedDivision
                  ? `${selectedDivision.nomenclature.charAt(0).toUpperCase() + selectedDivision.nomenclature.slice(1)} · Capital: ${selectedDivision.capital ?? '—'}`
                  : URUGUAY_PROFILE.officialName}
              </Text>
            </View>
          </View>

          <IconButton
            accessibilityLabel="Fechar painel do Uruguai"
            onPress={() => selectCountry(null)}
          >
            <X size={16} color={palette.text.secondary} />
          </IconButton>
        </View>

        {/* Navegação interna quando na visão do país */}
        {!selectedDivision && (
          <View style={[styles.tabRow, { borderBottomColor: palette.surface.border }]}>
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <Pressable
                  key={tab.id}
                  onPress={() => setActiveTab(tab.id)}
                  style={[
                    styles.tabBtn,
                    isActive && {
                      backgroundColor: palette.accent.primarySoft,
                      borderColor: palette.accent.primary,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      { color: isActive ? palette.accent.primary : palette.text.secondary },
                    ]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {/* Corpo rolável */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator
        >
          {selectedDivision ? (
            <View style={styles.sectionStack}>
              <View style={styles.statsGrid}>
                <View style={[styles.statCard, { backgroundColor: palette.surface.pill }]}>
                  <Text style={[styles.statLabel, { color: palette.text.muted }]}>
                    População ({selectedDivision.population?.referenceYear})
                  </Text>
                  <Text style={[styles.statValue, { color: palette.text.primary }]}>
                    {selectedDivision.population
                      ? formatPopulation(selectedDivision.population.value)
                      : '—'}
                  </Text>
                </View>
                <View style={[styles.statCard, { backgroundColor: palette.surface.pill }]}>
                  <Text style={[styles.statLabel, { color: palette.text.muted }]}>Área</Text>
                  <Text style={[styles.statValue, { color: palette.text.primary }]}>
                    {selectedDivision.areaKm2 ? formatAreaKm2(selectedDivision.areaKm2) : '—'}
                  </Text>
                </View>
                <View style={[styles.statCard, { backgroundColor: palette.surface.pill }]}>
                  <Text style={[styles.statLabel, { color: palette.text.muted }]}>Densidade</Text>
                  <Text style={[styles.statValue, { color: palette.text.primary }]}>
                    {selectedDivision.population && selectedDivision.areaKm2
                      ? formatDensity(selectedDivision.population.value, selectedDivision.areaKm2)
                      : '—'}
                  </Text>
                </View>
              </View>

              <View style={styles.textBlock}>
                <Text style={[styles.blockTitle, { color: palette.text.primary }]}>
                  Panorama regional
                </Text>
                <Text style={[styles.body, { color: palette.text.secondary }]}>
                  {selectedDivision.regionalSummary}
                </Text>
              </View>

              <View style={styles.textBlock}>
                <Text style={[styles.blockTitle, { color: palette.text.primary }]}>
                  Curiosidades
                </Text>
                {selectedDivision.curiosities.map((item, idx) => (
                  <View key={idx} style={styles.bulletRow}>
                    <Info size={13} color={palette.accent.primary} style={styles.bulletIcon} />
                    <Text style={[styles.body, styles.bulletText, { color: palette.text.secondary }]}>
                      {item}
                    </Text>
                  </View>
                ))}
              </View>

              {selectedDivision.officialCode === URUGUAY_CONTESTED_FEATURE_NOTE.shapeISO && (
                <View
                  style={[
                    styles.noteCard,
                    {
                      backgroundColor: palette.surface.pill,
                      borderColor: palette.surface.border,
                    },
                  ]}
                >
                  <Text style={[styles.noteTitle, { color: palette.text.primary }]}>
                    Nota cartográfica — {URUGUAY_CONTESTED_FEATURE_NOTE.shapeName}
                  </Text>
                  <Text style={[styles.noteBody, { color: palette.text.secondary }]}>
                    {URUGUAY_CONTESTED_FEATURE_NOTE.note}
                  </Text>
                </View>
              )}

              <UruguayDivisionsMap
                selectedDivisionId={selectedDivision.id}
                onSelectDivision={selectDivision}
              />
            </View>
          ) : activeTab === 'overview' ? (
            <View style={styles.sectionStack}>
              <View style={styles.statsGrid}>
                <View style={[styles.statCard, { backgroundColor: palette.surface.pill }]}>
                  <Text style={[styles.statLabel, { color: palette.text.muted }]}>Capital</Text>
                  <Text style={[styles.statValue, { color: palette.text.primary }]}>
                    {URUGUAY_PROFILE.capital}
                  </Text>
                </View>
                <View style={[styles.statCard, { backgroundColor: palette.surface.pill }]}>
                  <Text style={[styles.statLabel, { color: palette.text.muted }]}>
                    População ({URUGUAY_PROFILE.population.referenceYear})
                  </Text>
                  <Text style={[styles.statValue, { color: palette.text.primary }]}>
                    {formatPopulation(URUGUAY_PROFILE.population.value)}
                  </Text>
                </View>
                <View style={[styles.statCard, { backgroundColor: palette.surface.pill }]}>
                  <Text style={[styles.statLabel, { color: palette.text.muted }]}>Área</Text>
                  <Text style={[styles.statValue, { color: palette.text.primary }]}>
                    {formatAreaKm2(URUGUAY_PROFILE.areaKm2)}
                  </Text>
                </View>
                <View style={[styles.statCard, { backgroundColor: palette.surface.pill }]}>
                  <Text style={[styles.statLabel, { color: palette.text.muted }]}>Moeda</Text>
                  <Text style={[styles.statValue, { color: palette.text.primary }]}>
                    {URUGUAY_PROFILE.currency.code}
                  </Text>
                </View>
              </View>

              <Text style={[styles.body, { color: palette.text.secondary }]}>
                {URUGUAY_PROFILE.introduction}
              </Text>

              <UruguayDivisionsMap
                selectedDivisionId={selectedDivisionId}
                onSelectDivision={selectDivision}
              />

              <View style={styles.textBlock}>
                <Text style={[styles.blockTitle, { color: palette.text.primary }]}>
                  Cultura e identidade
                </Text>
                <Text style={[styles.body, { color: palette.text.secondary }]}>
                  {URUGUAY_PROFILE.culturalContext}
                </Text>
              </View>
            </View>
          ) : activeTab === 'divisions' ? (
            <View style={styles.sectionStack}>
              <Text style={[styles.body, { color: palette.text.secondary }]}>
                Selecione um dos {URUGUAY_PROFILE.adminNomenclature.count}{' '}
                {URUGUAY_PROFILE.adminNomenclature.plural} para consultar dados do Censo 2023 e
                informações regionais.
              </Text>
              {URUGUAY_DIVISIONS.map((div) => (
                <Pressable
                  key={div.id}
                  onPress={() => selectDivision(div.id)}
                  style={({ pressed }) => [
                    styles.divisionRow,
                    {
                      backgroundColor: palette.surface.pill,
                      borderColor: palette.surface.border,
                    },
                    pressed && { opacity: 0.78 },
                  ]}
                >
                  <View style={styles.divisionInfo}>
                    <View style={styles.divisionTitleRow}>
                      <MapPin size={13} color={palette.accent.primary} />
                      <Text style={[styles.divisionName, { color: palette.text.primary }]}>
                        {div.name}
                      </Text>
                      <Text style={[styles.divisionCode, { color: palette.text.muted }]}>
                        {div.officialCode}
                      </Text>
                    </View>
                    <Text style={[styles.divisionMeta, { color: palette.text.secondary }]}>
                      Capital: {div.capital ?? '—'} ·{' '}
                      {div.population ? formatPopulation(div.population.value) : '—'} hab.
                    </Text>
                  </View>
                  <Compass size={14} color={palette.text.muted} />
                </Pressable>
              ))}
            </View>
          ) : activeTab === 'history' ? (
            <View style={styles.sectionStack}>
              <View style={styles.textBlock}>
                <Text style={[styles.blockTitle, { color: palette.text.primary }]}>
                  Povos originários
                </Text>
                <Text style={[styles.body, { color: palette.text.secondary }]}>
                  {URUGUAY_PROFILE.indigenousHistory}
                </Text>
              </View>
              <View style={styles.textBlock}>
                <Text style={[styles.blockTitle, { color: palette.text.primary }]}>
                  Período colonial
                </Text>
                <Text style={[styles.body, { color: palette.text.secondary }]}>
                  {URUGUAY_PROFILE.colonialHistory}
                </Text>
              </View>
              <View style={styles.textBlock}>
                <Text style={[styles.blockTitle, { color: palette.text.primary }]}>
                  Independência e Estado
                </Text>
                <Text style={[styles.body, { color: palette.text.secondary }]}>
                  {URUGUAY_PROFILE.independenceOrStatus}
                </Text>
              </View>
              <View style={styles.textBlock}>
                <Text style={[styles.blockTitle, { color: palette.text.primary }]}>
                  Linha do tempo
                </Text>
                {URUGUAY_PROFILE.periods.map((period) => (
                  <View
                    key={period.id}
                    style={[styles.periodCard, { borderLeftColor: palette.accent.primary }]}
                  >
                    <Text style={[styles.periodDate, { color: palette.accent.primary }]}>
                      {period.dateLabel}
                    </Text>
                    <Text style={[styles.periodTitle, { color: palette.text.primary }]}>
                      {period.title}
                    </Text>
                    <Text style={[styles.body, { color: palette.text.secondary }]}>
                      {period.summary}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.sectionStack}>
              {URUGUAY_PROFILE.sourceIds.map((sourceId) => {
                const source = URUGUAY_SOURCES_BY_ID[sourceId];
                if (!source) return null;
                return (
                  <Pressable
                    key={source.id}
                    onPress={() => {
                      if (Platform.OS === 'web' && typeof window !== 'undefined') {
                        window.open(source.url, '_blank', 'noopener,noreferrer');
                      } else {
                        void Linking.openURL(source.url);
                      }
                    }}
                    style={({ pressed }) => [
                      styles.sourceCard,
                      {
                        backgroundColor: palette.surface.pill,
                        borderColor: palette.surface.border,
                      },
                      pressed && { opacity: 0.78 },
                    ]}
                  >
                    <View style={styles.sourceHead}>
                      <BookOpen size={13} color={palette.accent.primary} />
                      <Text style={[styles.sourceInst, { color: palette.text.primary }]}>
                        {source.institution}
                      </Text>
                      <ExternalLink size={12} color={palette.text.muted} />
                    </View>
                    <Text style={[styles.sourceTitle, { color: palette.text.secondary }]}>
                      {source.title}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </ScrollView>
      </SurfacePanel>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    zIndex: 25,
  },
  wrapperDesktop: {
    position: 'absolute',
    right: Spacing.lg,
    top: 84,
    width: 372,
  },
  wrapperMobile: {
    width: '100%',
    alignSelf: 'center',
  },
  panel: {
    overflow: 'hidden',
    maxHeight: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  titleBlock: {
    flex: 1,
  },
  eyebrow: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
  },
  title: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.lg,
    fontWeight: '800',
    marginTop: 1,
  },
  subtitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '500',
  },
  tabRow: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  tabText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  scroll: {
    flexGrow: 0,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  sectionStack: {
    gap: Spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  statCard: {
    flexBasis: '48%',
    flexGrow: 1,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radii.sm,
  },
  statLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
  },
  statValue: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.sm,
    fontWeight: '700',
    marginTop: 1,
  },
  textBlock: {
    gap: 6,
  },
  blockTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  body: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    lineHeight: 18,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  bulletIcon: {
    marginTop: 2,
  },
  bulletText: {
    flex: 1,
  },
  noteCard: {
    padding: Spacing.sm,
    borderRadius: Radii.sm,
    borderWidth: 1,
    gap: 4,
  },
  noteTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  noteBody: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    lineHeight: 16,
  },
  divisionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.sm,
    borderWidth: 1,
  },
  divisionInfo: {
    flex: 1,
    gap: 2,
  },
  divisionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  divisionName: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '700',
  },
  divisionCode: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
  },
  divisionMeta: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
  },
  periodCard: {
    paddingLeft: Spacing.sm,
    borderLeftWidth: 2,
    gap: 2,
    marginTop: 4,
  },
  periodDate: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
  },
  periodTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.xs,
    fontWeight: '700',
  },
  sourceCard: {
    padding: Spacing.sm,
    borderRadius: Radii.sm,
    borderWidth: 1,
    gap: 4,
  },
  sourceHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sourceInst: {
    flex: 1,
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  sourceTitle: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 11,
    lineHeight: 15,
  },
});
