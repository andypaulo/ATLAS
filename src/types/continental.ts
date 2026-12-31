/**
 * Contratos da Fase 2 (América do Sul) — paralelos aos contratos brasileiros existentes.
 * Não altera nem substitui `State` em `src/types/geography.ts`.
 */

export interface EntityCrosswalk {
  /** Identificador interno estável do ATLAS (independente de nome exibido ou fonte). */
  entityId: string;
  /** Código ISO 3166-1 alpha-3 (exigido por APIs como geoBoundaries). */
  iso3: string;
  /** Código numérico UN M49 (preserva compatibilidade com south-america-neighbors.json). */
  m49: string;
  /** Código IBGE quando aplicável (reservado às UFs do Brasil). */
  ibge?: string;
  /** Sistema de código administrativo de 1º nível adotado para o território. */
  adminCodeSystem: string;
  /** Nome de exibição em português. */
  displayName: string;
  politicalStatus: 'sovereign-country' | 'overseas-territory';
}

export interface DataProvenance {
  id: string;
  provider: string;
  sourceName: string;
  sourceUrl: string;
  version?: string;
  referenceYear?: number;
  retrievalDate: string;
  license: string;
  format: 'topojson' | 'geojson' | 'json';
  transformations: string[];
  /** Caminho relativo à raiz do repositório. */
  filePath: string;
  sha256: string;
  notes?: string;
}

export interface AdminDivision {
  id: string;
  parentEntityId: string;
  officialCode: string;
  name: string;
  nomenclature: string;
  capital?: string;
  areaKm2?: number;
  population?: {
    value: number;
    referenceYear: number;
    kind: 'census' | 'estimate' | 'projection';
    sourceId: string;
  };
  regionalSummary: string;
  curiosities: string[];
  sourceIds: string[];
}

export interface HistoricalPeriod {
  id: string;
  title: string;
  dateLabel: string;
  summary: string;
  sourceIds: string[];
}

export interface CountryProfile {
  entityId: string;
  officialName: string;
  displayName: string;
  politicalStatus: 'sovereign-country' | 'overseas-territory';
  sovereignParent?: string;
  capital: string;
  languages: string[];
  currency: { code: string; name: string };
  areaKm2: number;
  population: {
    value: number;
    referenceYear: number;
    kind: 'census' | 'estimate' | 'projection';
    sourceId: string;
  };
  adminNomenclature: { singular: string; plural: string; count: number };
  introduction: string;
  indigenousHistory: string;
  colonialHistory?: string;
  independenceOrStatus: string;
  modernFormation: string;
  culturalContext: string;
  periods: HistoricalPeriod[];
  sourceIds: string[];
}
