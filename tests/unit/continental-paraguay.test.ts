import { describe, expect, it } from 'vitest';

import {
  PARAGUAY_DIVISIONS,
  PARAGUAY_DIVISIONS_BY_CODE,
} from '@/data/countries/pry/divisions';
import { PARAGUAY_EXPERIENCE } from '@/data/countries/pry/experience';
import { PARAGUAY_PROFILE } from '@/data/countries/pry/profile';
import {
  PARAGUAY_SOURCES,
  PARAGUAY_SOURCES_BY_ID,
} from '@/data/countries/pry/sources';
import pryAdm1 from '@/data/geo/countries/pry-adm1.json';
import { getInPlaceParaguayDivisions } from '@/features/geography/paraguay-projection';

describe('Fase 2.4 — Paraguai (PRY)', () => {
  it('alinha as 18 divisões (Asunción + 17 departamentos) aos códigos ISO 3166-2', () => {
    expect(PARAGUAY_DIVISIONS).toHaveLength(18);
    expect(pryAdm1.features).toHaveLength(18);

    for (const feature of pryAdm1.features) {
      expect(PARAGUAY_DIVISIONS_BY_CODE[feature.properties.shapeISO]).toBeDefined();
    }
  });

  it('mantém somas departamentais idênticas ao Censo 2022 e Anuário do INE', () => {
    const populationSum = PARAGUAY_DIVISIONS.reduce(
      (acc, div) => acc + (div.population?.value ?? 0),
      0,
    );
    const areaSum = PARAGUAY_DIVISIONS.reduce((acc, div) => acc + (div.areaKm2 ?? 0), 0);

    expect(populationSum).toBe(PARAGUAY_PROFILE.population.value);
    expect(populationSum).toBe(6109903);
    expect(areaSum).toBe(PARAGUAY_PROFILE.areaKm2);
    expect(areaSum).toBe(406752);
  });

  it('usa apenas fontes oficiais/institucionais (sem Wikipedia) e valida referências', () => {
    for (const src of PARAGUAY_SOURCES) {
      expect(src.url.startsWith('https://')).toBe(true);
      expect(src.url.toLowerCase()).not.toContain('wikipedia.org');
    }

    const allSourceIds = new Set<string>([
      ...PARAGUAY_PROFILE.sourceIds,
      PARAGUAY_PROFILE.population.sourceId,
      ...PARAGUAY_EXPERIENCE.timelineEvents.flatMap((e) => e.sourceIds),
      ...PARAGUAY_DIVISIONS.flatMap((d) => [
        ...d.sourceIds,
        ...(d.population ? [d.population.sourceId] : []),
      ]),
    ]);

    for (const id of allSourceIds) {
      expect(PARAGUAY_SOURCES_BY_ID[id], `sourceId ausente: ${id}`).toBeDefined();
    }
  });

  it('projeta as 18 unidades in-place com Assunção clicável por cima de Central', () => {
    const divisions = getInPlaceParaguayDivisions();
    expect(divisions).toHaveLength(18);
    expect(divisions[divisions.length - 1].officialCode).toBe('PY-ASU');

    for (const div of divisions) {
      expect(div.d.startsWith('M')).toBe(true);
      expect(Number.isFinite(div.centroid[0])).toBe(true);
      expect(Number.isFinite(div.centroid[1])).toBe(true);
    }
  });
});
