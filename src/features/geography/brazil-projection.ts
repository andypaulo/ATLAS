import { geoArea, geoMercator, geoPath } from 'd3-geo';
import type { Feature, FeatureCollection, Geometry, Position } from 'geojson';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';

import rawBrazilTopology from '@/data/geo/brazil-states.topojson.json';
import { BRAZIL_STATE_INDEX, type StateIndexEntry } from '@/data/states/brazil-index';

export const BRAZIL_VIEWBOX = {
  width: 960,
  height: 820,
} as const;

export interface ProjectedTerritory {
  id: string;
  meta: StateIndexEntry;
  d: string;
  centroid: [number, number];
  bounds: { x: number; y: number; width: number; height: number };
  /** Área esférica normalizada (usada para ordenar Z: estados menores como DF ficam por cima). */
  area: number;
}

type BrazilTopology = Topology<{
  states: GeometryCollection<{ codarea: string }>;
}>;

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

function rewindFeature(item: Feature<Geometry, { codarea: string }>): Feature<Geometry, { codarea: string }> {
  const geom = item.geometry;
  if (geom.type === 'Polygon') {
    const candidate: Feature<Geometry, { codarea: string }> = {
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

let cachedTerritories: ProjectedTerritory[] | null = null;

/**
 * Converte o TopoJSON oficial do IBGE em paths SVG projetados (Mercator)
 * com orientação esférica corrigida e ordem Z (menores por cima, garantindo DF visível).
 */
export function getProjectedBrazilStates(): ProjectedTerritory[] {
  if (cachedTerritories) return cachedTerritories;

  const topology = rawBrazilTopology as unknown as BrazilTopology;
  const rawCollection = feature(topology, topology.objects.states) as FeatureCollection<
    Geometry,
    { codarea: string }
  >;

  const collection: FeatureCollection<Geometry, { codarea: string }> = {
    type: 'FeatureCollection',
    features: rawCollection.features.map(rewindFeature),
  };

  const projection = geoMercator().fitExtent(
    [
      [64, 42],
      [BRAZIL_VIEWBOX.width - 64, BRAZIL_VIEWBOX.height - 42],
    ],
    collection,
  );
  const pathGenerator = geoPath(projection);

  const projected = collection.features.reduce<ProjectedTerritory[]>((acc, item) => {
    const id = String(item.properties?.codarea ?? '');
    const meta = BRAZIL_STATE_INDEX[id];
    const d = pathGenerator(item);
    if (!meta || !d) return acc;

    const rawCentroid = pathGenerator.centroid(item);
    const [[x0, y0], [x1, y1]] = pathGenerator.bounds(item);

    acc.push({
      id,
      meta,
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
  cachedTerritories = projected.sort((a, b) => b.area - a.area);
  return cachedTerritories;
}
