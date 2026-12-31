import { describe, expect, it } from 'vitest';

import {
  computeCountryRevealProgress,
  screenToViewBox,
  URUGUAY_REVEAL_END_SCALE,
  URUGUAY_REVEAL_START_SCALE,
  viewBoxToScreen,
} from '@/features/geography/screen-anchor';
import {
  getInPlaceUruguayContested,
  getInPlaceUruguayDivisions,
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

  it('projeta os 19 departamentos in-place na projeção continental compartilhada', () => {
    const divisions = getInPlaceUruguayDivisions();
    const contested = getInPlaceUruguayContested();

    expect(divisions).toHaveLength(19);
    expect(contested).not.toBeNull();

    // Verifica que os centróides caem na região sul-sudeste do viewBox 960×820 (posição real do Uruguai)
    for (const div of divisions) {
      expect(div.centroid[0]).toBeGreaterThan(450);
      expect(div.centroid[0]).toBeLessThan(700);
      expect(div.centroid[1]).toBeGreaterThan(450);
      expect(div.centroid[1]).toBeLessThan(700);
    }
  });

  it('calcula revelação contínua e reversível e inverte viewBox ↔ tela com precisão', () => {
    expect(
      computeCountryRevealProgress(2.0, URUGUAY_REVEAL_START_SCALE, URUGUAY_REVEAL_END_SCALE),
    ).toBe(0);
    expect(
      computeCountryRevealProgress(
        (URUGUAY_REVEAL_START_SCALE + URUGUAY_REVEAL_END_SCALE) / 2,
        URUGUAY_REVEAL_START_SCALE,
        URUGUAY_REVEAL_END_SCALE,
      ),
    ).toBeCloseTo(0.5, 5);
    expect(
      computeCountryRevealProgress(6.0, URUGUAY_REVEAL_START_SCALE, URUGUAY_REVEAL_END_SCALE),
    ).toBe(1);

    const viewport = { width: 1280, height: 720 };
    const camera = { scale: 4.2, translateX: -140, translateY: -220 };
    const [sx, sy] = viewBoxToScreen(560, 580, viewport, camera);
    const [vx, vy] = screenToViewBox(sx, sy, viewport, camera);
    expect(vx).toBeCloseTo(560, 4);
    expect(vy).toBeCloseTo(580, 4);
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
