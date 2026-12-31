/**
 * Catálogo de fontes verificáveis para o perfil nacional e os 19 departamentos do Uruguai.
 * Não inventa referências nem mistura anos de referência sem identificação explícita.
 */

export interface ContentSource {
  id: string;
  institution: string;
  title: string;
  url: string;
  referenceYear?: number;
  accessDate: string;
  category: 'statistics' | 'geography' | 'history' | 'heritage' | 'institutional';
  notes?: string;
}

export const URUGUAY_SOURCES: ContentSource[] = [
  {
    id: 'ine-uy-censo-2023',
    institution: 'Instituto Nacional de Estadística (INE) — Uruguay',
    title: 'Censo de Población, Hogares y Viviendas 2023 — Resultados Definitivos',
    url: 'https://www.gub.uy/instituto-nacional-estadistica/censo2023',
    referenceYear: 2023,
    accessDate: '2026-12-31',
    category: 'statistics',
    notes:
      'População total nacional de 3.499.451 habitantes (com estimativa de omissão censal). Dados departamentais conforme tabulações definitivas do Censo 2023.',
  },
  {
    id: 'ine-uy-anuario-superficie',
    institution: 'Instituto Nacional de Estadística (INE) — Uruguay',
    title: 'Anuario Estadístico Nacional — Superficie terrestre por departamento',
    url: 'https://www.gub.uy/instituto-nacional-estadistica/datos-y-estadisticas/estadisticas/anuario-estadistico',
    referenceYear: 2023,
    accessDate: '2026-12-31',
    category: 'geography',
    notes:
      'Soma da superfície terrestre dos 19 departamentos: 175.016 km² (a área total incluindo águas internas e lagoas é tradicionalmente registrada em 176.215 km²).',
  },
  {
    id: 'geoboundaries-ury-adm1',
    institution: 'geoBoundaries / IDE Uruguay',
    title: 'geoBoundaries URY-ADM1 (release 66152727)',
    url: 'https://www.geoboundaries.org/api/current/gbOpen/URY/ADM1/',
    referenceYear: 2025,
    accessDate: '2026-12-31',
    category: 'geography',
    notes:
      'Snapshot congelado em src/data/geo/countries/ury-adm1.json (licença OGL v1.0). Inclui 19 departamentos e 1 polígono adicional de limite contestado (Rincón de Artigas, shapeISO UY-AR).',
  },
  {
    id: 'mhn-uy-historia',
    institution: 'Museo Histórico Nacional (MEC) — Uruguay',
    title: 'Coleções e narrativa histórica da formação da República Oriental do Uruguai',
    url: 'https://www.museohistorico.gub.uy/',
    accessDate: '2026-12-31',
    category: 'history',
    notes: 'Período colonial, ciclo artiguista, independência (1825–1828) e Constituição de 1830.',
  },
  {
    id: 'parlamento-uy-constitucion-1830',
    institution: 'Poder Legislativo — República Oriental del Uruguay',
    title: 'Constitución de 1830 e documentação institucional',
    url: 'https://parlamento.gub.uy/',
    referenceYear: 1830,
    accessDate: '2026-12-31',
    category: 'institutional',
    notes: 'Juramento da primeira Constituição em 18 de julho de 1830 e organização departamental.',
  },
  {
    id: 'anep-uy-independencia',
    institution: 'ANEP — Administración Nacional de Educación Pública (Uruguay)',
    title: 'Recursos didáticos sobre a Convención Preliminar de Paz (1828) e a criação do Estado Oriental',
    url: 'https://www.anep.edu.uy/',
    referenceYear: 1828,
    accessDate: '2026-12-31',
    category: 'history',
  },
  {
    id: 'unesco-uy-patrimonio',
    institution: 'UNESCO — World Heritage Centre & Intangible Cultural Heritage',
    title: 'Sítios do Patrimônio Mundial e Patrimônio Cultural Imaterial do Uruguai',
    url: 'https://whc.unesco.org/en/statesparties/uy',
    accessDate: '2026-12-31',
    category: 'heritage',
    notes:
      'Colônia do Sacramento (1995), Paisagem Industrial de Fray Bentos (2015), Igreja de Cristo Obrero em Atlántida (2021), Candombe (2009) e Tango (2009, compartilhado com a Argentina).',
  },
  {
    id: 'bcu-uy-moneda',
    institution: 'Banco Central del Uruguay (BCU)',
    title: 'Moneda Nacional — Peso Uruguayo (UYU)',
    url: 'https://www.bcu.gub.uy/',
    accessDate: '2026-12-31',
    category: 'institutional',
  },
];

export const URUGUAY_SOURCES_BY_ID: Record<string, ContentSource> = Object.fromEntries(
  URUGUAY_SOURCES.map((source) => [source.id, source]),
);
