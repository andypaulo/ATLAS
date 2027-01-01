import { describe, expect, it } from 'vitest';

import {
  BRAZIL_EXPERIENCE,
  BRAZIL_SOURCES_BY_ID,
} from '@/data/countries/bra/experience';
import { URUGUAY_DIVISIONS_BY_CODE } from '@/data/countries/ury/divisions';
import { URUGUAY_EXPERIENCE } from '@/data/countries/ury/experience';
import { URUGUAY_SOURCES_BY_ID } from '@/data/countries/ury/sources';
import { useAtlasStore } from '@/stores/useAtlasStore';

describe('Fase 2 — Country Experience (piloto Uruguai + Brasil)', () => {
  it('valida integridade de fontes e licenças de mídia do Uruguai', () => {
    expect(URUGUAY_EXPERIENCE.timelineEvents.length).toBeGreaterThanOrEqual(5);
    expect(URUGUAY_EXPERIENCE.indigenousGroups.length).toBeGreaterThanOrEqual(3);
    expect(URUGUAY_EXPERIENCE.culturalHighlights.length).toBeGreaterThanOrEqual(4);

    for (const media of Object.values(URUGUAY_EXPERIENCE.media)) {
      expect(media.credit.length).toBeGreaterThan(0);
      expect(media.license.length).toBeGreaterThan(0);
      expect(media.sourceUrl.startsWith('https://')).toBe(true);
    }

    for (const ev of URUGUAY_EXPERIENCE.timelineEvents) {
      for (const id of ev.sourceIds) {
        expect(URUGUAY_SOURCES_BY_ID[id], `sourceId ausente: ${id}`).toBeDefined();
      }
      for (const code of ev.relatedDivisionCodes ?? []) {
        expect(URUGUAY_DIVISIONS_BY_CODE[code], `divisão ausente: ${code}`).toBeDefined();
      }
    }
  });

  it('valida integridade básica de fontes do Country Experience do Brasil', () => {
    for (const ev of BRAZIL_EXPERIENCE.timelineEvents) {
      for (const id of ev.sourceIds) {
        expect(BRAZIL_SOURCES_BY_ID[id], `sourceId ausente: ${id}`).toBeDefined();
      }
    }
    expect(BRAZIL_EXPERIENCE.media[BRAZIL_EXPERIENCE.flagMediaId]).toBeDefined();
  });

  it('separa corretamente os 3 estados no store (Country Experience ≠ Divisão ≠ UF)', () => {
    const store = useAtlasStore.getState();

    // 1. Abrir Country Experience do Uruguai
    store.openCountryExperience('country:ury');
    expect(useAtlasStore.getState().activeExperienceEntityId).toBe('country:ury');
    expect(useAtlasStore.getState().selectedCountryEntityId).toBe('country:ury');
    expect(useAtlasStore.getState().selectedDivisionId).toBeNull();
    expect(useAtlasStore.getState().selectedStateId).toBeNull();

    // 2. Clicar em um departamento fecha o Country Experience e abre apenas o modal da divisão
    store.selectDivision('country:ury:UY-MO');
    expect(useAtlasStore.getState().activeExperienceEntityId).toBeNull();
    expect(useAtlasStore.getState().selectedDivisionId).toBe('country:ury:UY-MO');

    // 3. Abrir Country Experience do Brasil na visão continental
    store.openCountryExperience('country:bra');
    expect(useAtlasStore.getState().activeExperienceEntityId).toBe('country:bra');
    expect(useAtlasStore.getState().selectedDivisionId).toBeNull();

    // 4. Selecionar uma UF fecha o Country Experience
    store.selectState('35');
    expect(useAtlasStore.getState().activeExperienceEntityId).toBeNull();
    expect(useAtlasStore.getState().selectedStateId).toBe('35');

    // Limpeza
    store.selectState(null);
    store.selectCountry(null);
    store.closeCountryExperience();
  });
});
