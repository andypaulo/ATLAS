import { geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, Geometry } from 'geojson';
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
}

type BrazilTopology = Topology<{
  states: GeometryCollection<{ codarea: string }>;
}>;

let cachedTerritories: ProjectedTerritory[] | null = null;

/**
 * Converte o TopoJSON oficial do IBGE em paths SVG projetados (Mercator).
 * Resultado memoizado em módulo: executa uma única vez por sessão.
 */
export function getProjectedBrazilStates(): ProjectedTerritory[] {
  if (cachedTerritories) return cachedTerritories;

  const topology = rawBrazilTopology as unknown as BrazilTopology;
  const collection = feature(topology, topology.objects.states) as FeatureCollection<
    Geometry,
    { codarea: string }
  >;

  const projection = geoMercator().fitExtent(
    [
      [72, 48],
      [BRAZIL_VIEWBOX.width - 72, BRAZIL_VIEWBOX.height - 48],
    ],
    collection,
  );
  const pathGenerator = geoPath(projection);

  cachedTerritories = collection.features.reduce<ProjectedTerritory[]>((acc, item) => {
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
    });
    return acc;
  }, []);

  return cachedTerritories;
}
