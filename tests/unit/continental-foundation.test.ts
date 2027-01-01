import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  CROSSWALK_BY_ISO3,
  CROSSWALK_BY_M49,
  SOUTH_AMERICA_CROSSWALK,
} from '@/data/countries/entity-crosswalk';
import { GEO_DATA_CATALOG } from '@/data/geo/catalog';
import rawNeighbors from '@/data/geo/south-america-neighbors.json';

describe('Fase 2.1 — Crosswalk territorial e proveniência', () => {
  it('mapeia exatamente os 12 países soberanos + Guiana Francesa sem duplicidades', () => {
    expect(SOUTH_AMERICA_CROSSWALK).toHaveLength(13);
    expect(Object.keys(CROSSWALK_BY_ISO3)).toHaveLength(13);
    expect(Object.keys(CROSSWALK_BY_M49)).toHaveLength(13);

    const guf = CROSSWALK_BY_ISO3.GUF;
    expect(guf.entityId).toBe('territory:guf');
    expect(guf.m49).toBe('254');
    expect(guf.politicalStatus).toBe('overseas-territory');
    expect(guf.adminCodeSystem).toBe('INSEE-COG');

    expect(CROSSWALK_BY_ISO3.BRA.m49).toBe('076');
    expect(CROSSWALK_BY_ISO3.BRA.adminCodeSystem).toBe('IBGE');
  });

  it('mantém correspondência exata com os 12 vizinhos em UTF-8 válido', () => {
    for (const f of rawNeighbors.features) {
      const m49 = String(f.id);
      const entry = CROSSWALK_BY_M49[m49];
      expect(entry).toBeDefined();
      expect(f.properties.name).toBe(entry.displayName);
      expect(f.properties.name).not.toMatch(/Ã/);
    }
  });

  it('valida existência e SHA-256 de todas as geometrias congeladas no catálogo', () => {
    expect(GEO_DATA_CATALOG.length).toBeGreaterThanOrEqual(4);

    for (const item of GEO_DATA_CATALOG) {
      const fullPath = path.resolve(process.cwd(), item.filePath);
      expect(fs.existsSync(fullPath)).toBe(true);
      const content = fs.readFileSync(fullPath);
      const digest = crypto.createHash('sha256').update(content).digest('hex').toUpperCase();
      expect(digest).toBe(item.sha256);
    }
  });

  it('valida as malhas ADM1 congeladas da Onda 1 (Uruguai e Paraguai)', () => {
    const ury = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'src/data/geo/countries/ury-adm1.json'), 'utf8'),
    );
    const pry = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'src/data/geo/countries/pry-adm1.json'), 'utf8'),
    );

    expect(ury.features).toHaveLength(20);
    expect(pry.features).toHaveLength(18);
    expect(pry.features.some((f: { properties: { shapeISO: string } }) => f.properties.shapeISO === 'PY-ASU')).toBe(true);
  });
});
