import { Palette } from '@/styles/tokens';
import type { BrazilRegionId, Region } from '@/types/geography';

export const BRAZIL_REGIONS: (Region & { id: BrazilRegionId })[] = [
  {
    id: 'norte',
    name: 'Norte',
    abbreviation: 'N',
    color: Palette.regions.norte.fill,
    hoverColor: Palette.regions.norte.hover,
  },
  {
    id: 'nordeste',
    name: 'Nordeste',
    abbreviation: 'NE',
    color: Palette.regions.nordeste.fill,
    hoverColor: Palette.regions.nordeste.hover,
  },
  {
    id: 'centro-oeste',
    name: 'Centro-Oeste',
    abbreviation: 'CO',
    color: Palette.regions['centro-oeste'].fill,
    hoverColor: Palette.regions['centro-oeste'].hover,
  },
  {
    id: 'sudeste',
    name: 'Sudeste',
    abbreviation: 'SE',
    color: Palette.regions.sudeste.fill,
    hoverColor: Palette.regions.sudeste.hover,
  },
  {
    id: 'sul',
    name: 'Sul',
    abbreviation: 'S',
    color: Palette.regions.sul.fill,
    hoverColor: Palette.regions.sul.hover,
  },
];
