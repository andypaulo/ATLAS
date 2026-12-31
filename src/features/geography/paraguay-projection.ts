import { geoArea } from 'd3-geo';
import type { Feature, FeatureCollection, Geometry, Position } from 'geojson';

import { PARAGUAY_DIVISIONS_BY_CODE } from '@/data/countries/pry/divisions';
import rawParaguayAdm1 from '@/data/geo/countries/pry-adm1.json';
import { getSharedGeoPathGenerator } from '@/features/geography/brazil-projection';
import type { ProjectedAdminDivision } from '@/features/geography/uruguay-projection';

interface ParaguayFeatureProps {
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
  item: Feature<Geometry, ParaguayFeatureProps>,
): Feature<Geometry, ParaguayFeatureProps> {
  const geom = item.geometry;
  if (geom.type === 'Polygon') {
    const fixed = geom.coordinates.map((ring, idx) => rewindRing(ring, idx === 0));
    const candidate: Feature<Geometry, ParaguayFeatureProps> = {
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

let cachedInPlaceParaguay: ProjectedAdminDivision[] | null = null;

/** Retorna as 18 unidades ADM1 do Paraguai projetadas in-place no viewBox continental (960×820). */
export function getInPlaceParaguayDivisions(): ProjectedAdminDivision[] {
  if (cachedInPlaceParaguay) return cachedInPlaceParaguay;

  const collection = rawParaguayAdm1 as unknown as FeatureCollection<
    Geometry,
    ParaguayFeatureProps
  >;
  const rewound = collection.features.map(rewindFeature);
  const pathGenerator = getSharedGeoPathGenerator();

  const divisions: ProjectedAdminDivision[] = [];
  for (const item of rewound) {
    const d = pathGenerator(item);
    if (!d) continue;

    const rawCentroid = pathGenerator.centroid(item);
    const [[x0, y0], [x1, y1]] = pathGenerator.bounds(item);
    const centroid: [number, number] = [
      Number.isFinite(rawCentroid[0]) ? rawCentroid[0] : (x0 + x1) / 2,
      Number.isFinite(rawCentroid[1]) ? rawCentroid[1] : (y0 + y1) / 2,
    ];

    const meta = PARAGUAY_DIVISIONS_BY_CODE[item.properties.shapeISO];
    divisions.push({
      id: meta?.id ?? `country:pry:${item.properties.shapeISO}`,
      officialCode: item.properties.shapeISO,
      name: meta?.name ?? item.properties.shapeName,
      d,
      centroid,
      area: geoArea(item),
    });
  }

  // Maiores primeiro garante que Assunção (117 km²) fique sempre clicável acima de Central
  cachedInPlaceParaguay = divisions.sort((a, b) => b.area - a.area);
  return cachedInPlaceParaguay;
}
