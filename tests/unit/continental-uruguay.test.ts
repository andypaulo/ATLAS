import { describe, expect, it } from 'vitest';

import {
  URUGUAY_CONTESTED_FEATURE_NOTE,
  URUGUAY_DIVISIONS,
  URUGUAY_DIVISIONS_BY_CODE,
} from '@/data/countries/ury/divisions';
import { URUGUAY_PROFILE } from '@/data/countries/ury/profile';
import { URUGUAY_SOURCES_BY_ID } from '@/data/countries/ury/sources';
import uryAdm1 from '@/data/geo/countries/ury-adm1.json';

describe('Fase 2.2 — Piloto Uruguai (URY)', () => {
  it('alinha os 19 departamentos aos códigos ISO 3166-2 do snapshot geoBoundaries', () => {
    expect(URUGUAY_DIVISIONS).toHaveLength(19);

    const uniqueIsoCodes = new Set(
      uryAdm1.features.map((feature) => feature.properties.shapeISO),
    );
    expect(uniqueIsoCodes.size).toBe(19);

    for (const code of uniqueIsoCodes) {
      expect(URUGUAY_DIVISIONS_BY_CODE[code]).toBeDefined();
    }

    const contested = uryAdm1.features.find(
      (feature) => feature.properties.shapeID === URUGUAY_CONTESTED_FEATURE_NOTE.shapeID,
    );
    expect(contested).toBeDefined();
    expect(contested?.properties.shapeName).toBe('LIMITE CONTESTADO');
  });

  it('mantém somas departamentais consistentes com o total nacional do INE', () => {
    const populationSum = URUGUAY_DIVISIONS.reduce(
      (acc, div) => acc + (div.population?.value ?? 0),
      0,
    );
    const areaSum = URUGUAY_DIVISIONS.reduce((acc, div) => acc + (div.areaKm2 ?? 0), 0);

    expect(populationSum).toBe(URUGUAY_PROFILE.population.value);
    expect(populationSum).toBe(3499451);
    expect(areaSum).toBe(URUGUAY_PROFILE.areaKm2);
    expect(areaSum).toBe(175016);
  });

  it('referencia apenas fontes verificáveis com URLs HTTPS válidas', () => {
    const allSourceIds = new Set<string>([
      ...URUGUAY_PROFILE.sourceIds,
      URUGUAY_PROFILE.population.sourceId,
      ...URUGUAY_PROFILE.periods.flatMap((period) => period.sourceIds),
      ...URUGUAY_DIVISIONS.flatMap((div) => [
        ...div.sourceIds,
        ...(div.population ? [div.population.sourceId] : []),
      ]),
      URUGUAY_CONTESTED_FEATURE_NOTE.sourceId,
    ]);

    for (const id of allSourceIds) {
      const source = URUGUAY_SOURCES_BY_ID[id];
      expect(source, `sourceId ausente: ${id}`).toBeDefined();
      expect(source.url.startsWith('https://')).toBe(true);
    }
  });

  it('garante textos editoriais únicos entre os 19 departamentos', () => {
    const summaries = new Set(URUGUAY_DIVISIONS.map((div) => div.regionalSummary));
    expect(summaries.size).toBe(19);
    for (const div of URUGUAY_DIVISIONS) {
      expect(div.capital?.length).toBeGreaterThan(0);
      expect(div.curiosities.length).toBeGreaterThan(0);
    }
  });
});
