import { geoArea, geoMercator, geoPath } from 'd3-geo';
import type { Feature, FeatureCollection, GeoJsonProperties, Geometry, Position } from 'geojson';
import { feature, merge } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';

import rawBrazilTopology from '@/data/geo/brazil-states.topojson.json';
import rawSouthAmericaNeighbors from '@/data/geo/south-america-neighbors.json';
import { BRAZIL_STATE_INDEX, type StateIndexEntry } from '@/data/states/brazil-index';
import type { TerritoryAvailability, TerritoryType } from '@/types/geography';

export const BRAZIL_VIEWBOX = {
  width: 960,
  height: 820,
} as const;

export interface ProjectedTerritory {
  id: string;
  meta: StateIndexEntry;
  type: 'state';
  availability: 'available';
  d: string;
  centroid: [number, number];
  bounds: { x: number; y: number; width: number; height: number };
  /** Área esférica normalizada (usada para ordenar Z: estados menores como DF ficam por cima). */
  area: number;
}

export interface ProjectedNeighbor {
  id: string;
  name: string;
  type: Exclude<TerritoryType, 'state'>;
  availability: TerritoryAvailability;
  d: string;
  centroid: [number, number];
  bounds: { x: number; y: number; width: number; height: number };
  area: number;
}

type BrazilTopology = Topology<{
  states: GeometryCollection<{ codarea: string }>;
}>;

interface NeighborProperties {
  id: string;
  name: string;
  type: Exclude<TerritoryType, 'state'>;
  availability: TerritoryAvailability;
}

/**
 * IBGE/RFC 7946 usa orientação anti-horária em anéis externos, enquanto o d3-geo
 * exige orientação horária esférica. Sem isso, cada UF é interpretada como
 * "o planeta inteiro menos o estado". Esta função corrige a orientação na origem.
 */
function rewindRing(ring: Position[], clockwise: boolean): Position[] {
  let signedArea = 0;
  for (let i = 0, len = ring.length - 1; i < len; i++) {
    signedArea += (ring[i + 1][0] - ring[i][0]) * (ring[i + 1][1] + ring[i][1]);
  }
  const isClockwise = signedArea > 0;
  return isClockwise === clockwise ? ring : [...ring].reverse();
}

function rewindPolygonCoords(coords: Position[][]): Position[][] {
  return coords.map((ring, idx) => rewindRing(ring, idx === 0));
}

function rewindFeature<P extends GeoJsonProperties>(item: Feature<Geometry, P>): Feature<Geometry, P> {
  const geom = item.geometry;
  if (geom.type === 'Polygon') {
    const candidate: Feature<Geometry, P> = {
      ...item,
      geometry: { ...geom, coordinates: rewindPolygonCoords(geom.coordinates) },
    };
    return geoArea(candidate) > Math.PI * 2
      ? {
          ...item,
          geometry: { ...geom, coordinates: geom.coordinates.map((r, i) => rewindRing(r, i !== 0)) },
        }
      : candidate;
  }
  if (geom.type === 'MultiPolygon') {
    const fixed = geom.coordinates.map((poly) => {
      const candidatePoly = rewindPolygonCoords(poly);
      const testArea = geoArea({ type: 'Polygon', coordinates: candidatePoly });
      return testArea > Math.PI * 2 ? poly.map((r, i) => rewindRing(r, i !== 0)) : candidatePoly;
    });
    return { ...item, geometry: { ...geom, coordinates: fixed } };
  }
  return item;
}

export interface ProjectedCountrySilhouette {
  id: string;
  name: string;
  d: string;
  centroid: [number, number];
  bounds: { x: number; y: number; width: number; height: number };
}

let cachedTerritories: ProjectedTerritory[] | null = null;
let cachedNeighbors: ProjectedNeighbor[] | null = null;
let cachedBrazilCountry: ProjectedCountrySilhouette | null = null;
let cachedProjection: ReturnType<typeof geoMercator> | null = null;

function ensureProjection() {
  if (cachedTerritories && cachedNeighbors) return;

  const topology = rawBrazilTopology as unknown as BrazilTopology;
  const rawBrazil = feature(topology, topology.objects.states) as FeatureCollection<
    Geometry,
    { codarea: string }
  >;
  const brazilFeatures = rawBrazil.features.map(rewindFeature);

  const rawNeighbors = rawSouthAmericaNeighbors as unknown as FeatureCollection<
    Geometry,
    NeighborProperties
  >;
  const neighborFeatures = rawNeighbors.features.map(rewindFeature);

  // Projeção única compartilhada entre Brasil (27 UFs) e vizinhos da América do Sul
  const combined: FeatureCollection<Geometry> = {
    type: 'FeatureCollection',
    features: [...brazilFeatures, ...neighborFeatures],
  };

  const projection = geoMercator().fitExtent(
    [
      [56, 26],
      [BRAZIL_VIEWBOX.width - 56, BRAZIL_VIEWBOX.height - 26],
    ],
    combined,
  );
  cachedProjection = projection;
  const pathGenerator = geoPath(projection);

  const projectedStates = brazilFeatures.reduce<ProjectedTerritory[]>((acc, item) => {
    const id = String(item.properties?.codarea ?? '');
    const meta = BRAZIL_STATE_INDEX[id];
    const d = pathGenerator(item);
    if (!meta || !d) return acc;

    const rawCentroid = pathGenerator.centroid(item);
    const [[x0, y0], [x1, y1]] = pathGenerator.bounds(item);

    acc.push({
      id,
      meta,
      type: 'state',
      availability: 'available',
      d,
      centroid: [
        Number.isFinite(rawCentroid[0]) ? rawCentroid[0] : (x0 + x1) / 2,
        Number.isFinite(rawCentroid[1]) ? rawCentroid[1] : (y0 + y1) / 2,
      ],
      bounds: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 },
      area: geoArea(item),
    });
    return acc;
  }, []);

  const projectedNeighbors = neighborFeatures.reduce<ProjectedNeighbor[]>((acc, item) => {
    const props = item.properties;
    const d = pathGenerator(item);
    if (!props || !d) return acc;

    const rawCentroid = pathGenerator.centroid(item);
    const [[x0, y0], [x1, y1]] = pathGenerator.bounds(item);

    acc.push({
      id: props.id,
      name: props.name,
      type: props.type,
      availability: props.availability,
      d,
      centroid: [
        Number.isFinite(rawCentroid[0]) ? rawCentroid[0] : (x0 + x1) / 2,
        Number.isFinite(rawCentroid[1]) ? rawCentroid[1] : (y0 + y1) / 2,
      ],
      bounds: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 },
      area: geoArea(item),
    });
    return acc;
  }, []);

  // Renderiza maiores primeiro e menores por último (garante DF sempre visível acima de GO)
  cachedTerritories = projectedStates.sort((a, b) => b.area - a.area);
  cachedNeighbors = projectedNeighbors.sort((a, b) => b.area - a.area);

  // Silhueta única do Brasil (usada na transição de escala América do Sul)
  const mergedGeom = merge(
    topology,
    topology.objects.states.geometries as Parameters<typeof merge>[1],
  );
  const mergedFeature = rewindFeature<GeoJsonProperties>({
    type: 'Feature',
    properties: {},
    geometry: mergedGeom,
  });
  const countryD = pathGenerator(mergedFeature) ?? '';
  const rawCountryCentroid = pathGenerator.centroid(mergedFeature);
  const [[bx0, by0], [bx1, by1]] = pathGenerator.bounds(mergedFeature);
  cachedBrazilCountry = {
    id: '076',
    name: 'Brasil',
    d: countryD,
    centroid: [
      Number.isFinite(rawCountryCentroid[0]) ? rawCountryCentroid[0] : (bx0 + bx1) / 2,
      Number.isFinite(rawCountryCentroid[1]) ? rawCountryCentroid[1] : (by0 + by1) / 2,
    ],
    bounds: { x: bx0, y: by0, width: bx1 - bx0, height: by1 - by0 },
  };
}

/** Retorna as 27 UFs do Brasil projetadas na camada cartográfica unificada. */
export function getProjectedBrazilStates(): ProjectedTerritory[] {
  ensureProjection();
  return cachedTerritories ?? [];
}

/** Retorna os 11 países vizinhos + Guiana Francesa na mesma projeção cartográfica. */
export function getProjectedSouthAmericaNeighbors(): ProjectedNeighbor[] {
  ensureProjection();
  return cachedNeighbors ?? [];
}

/** Retorna a célula única do Brasil (fronteira externa mesclada) para a escala continental. */
export function getProjectedBrazilCountry(): ProjectedCountrySilhouette {
  ensureProjection();
  return cachedBrazilCountry!;
}

/**
 * Reaproveita a projeção continental unificada para projetar subdivisões ADM1
 * exatamente sobre o território do país no mapa principal (revelação contínua in-place).
 */
export function getSharedGeoPathGenerator() {
  ensureProjection();
  return geoPath(cachedProjection!);
}
