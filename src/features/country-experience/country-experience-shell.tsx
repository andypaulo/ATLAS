import { ArrowLeft, ArrowRight, X } from 'lucide-react-native';
import { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInRight, SlideInUp } from 'react-native-reanimated';

import { useReducedMotionPreference } from '@/animations/tokens';
import { IconButton } from '@/components/ui/icon-button';
import {
  BRAZIL_EXPERIENCE,
  BRAZIL_PROFILE,
  BRAZIL_SOURCES,
  BRAZIL_SOURCES_BY_ID,
} from '@/data/countries/bra/experience';
import {
  PARAGUAY_EXPERIENCE,
} from '@/data/countries/pry/experience';
import { PARAGUAY_PROFILE } from '@/data/countries/pry/profile';
import {
  PARAGUAY_SOURCES,
  PARAGUAY_SOURCES_BY_ID,
} from '@/data/countries/pry/sources';
import { URUGUAY_EXPERIENCE } from '@/data/countries/ury/experience';
import { URUGUAY_PROFILE } from '@/data/countries/ury/profile';
import {
  URUGUAY_SOURCES,
  URUGUAY_SOURCES_BY_ID,
  type ContentSource,
} from '@/data/countries/ury/sources';
import { CultureSection } from '@/features/country-experience/sections/culture-section';
import { HistorySection } from '@/features/country-experience/sections/history-section';
import { IndigenousSection } from '@/features/country-experience/sections/indigenous-section';
import { OverviewSection } from '@/features/country-experience/sections/overview-section';
import { SourcesSection } from '@/features/country-experience/sections/sources-section';
import { useAtlasTheme } from '@/hooks/use-atlas-theme';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { Radii, Spacing, Typography } from '@/styles/tokens';
import type { CountryProfile } from '@/types/continental';
import type { CountryExperienceData, CountryExperienceTab } from '@/types/country-experience';

const TABS: { id: CountryExperienceTab; label: string }[] = [
  { id: 'overview', label: 'Visão geral' },
  { id: 'history', label: 'História' },
  { id: 'indigenous', label: 'Povos originários' },
  { id: 'culture', label: 'Sociedade e cultura' },
  { id: 'sources', label: 'Fontes e referências' },
];

interface CountryBundle {
  profile: CountryProfile;
  experience: CountryExperienceData;
  sources: ContentSource[];
  sourcesById: Record<string, ContentSource>;
}

const EXPERIENCE_REGISTRY: Record<string, CountryBundle> = {
  'country:ury': {
    profile: URUGUAY_PROFILE,
    experience: URUGUAY_EXPERIENCE,
    sources: URUGUAY_SOURCES,
    sourcesById: URUGUAY_SOURCES_BY_ID,
  },
  'country:pry': {
    profile: PARAGUAY_PROFILE,
    experience: PARAGUAY_EXPERIENCE,
    sources: PARAGUAY_SOURCES,
    sourcesById: PARAGUAY_SOURCES_BY_ID,
  },
  'country:bra': {
    profile: BRAZIL_PROFILE,
    experience: BRAZIL_EXPERIENCE,
    sources: BRAZIL_SOURCES,
    sourcesById: BRAZIL_SOURCES_BY_ID,
  },
};

interface CountryExperienceShellProps {
  onExploreCountryDivisions: (entityId: string) => void;
  onLocateDivision?: (entityId: string, divisionCode: string) => void;
}

/**
 * Country Experience (Fase 2) — atlas editorial imersivo do país selecionado.
 * - Desktop (>= 900px): assume ~66% à direita, mantendo o mapa vivo visível nos ~34% à esquerda.
 * - Mobile (< 900px): experiência em tela cheia com abas tocáveis e barra fixa inferior.
 * Não substitui nem altera o `ContextPanel` dos estados brasileiros ou subdivisões.
 */
export function CountryExperienceShell({
  onExploreCountryDivisions,
  onLocateDivision,
}: CountryExperienceShellProps) {
  const { width } = useWindowDimensions();
  const isWide = width >= 900;
  const { palette, isDark } = useAtlasTheme();
  const reducedMotion = useReducedMotionPreference();

  const activeExperienceEntityId = useAtlasStore((s) => s.activeExperienceEntityId);
  const closeCountryExperience = useAtlasStore((s) => s.closeCountryExperience);

  const [activeTab, setActiveTab] = useState<CountryExperienceTab>('overview');
  const [lastEntityId, setLastEntityId] = useState<string | null>(activeExperienceEntityId);

  if (activeExperienceEntityId !== lastEntityId) {
    setLastEntityId(activeExperienceEntityId);
    setActiveTab('overview');
  }

  if (!activeExperienceEntityId) return null;
  const bundle = EXPERIENCE_REGISTRY[activeExperienceEntityId];
  if (!bundle) return null;

  const { profile, experience, sources, sourcesById } = bundle;

  const entering = reducedMotion
    ? undefined
    : isWide
      ? SlideInRight.duration(380)
      : SlideInUp.duration(340);
  const exiting = reducedMotion ? undefined : FadeOut.duration(180);

  const surfaceBg = isDark ? 'rgba(11, 22, 36, 0.96)' : 'rgba(252, 253, 255, 0.97)';

  const webWheelBlockProps =
    Platform.OS === 'web'
      ? ({
          'data-atlas-country-experience': 'true',
        } as Record<string, unknown>)
      : {};

  return (
    <>
      {/* Backdrop transparente sobre o mapa: clicar em qualquer ponto fora do modal fecha */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Fechar Country Experience clicando fora"
        onPress={closeCountryExperience}
        style={styles.backdrop}
      />
      <Animated.View
        entering={entering}
        exiting={exiting}
        style={[
          styles.shell,
          isWide ? styles.shellDesktop : styles.shellMobile,
          {
            backgroundColor: surfaceBg,
            borderLeftColor: palette.surface.border,
          },
          Platform.OS === 'web'
            ? ({ backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' } as Record<
                string,
                unknown
              >)
            : null,
        ]}
        {...webWheelBlockProps}
      >
      {/* Topo editorial fixo */}
      <View style={[styles.topBar, { borderBottomColor: palette.surface.border }]}>
        <View style={styles.topBarLeft}>
          {!isWide && (
            <IconButton
              accessibilityLabel="Voltar ao mapa"
              onPress={closeCountryExperience}
            >
              <ArrowLeft size={16} color={palette.text.primary} />
            </IconButton>
          )}
          <View style={styles.topTitles}>
            <Text style={[styles.topEyebrow, { color: palette.text.muted }]}>
              ATLAS · COUNTRY EXPERIENCE
            </Text>
            <Text style={[styles.topName, { color: palette.text.primary }]} numberOfLines={1}>
              {profile.displayName}
            </Text>
          </View>
        </View>

        <View style={styles.topActions}>
          {isWide && (
            <Pressable
              accessibilityRole="button"
              onPress={() => onExploreCountryDivisions(profile.entityId)}
              style={({ pressed }) => [
                styles.headerCta,
                { backgroundColor: palette.accent.primarySoft },
                pressed && { opacity: 0.78 },
              ]}
            >
              <Text style={[styles.headerCtaText, { color: palette.accent.primary }]}>
                Explorar {profile.adminNomenclature.count}{' '}
                {profile.adminNomenclature.plural === 'unidades federativas'
                  ? 'estados'
                  : profile.adminNomenclature.plural}
              </Text>
              <ArrowRight size={13} color={palette.accent.primary} />
            </Pressable>
          )}
          <IconButton
            accessibilityLabel={`Fechar Country Experience de ${profile.displayName}`}
            onPress={closeCountryExperience}
          >
            <X size={16} color={palette.text.secondary} />
          </IconButton>
        </View>
      </View>

      {/* Navegação persistente entre as 5 seções */}
      <View style={[styles.tabsWrap, { borderBottomColor: palette.surface.border }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContent}
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <Pressable
                key={tab.id}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                onPress={() => setActiveTab(tab.id)}
                style={[
                  styles.tabItem,
                  isActive && { borderBottomColor: palette.accent.primary },
                ]}
              >
                <Text
                  style={[
                    styles.tabLabel,
                    { color: isActive ? palette.text.primary : palette.text.muted },
                  ]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Corpo editorial com rolagem própria */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, isWide && styles.scrollContentDesktop]}
        showsVerticalScrollIndicator
      >
        <Animated.View
          key={`${profile.entityId}-${activeTab}`}
          entering={reducedMotion ? undefined : FadeIn.duration(200)}
          style={styles.readingColumn}
        >
          {activeTab === 'overview' && (
            <OverviewSection
              profile={profile}
              experience={experience}
              onExploreDivisions={() => onExploreCountryDivisions(profile.entityId)}
            />
          )}
          {activeTab === 'history' && (
            <HistorySection
              profile={profile}
              experience={experience}
              sourcesById={sourcesById}
              isWide={isWide}
              onLocateDivision={
                onLocateDivision
                  ? (code) => onLocateDivision(profile.entityId, code)
                  : undefined
              }
            />
          )}
          {activeTab === 'indigenous' && (
            <IndigenousSection profile={profile} experience={experience} />
          )}
          {activeTab === 'culture' && (
            <CultureSection profile={profile} experience={experience} />
          )}
          {activeTab === 'sources' && (
            <SourcesSection sources={sources} experience={experience} />
          )}
        </Animated.View>
      </ScrollView>

      {/* Barra fixa inferior no mobile */}
      {!isWide && (
        <View
          style={[
            styles.mobileFooter,
            { backgroundColor: surfaceBg, borderTopColor: palette.surface.border },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            onPress={() => onExploreCountryDivisions(profile.entityId)}
            style={({ pressed }) => [
              styles.mobileCta,
              { backgroundColor: palette.accent.primary },
              pressed && { opacity: 0.88 },
            ]}
          >
            <Text style={styles.mobileCtaText}>
              Explorar {profile.adminNomenclature.count}{' '}
              {profile.adminNomenclature.plural === 'unidades federativas'
                ? 'estados'
                : profile.adminNomenclature.plural}{' '}
              no mapa
            </Text>
            <ArrowRight size={15} color="#FFFFFF" />
          </Pressable>
        </View>
      )}
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    zIndex: 35,
  },
  shell: {
    position: 'absolute',
    zIndex: 40,
    top: 0,
    bottom: 0,
    right: 0,
  },
  shellDesktop: {
    width: '50%',
    minWidth: 440,
    maxWidth: 640,
    borderLeftWidth: 1,
    shadowColor: '#020617',
    shadowOffset: { width: -12, height: 0 },
    shadowOpacity: 0.16,
    shadowRadius: 32,
    elevation: 18,
  },
  shellMobile: {
    left: 0,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  topTitles: {
    flex: 1,
  },
  topEyebrow: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  topName: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: Typography.size.lg,
    fontWeight: '800',
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  headerCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: Radii.pill,
  },
  headerCtaText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 12,
    fontWeight: '700',
  },
  tabsWrap: {
    borderBottomWidth: 1,
  },
  tabsContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.lg,
  },
  tabItem: {
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabLabel: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xl * 2,
  },
  scrollContentDesktop: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  readingColumn: {
    width: '100%',
  },
  mobileFooter: {
    borderTopWidth: 1,
    padding: Spacing.md,
  },
  mobileCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: 12,
    borderRadius: Radii.md,
  },
  mobileCtaText: {
    fontFamily: Typography.fontFamily.sans,
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
