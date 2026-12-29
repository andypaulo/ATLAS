/**
 * Estado global do ATLAS (Zustand).
 * Mantém o estado lógico (escala, seleção, hover, região, câmera e histórico)
 * completamente independente das animações visuais.
 */

import { create } from 'zustand';

import type { CameraState, GeographicScale, NavigationEntry } from '@/types/geography';

const INITIAL_CAMERA: CameraState = {
  scale: 1,
  translateX: 0,
  translateY: 0,
};

const MIN_ZOOM = 0.8;
const MAX_ZOOM = 6;

interface AtlasStore {
  scale: GeographicScale;
  selectedStateId: string | null;
  hoveredStateId: string | null;
  activeRegionId: string | null;
  searchQuery: string;
  camera: CameraState;
  history: NavigationEntry[];

  selectState: (stateId: string | null) => void;
  setHoveredState: (stateId: string | null) => void;
  selectRegion: (regionId: string | null) => void;
  setSearchQuery: (query: string) => void;
  setCamera: (patch: Partial<CameraState>) => void;
  zoomBy: (factor: number) => void;
  resetCamera: () => void;
  goBack: () => void;
}

export const useAtlasStore = create<AtlasStore>((set, get) => ({
  scale: 'country',
  selectedStateId: null,
  hoveredStateId: null,
  activeRegionId: null,
  searchQuery: '',
  camera: INITIAL_CAMERA,
  history: [],

  selectState: (stateId) => {
    const { scale, activeRegionId, selectedStateId, history } = get();
    if (stateId === selectedStateId) return;

    const entry: NavigationEntry = { scale, regionId: activeRegionId, stateId: selectedStateId };
    set({
      selectedStateId: stateId,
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
      scale: regionId ? 'region' : 'country',
      history: [...history.slice(-19), entry],
    });
  },

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  setCamera: (patch) =>
    set((state) => ({
      camera: {
        ...state.camera,
        ...patch,
        scale: Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, patch.scale ?? state.camera.scale)),
      },
    })),

  zoomBy: (factor) =>
    set((state) => ({
      camera: {
        ...state.camera,
        scale: Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, state.camera.scale * factor)),
      },
    })),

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
}));
