import { geoArea, geoMercator, geoPath } from 'd3-geo';
import type { Feature, FeatureCollection, Geometry, Position } from 'geojson';

import { getSharedGeoPathGenerator } from '@/features/geography/brazil-projection';
import {
  URUGUAY_CONTESTED_FEATURE_NOTE,
  URUGUAY_DIVISIONS_BY_CODE,
} from '@/data/countries/ury/divisions';
import rawUruguayAdm1 from '@/data/geo/countries/ury-adm1.json';

export const URUGUAY_VIEWBOX = {
  width: 360,
  height: 360,
} as const;

export interface ProjectedAdminDivision {
  id: string;
  officialCode: string;
  name: string;
  d: string;
  centroid: [number, number];
  bounds: { x: number; y: number; width: number; height: number };
  area: number;
  isContested?: boolean;
}

interface UruguayFeatureProps {
  shapeID: string;
  shapeName: string;
  shapeISO: string;
  shapeGroup: string;
}

function rewindRing(ring: Position[], clockwise: boolean): Position[] {
  let signedArea = 0;
  for (let i = 0, len = ring.length - 1; i < len; i++) {
    signedArea += (ring[i + 1][0] - ring[i][0]) * (ring[i + 1][1] + ring[i][1]);
  }
  const isClockwise = signedArea > 0;
  return isClockwise === clockwise ? ring : [...ring].reverse();
}

function rewindFeature(
  item: Feature<Geometry, UruguayFeatureProps>,
): Feature<Geometry, UruguayFeatureProps> {
  const geom = item.geometry;
  if (geom.type === 'Polygon') {
    const fixed = geom.coordinates.map((ring, idx) => rewindRing(ring, idx === 0));
    const candidate: Feature<Geometry, UruguayFeatureProps> = {
      ...item,
      geometry: { ...geom, coordinates: fixed },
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
      const candidatePoly = poly.map((ring, idx) => rewindRing(ring, idx === 0));
      const testArea = geoArea({ type: 'Polygon', coordinates: candidatePoly });
      return testArea > Math.PI * 2 ? poly.map((r, i) => rewindRing(r, i !== 0)) : candidatePoly;
    });
    return { ...item, geometry: { ...geom, coordinates: fixed } };
  }
  return item;
}

let cachedDivisions: ProjectedAdminDivision[] | null = null;
let cachedContested: ProjectedAdminDivision | null = null;

function ensureUruguayProjection() {
  if (cachedDivisions) return;

  const collection = rawUruguayAdm1 as unknown as FeatureCollection<
    Geometry,
    UruguayFeatureProps
  >;
  const rewound = collection.features.map(rewindFeature);

  const projection = geoMercator().fitExtent(
    [
      [18, 18],
      [URUGUAY_VIEWBOX.width - 18, URUGUAY_VIEWBOX.height - 18],
    ],
    { type: 'FeatureCollection', features: rewound },
  );
  const pathGenerator = geoPath(projection);

  const divisions: ProjectedAdminDivision[] = [];
  let contested: ProjectedAdminDivision | null = null;

  for (const item of rewound) {
    const d = pathGenerator(item);
    if (!d) continue;

    const rawCentroid = pathGenerator.centroid(item);
    const [[x0, y0], [x1, y1]] = pathGenerator.bounds(item);
    const centroid: [number, number] = [
      Number.isFinite(rawCentroid[0]) ? rawCentroid[0] : (x0 + x1) / 2,
      Number.isFinite(rawCentroid[1]) ? rawCentroid[1] : (y0 + y1) / 2,
    ];

    if (item.properties.shapeID === URUGUAY_CONTESTED_FEATURE_NOTE.shapeID) {
      contested = {
        id: 'country:ury:contested',
        officialCode: item.properties.shapeISO,
        name: 'Rincón de Artigas (limite contestado)',
        d,
        centroid,
        bounds: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 },
        area: geoArea(item),
        isContested: true,
      };
      continue;
    }

    const meta = URUGUAY_DIVISIONS_BY_CODE[item.properties.shapeISO];
    divisions.push({
      id: meta?.id ?? `country:ury:${item.properties.shapeISO}`,
      officialCode: item.properties.shapeISO,
      name: meta?.name ?? item.properties.shapeName,
      d,
      centroid,
      bounds: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 },
      area: geoArea(item),
    });
  }

  // Maiores primeiro garante que Montevidéu fique sempre clicável acima de Canelones
  cachedDivisions = divisions.sort((a, b) => b.area - a.area);
  cachedContested = contested;
}

export function getProjectedUruguayDivisions(): ProjectedAdminDivision[] {
  ensureUruguayProjection();
  return cachedDivisions ?? [];
}

export function getProjectedUruguayContested(): ProjectedAdminDivision | null {
  ensureUruguayProjection();
  return cachedContested;
}

let cachedInPlaceDivisions: ProjectedAdminDivision[] | null = null;
let cachedInPlaceContested: ProjectedAdminDivision | null = null;

function ensureInPlaceUruguayProjection() {
  if (cachedInPlaceDivisions) return;

  const collection = rawUruguayAdm1 as unknown as FeatureCollection<
    Geometry,
    UruguayFeatureProps
  >;
  const rewound = collection.features.map(rewindFeature);
  const pathGenerator = getSharedGeoPathGenerator();

  const divisions: ProjectedAdminDivision[] = [];
  let contested: ProjectedAdminDivision | null = null;

  for (const item of rewound) {
    const d = pathGenerator(item);
    if (!d) continue;

    const rawCentroid = pathGenerator.centroid(item);
    const [[x0, y0], [x1, y1]] = pathGenerator.bounds(item);
    const centroid: [number, number] = [
      Number.isFinite(rawCentroid[0]) ? rawCentroid[0] : (x0 + x1) / 2,
      Number.isFinite(rawCentroid[1]) ? rawCentroid[1] : (y0 + y1) / 2,
    ];

    if (item.properties.shapeID === URUGUAY_CONTESTED_FEATURE_NOTE.shapeID) {
      contested = {
        id: 'country:ury:contested',
        officialCode: item.properties.shapeISO,
        name: 'Rincón de Artigas (limite contestado)',
        d,
        centroid,
        bounds: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 },
        area: geoArea(item),
        isContested: true,
      };
      continue;
    }

    const meta = URUGUAY_DIVISIONS_BY_CODE[item.properties.shapeISO];
    divisions.push({
      id: meta?.id ?? `country:ury:${item.properties.shapeISO}`,
      officialCode: item.properties.shapeISO,
      name: meta?.name ?? item.properties.shapeName,
      d,
      centroid,
      bounds: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 },
      area: geoArea(item),
    });
  }

  cachedInPlaceDivisions = divisions.sort((a, b) => b.area - a.area);
  cachedInPlaceContested = contested;
}

/** Retorna os 19 departamentos projetados diretamente no viewBox continental (960×820). */
export function getInPlaceUruguayDivisions(): ProjectedAdminDivision[] {
  ensureInPlaceUruguayProjection();
  return cachedInPlaceDivisions ?? [];
}

/** Retorna o polígono de limite contestado (Rincón de Artigas) no viewBox continental. */
export function getInPlaceUruguayContested(): ProjectedAdminDivision | null {
  ensureInPlaceUruguayProjection();
  return cachedInPlaceContested;
}
