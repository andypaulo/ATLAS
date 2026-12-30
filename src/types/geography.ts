import type { Geometry } from 'geojson';

/**
 * Contratos geográficos e de estado visual do ATLAS.
 * Projetados para escalar de UFs/Regiões (v1 Brasil) para Países, Continentes e Planeta.
 */

export type GeographicScale = 'country' | 'region' | 'state' | 'continent' | 'planet';

export type TerritoryType = 'state' | 'country' | 'territory';

export type TerritoryAvailability = 'available' | 'coming-soon';

/** Modelo unificado para qualquer território renderizado na camada cartográfica. */
export interface Territory {
  id: string;
  name: string;
  type: TerritoryType;
  availability: TerritoryAvailability;
  geometry: Geometry;
}

export type TerritoryVisualState = 'default' | 'hover' | 'selected';

export type BrazilRegionId = 'norte' | 'nordeste' | 'centro-oeste' | 'sudeste' | 'sul';

export interface Region {
  id: BrazilRegionId | (string & {});
  name: string;
  abbreviation: string;
  color: string;
  hoverColor: string;
}

export interface PopulationData {
  value: number;
  referenceYear: number;
}

export interface State {
  /** Código oficial da UF no IBGE (ex: "35" para São Paulo). */
  id: string;
  name: string;
  abbreviation: string;
  regionId: BrazilRegionId | (string & {});
  capital: string;
  flag: string;
  /** Área territorial oficial em km² (IBGE). */
  area: number;
  population: PopulationData;
  demonym: string;
  description: string;
  curiosities: string[];
  culturalNotes?: string;
}

export interface CameraState {
  scale: number;
  translateX: number;
  translateY: number;
}

export interface NavigationEntry {
  scale: GeographicScale;
  regionId: string | null;
  stateId: string | null;
}
