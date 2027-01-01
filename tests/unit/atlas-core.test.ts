import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

import { BRAZIL_STATE_INDEX } from '@/data/states/brazil-index';
import { BRAZIL_STATES } from '@/data/states/brazil-states';
import {
  getProjectedBrazilCountry,
  getProjectedBrazilStates,
  getProjectedSouthAmericaNeighbors,
} from '@/features/geography/brazil-projection';
import {
  clampCamera,
  computeFocusCamera,
  computePanelAnchor,
  computeUnificationProgress,
  computeZoomAtPoint,
  viewBoxToScreen,
} from '@/features/geography/screen-anchor';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { formatAreaKm2, formatDensity, formatPopulation, normalizeText } from '@/utils/format';

const EXPECTED_IBGE_CODES = [
  '11', '12', '13', '14', '15', '16', '17',
  '21', '22', '23', '24', '25', '26', '27', '28', '29',
  '31', '32', '33', '35',
  '41', '42', '43',
  '50', '51', '52', '53',
];

describe('Dados oficiais do Brasil (27 UFs)', () => {
  it('cobre exatamente os 27 códigos oficiais do IBGE em índice e conteúdo', () => {
    expect(Object.keys(BRAZIL_STATE_INDEX).sort()).toEqual(EXPECTED_IBGE_CODES);
    expect(Object.keys(BRAZIL_STATES).sort()).toEqual(EXPECTED_IBGE_CODES);
  });

  it('possui descrições únicas, dados positivos e bandeiras locais existentes', () => {
    const descriptions = new Set<string>();

    for (const id of EXPECTED_IBGE_CODES) {
      const state = BRAZIL_STATES[id];
      expect(state.name.length).toBeGreaterThan(2);
      expect(state.abbreviation).toHaveLength(2);
      expect(state.capital.length).toBeGreaterThan(2);
      expect(state.area).toBeGreaterThan(0);
      expect(state.population.value).toBeGreaterThan(0);
      expect(state.population.referenceYear).toBe(2022);
      expect(state.curiosities.length).toBeGreaterThanOrEqual(2);
      expect(descriptions.has(state.description)).toBe(false);
      descriptions.add(state.description);

      const flagPath = path.resolve(process.cwd(), state.flag);
      expect(fs.existsSync(flagPath)).toBe(true);
    }
  });
});

describe('Motor cartográfico (TopoJSON -> d3-geo)', () => {
  it('projeta os 27 territórios com paths SVG, centróides finitos e bounds válidos', () => {
    const territories = getProjectedBrazilStates();
    expect(territories).toHaveLength(27);

    const ids = territories.map((t) => t.id).sort();
    expect(ids).toEqual(EXPECTED_IBGE_CODES);

    for (const t of territories) {
      expect(t.d.startsWith('M')).toBe(true);
      expect(Number.isFinite(t.centroid[0])).toBe(true);
      expect(Number.isFinite(t.centroid[1])).toBe(true);
      expect(t.bounds.width).toBeGreaterThan(0);
      expect(t.bounds.height).toBeGreaterThan(0);
      // Garante que nenhuma UF foi invertida pelo winding order do d3-geo
      expect(t.bounds.width).toBeLessThan(450);
    }

    const byId = Object.fromEntries(territories.map((t) => [t.id, t]));
    // Posições geográficas reais: RR ao norte de RS; AC a oeste de RN
    expect(byId['14'].centroid[1]).toBeLessThan(byId['43'].centroid[1]);
    expect(byId['12'].centroid[0]).toBeLessThan(byId['24'].centroid[0]);
    // Distrito Federal (53) presente, dentro do bounding box de Goiás (52) e renderizado por cima
    const go = byId['52'];
    const df = byId['53'];
    expect(df.centroid[0]).toBeGreaterThan(go.bounds.x);
    expect(df.centroid[0]).toBeLessThan(go.bounds.x + go.bounds.width);
    expect(df.centroid[1]).toBeGreaterThan(go.bounds.y);
    expect(df.centroid[1]).toBeLessThan(go.bounds.y + go.bounds.height);
    expect(territories.findIndex((t) => t.id === '53')).toBeGreaterThan(
      territories.findIndex((t) => t.id === '52'),
    );
  });

  it('projeta os 11 países vizinhos e a Guiana Francesa como coming-soon', () => {
    const neighbors = getProjectedSouthAmericaNeighbors();
    expect(neighbors).toHaveLength(12);

    const frenchGuiana = neighbors.find((n) => n.id === '254');
    expect(frenchGuiana?.name).toBe('Guiana Francesa');
    expect(frenchGuiana?.type).toBe('territory');
    expect(frenchGuiana?.availability).toBe('coming-soon');

    const countries = neighbors.filter((n) => n.type === 'country');
    expect(countries).toHaveLength(11);
    for (const n of neighbors) {
      expect(n.availability).toBe('coming-soon');
      expect(n.d.startsWith('M')).toBe(true);
      expect(Number.isFinite(n.centroid[0])).toBe(true);
      expect(Number.isFinite(n.centroid[1])).toBe(true);
    }

    const brCountry = getProjectedBrazilCountry();
    expect(brCountry.id).toBe('076');
    expect(brCountry.name).toBe('Brasil');
    expect(brCountry.d.startsWith('M')).toBe(true);
  });
});

describe('Utilitários de formatação e busca', () => {
  it('formata população, área e densidade no padrão pt-BR', () => {
    expect(formatPopulation(44411238)).toBe('44.411.238');
    expect(formatAreaKm2(248219)).toBe('248.219 km²');
    expect(formatDensity(1000, 100)).toBe('10,0 hab/km²');
    expect(formatDensity(1000, 0)).toBe('—');
  });

  it('normaliza acentos e maiúsculas para busca', () => {
    expect(normalizeText('São Paulo')).toBe('sao paulo');
    expect(normalizeText('Belém')).toBe('belem');
    expect(normalizeText('  Cuiabá  ')).toBe('cuiaba');
  });
});

describe('Store global (useAtlasStore)', () => {
  beforeEach(() => {
    useAtlasStore.setState({
      scale: 'country',
      selectedStateId: null,
      hoveredStateId: null,
      activeRegionId: null,
      searchQuery: '',
      camera: { scale: 1, translateX: 0, translateY: 0 },
      history: [],
    });
  });

  it('gerencia seleção, região e histórico de navegação', () => {
    const store = useAtlasStore.getState();
    store.selectRegion('sudeste');
    expect(useAtlasStore.getState().scale).toBe('region');
    expect(useAtlasStore.getState().activeRegionId).toBe('sudeste');

    store.selectState('35');
    expect(useAtlasStore.getState().scale).toBe('state');
    expect(useAtlasStore.getState().selectedStateId).toBe('35');

    store.goBack();
    expect(useAtlasStore.getState().scale).toBe('region');
    expect(useAtlasStore.getState().selectedStateId).toBeNull();
    expect(useAtlasStore.getState().activeRegionId).toBe('sudeste');
  });

  it('limita o zoom entre 0.9 e 12, retorna ao centro no zoom out e reseta a câmera', () => {
    const store = useAtlasStore.getState();
    store.zoomBy(100);
    expect(useAtlasStore.getState().camera.scale).toBe(12);

    // Simula usuário explorando a ponta do mapa e afastando de volta
    store.setCamera({ translateX: 1000, translateY: 800 });
    store.zoomBy(0.5); // scale -> 3
    expect(Math.abs(useAtlasStore.getState().camera.translateX)).toBeLessThan(1000);
    store.zoomBy(0.1); // scale -> 0.9 (abaixo de 1 sempre centraliza)
    expect(useAtlasStore.getState().camera).toEqual({ scale: 0.9, translateX: 0, translateY: 0 });

    store.resetCamera();
    expect(useAtlasStore.getState().camera).toEqual({ scale: 1, translateX: 0, translateY: 0 });
  });
});

describe('Câmera cinematográfica e clamping', () => {
  it('clampCamera centraliza o mapa quando scale <= 1', () => {
    expect(clampCamera({ scale: 1, translateX: 500, translateY: -300 })).toEqual({
      scale: 1,
      translateX: 0,
      translateY: 0,
    });
  });

  it('computeFocusCamera enquadra estados com zoom proporcional e limitado', () => {
    const viewport = { width: 1440, height: 900 };
    const smallDf = computeFocusCamera({ x: 568, y: 417, width: 17, height: 10 }, [577, 422], viewport);
    const largeAm = computeFocusCamera({ x: 116, y: 102, width: 317, height: 217 }, [275, 211], viewport);
    expect(smallDf.scale).toBe(2.6);
    expect(largeAm.scale).toBeGreaterThanOrEqual(1.4);
    expect(largeAm.scale).toBeLessThan(smallDf.scale);
  });

  it('computeZoomAtPoint mantém o ponto sob o cursor fixo ao aproximar', () => {
    const viewport = { width: 1440, height: 900 };
    const prev = { scale: 1.5, translateX: 0, translateY: 0 };
    const px = 900;
    const py = 300;
    const next = computeZoomAtPoint(prev, 1.2, px, py, viewport);
    const cx = viewport.width / 2;
    const cy = viewport.height / 2;
    // Coordenada no espaço base sob o cursor antes e depois do zoom deve ser igual
    const beforeX = (px - cx - prev.translateX) / prev.scale;
    const afterX = (px - cx - next.translateX) / next.scale;
    const beforeY = (py - cy - prev.translateY) / prev.scale;
    const afterY = (py - cy - next.translateY) / next.scale;
    expect(afterX).toBeCloseTo(beforeX, 4);
    expect(afterY).toBeCloseTo(beforeY, 4);
  });

  it('computeUnificationProgress unifica continuamente os estados conforme o zoom out', () => {
    expect(computeUnificationProgress(1.75, false)).toBe(0);
    expect(computeUnificationProgress(1.48, false)).toBe(0);
    const mid = computeUnificationProgress(1.3, false);
    expect(mid).toBeGreaterThan(0.4);
    expect(mid).toBeLessThan(0.6);
    expect(computeUnificationProgress(1.12, false)).toBe(1);
    expect(computeUnificationProgress(0.95, false)).toBe(1);
    // Com um estado selecionado, nunca unifica
    expect(computeUnificationProgress(1.0, true)).toBe(0);
  });
});

describe('Ancoragem do painel contextual (screen-anchor)', () => {
  const viewport = { width: 1440, height: 900 };
  const baseCamera = { scale: 1, translateX: 0, translateY: 0 };

  it('posiciona à direita quando há espaço livre e acompanha pan', () => {
    const anchor = computePanelAnchor(
      { x: 200, y: 200, width: 100, height: 100 },
      [250, 250],
      viewport,
      baseCamera,
      340,
      400,
    );
    expect(anchor.side).toBe('right');
    const [rightEdge] = viewBoxToScreen(300, 250, viewport, baseCamera);
    expect(anchor.left).toBeCloseTo(rightEdge + 20, 4);

    const panned = computePanelAnchor(
      { x: 200, y: 200, width: 100, height: 100 },
      [250, 250],
      viewport,
      { scale: 1, translateX: 60, translateY: 0 },
      340,
      400,
    );
    expect(panned.left).toBeCloseTo(anchor.left + 60, 4);
  });

  it('inverte automaticamente para a esquerda em estados próximos da borda leste', () => {
    const anchor = computePanelAnchor(
      { x: 760, y: 220, width: 80, height: 60 },
      [800, 250],
      viewport,
      baseCamera,
      340,
      400,
    );
    expect(anchor.side).toBe('left');
    const [leftEdge] = viewBoxToScreen(760, 250, viewport, baseCamera);
    expect(anchor.left).toBeCloseTo(leftEdge - 20 - 340, 4);
  });
});
