/**
 * Estado global do ATLAS (Zustand).
 * Mantém o estado lógico (escala, seleção, hover, região, câmera e histórico)
 * completamente independente das animações visuais.
 */

import { create } from 'zustand';

import { clampCamera, MAX_CAMERA_ZOOM, MIN_CAMERA_ZOOM } from '@/features/geography/screen-anchor';
import type { ThemeMode } from '@/styles/tokens';
import type { CameraState, GeographicScale, NavigationEntry } from '@/types/geography';

const INITIAL_CAMERA: CameraState = {
  scale: 1,
  translateX: 0,
  translateY: 0,
};

interface AtlasStore {
  scale: GeographicScale;
  selectedStateId: string | null;
  hoveredStateId: string | null;
  activeRegionId: string | null;
  /** País selecionado na camada continental (Fase 2), paralelo a selectedStateId do Brasil. */
  selectedCountryEntityId: string | null;
  /** Divisão administrativa de 1º nível selecionada dentro do país continental. */
  selectedDivisionId: string | null;
  /** País aberto no Country Experience (experiência editorial de 66% à direita). */
  activeExperienceEntityId: string | null;
  searchQuery: string;
  camera: CameraState;
  history: NavigationEntry[];
  /** null = segue automaticamente a preferência do sistema/navegador. */
  themeOverride: ThemeMode | null;

  selectState: (stateId: string | null) => void;
  setHoveredState: (stateId: string | null) => void;
  selectRegion: (regionId: string | null) => void;
  selectCountry: (entityId: string | null) => void;
  selectDivision: (divisionId: string | null) => void;
  openCountryExperience: (entityId: string) => void;
  closeCountryExperience: () => void;
  setSearchQuery: (query: string) => void;
  setCamera: (patch: Partial<CameraState>) => void;
  zoomBy: (factor: number) => void;
  resetCamera: () => void;
  goBack: () => void;
  setThemeOverride: (mode: ThemeMode | null) => void;
}

export const useAtlasStore = create<AtlasStore>((set, get) => ({
  scale: 'country',
  selectedStateId: null,
  hoveredStateId: null,
  activeRegionId: null,
  selectedCountryEntityId: null,
  selectedDivisionId: null,
  activeExperienceEntityId: null,
  searchQuery: '',
  camera: INITIAL_CAMERA,
  history: [],
  themeOverride: null,

  selectState: (stateId) => {
    const { scale, activeRegionId, selectedStateId, history } = get();
    if (stateId === selectedStateId) return;

    const entry: NavigationEntry = { scale, regionId: activeRegionId, stateId: selectedStateId };
    set({
      selectedStateId: stateId,
      selectedCountryEntityId: stateId ? null : get().selectedCountryEntityId,
      selectedDivisionId: stateId ? null : get().selectedDivisionId,
      activeExperienceEntityId: stateId ? null : get().activeExperienceEntityId,
      scale: stateId ? 'state' : activeRegionId ? 'region' : 'country',
      history: [...history.slice(-19), entry],
    });
  },

  setHoveredState: (stateId) => set({ hoveredStateId: stateId }),

  selectRegion: (regionId) => {
    const { scale, activeRegionId, selectedStateId, history } = get();
    if (regionId === activeRegionId && !selectedStateId) return;

    const entry: NavigationEntry = { scale, regionId: activeRegionId, stateId: selectedStateId };
    set({
      activeRegionId: regionId,
      selectedStateId: null,
      selectedCountryEntityId: null,
      selectedDivisionId: null,
      activeExperienceEntityId: null,
      scale: regionId ? 'region' : 'country',
      history: [...history.slice(-19), entry],
    });
  },

  selectCountry: (entityId) => {
    if (entityId === get().selectedCountryEntityId && !get().selectedDivisionId) return;
    set({
      selectedCountryEntityId: entityId,
      selectedDivisionId: null,
      selectedStateId: entityId ? null : get().selectedStateId,
      scale: entityId ? 'continent' : get().activeRegionId ? 'region' : 'country',
    });
  },

  selectDivision: (divisionId) => {
    set({
      selectedDivisionId: divisionId,
      activeExperienceEntityId: divisionId ? null : get().activeExperienceEntityId,
    });
  },

  openCountryExperience: (entityId) => {
    set({
      activeExperienceEntityId: entityId,
      selectedCountryEntityId: entityId,
      selectedDivisionId: null,
      selectedStateId: null,
      scale: 'continent',
    });
  },

  closeCountryExperience: () => {
    set((state) => ({
      activeExperienceEntityId: null,
      selectedCountryEntityId: state.selectedDivisionId ? state.selectedCountryEntityId : null,
    }));
  },

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  setCamera: (patch) =>
    set((state) => ({
      camera: clampCamera({
        ...state.camera,
        ...patch,
      }),
    })),

  zoomBy: (factor) =>
    set((state) => {
      const prev = state.camera;
      const nextScale = Math.min(MAX_CAMERA_ZOOM, Math.max(MIN_CAMERA_ZOOM, prev.scale * factor));
      if (nextScale <= 1) {
        return { camera: { scale: nextScale, translateX: 0, translateY: 0 } };
      }

      // Ao afastar (zoom out), puxa o deslocamento proporcionalmente para o centro
      // evitando que o mapa fique preso fora da tela após explorar as bordas.
      const retractRatio =
        factor < 1 && prev.scale > 1
          ? Math.min(1, (nextScale - 1) / (prev.scale - 1))
          : 1;

      return {
        camera: clampCamera({
          scale: nextScale,
          translateX: prev.translateX * retractRatio,
          translateY: prev.translateY * retractRatio,
        }),
      };
    }),

  resetCamera: () => set({ camera: INITIAL_CAMERA }),

  goBack: () => {
    const { history } = get();
    if (history.length === 0) return;

    const previous = history[history.length - 1];
    set({
      scale: previous.scale,
      activeRegionId: previous.regionId,
      selectedStateId: previous.stateId,
      history: history.slice(0, -1),
    });
  },

  setThemeOverride: (themeOverride) => set({ themeOverride }),
}));
