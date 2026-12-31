import { describe, expect, it } from 'vitest';

import {
  getProjectedUruguayContested,
  getProjectedUruguayDivisions,
} from '@/features/geography/uruguay-projection';
import { useAtlasStore } from '@/stores/useAtlasStore';

describe('Fase 2.3 — Projeção e estado continental (Uruguai)', () => {
  it('projeta os 19 departamentos com paths SVG válidos e separa o limite contestado', () => {
    const divisions = getProjectedUruguayDivisions();
    const contested = getProjectedUruguayContested();

    expect(divisions).toHaveLength(19);
    for (const div of divisions) {
      expect(div.d.startsWith('M')).toBe(true);
      expect(Number.isFinite(div.centroid[0])).toBe(true);
      expect(Number.isFinite(div.centroid[1])).toBe(true);
    }

    // Montevidéu (menor área) deve ser renderizado por último para manter clique livre acima de Canelones
    expect(divisions[divisions.length - 1].officialCode).toBe('UY-MO');

    expect(contested).not.toBeNull();
    expect(contested?.isContested).toBe(true);
    expect(contested?.d.startsWith('M')).toBe(true);
  });

  it('alterna estado continental sem interferir na seleção de estados do Brasil', () => {
    const store = useAtlasStore.getState();

    store.selectCountry('country:ury');
    expect(useAtlasStore.getState().selectedCountryEntityId).toBe('country:ury');
    expect(useAtlasStore.getState().selectedStateId).toBeNull();
    expect(useAtlasStore.getState().selectedDivisionId).toBeNull();

    store.selectDivision('country:ury:UY-MO');
    expect(useAtlasStore.getState().selectedDivisionId).toBe('country:ury:UY-MO');

    store.selectState('35');
    expect(useAtlasStore.getState().selectedStateId).toBe('35');
    expect(useAtlasStore.getState().selectedCountryEntityId).toBeNull();
    expect(useAtlasStore.getState().selectedDivisionId).toBeNull();

    // Limpa estado global após o teste
    store.selectState(null);
    store.selectCountry(null);
  });
});
