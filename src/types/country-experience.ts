/**
 * Contratos do Country Experience (Fase 2) — experiência editorial imersiva por país.
 * Paralelo e independente de `src/types/geography.ts` (estados do Brasil).
 */

export type CountryExperienceTab =
  | 'overview'
  | 'history'
  | 'indigenous'
  | 'culture'
  | 'sources';

export interface EditorialMedia {
  id: string;
  /** URL HTTPS pública licenciada ou asset estático importado localmente. */
  source: string | number;
  kind: 'photo' | 'map' | 'painting' | 'document' | 'flag';
  title: string;
  caption: string;
  credit: string;
  license: string;
  sourceUrl: string;
  yearLabel?: string;
}

export interface TimelineEvent {
  id: string;
  periodId: string;
  dateLabel: string;
  title: string;
  summary: string;
  explanation: string;
  consequences: string;
  mediaIds: string[];
  /** Códigos ISO 3166-2 relacionados ao acontecimento (para destacar/localizar no mapa). */
  relatedDivisionCodes?: string[];
  sourceIds: string[];
}

export interface IndigenousPeopleGroup {
  id: string;
  name: string;
  historicalRegion: string;
  contemporaryPresence?: string;
  languageFamily?: string;
  summary: string;
  sourceIds: string[];
}

export interface CulturalHighlight {
  id: string;
  category:
    | 'language'
    | 'heritage'
    | 'architecture'
    | 'tradition'
    | 'gastronomy'
    | 'symbol'
    | 'region';
  title: string;
  description: string;
  mediaId?: string;
  sourceIds: string[];
}

export interface CountryExperienceData {
  entityId: string;
  flagMediaId: string;
  heroEyebrow: string;
  heroSummary: string;
  geographyHighlights: string[];
  timelineEvents: TimelineEvent[];
  indigenousGroups: IndigenousPeopleGroup[];
  indigenousContemporaryNote: string;
  culturalHighlights: CulturalHighlight[];
  media: Record<string, EditorialMedia>;
}
