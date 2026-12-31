import type { ContentSource } from '@/data/countries/ury/sources';

/**
 * Catálogo de fontes oficiais, institucionais e educativas do Paraguai.
 * Sem uso de Wikipedia como referência editorial ou estatística.
 */
export const PARAGUAY_SOURCES: ContentSource[] = [
  {
    id: 'ine-py-censo-2022',
    institution: 'Instituto Nacional de Estadística (INE) — Paraguay',
    title: 'Censo Nacional de Población y Viviendas 2022 — Resultados Finales',
    url: 'https://www.ine.gov.py/',
    referenceYear: 2022,
    accessDate: '2026-12-31',
    category: 'statistics',
    notes: 'População total nacional de 6.109.903 habitantes distribuída entre Asunción e 17 departamentos.',
  },
  {
    id: 'ine-py-anuario-superficie',
    institution: 'Instituto Nacional de Estadística (INE) — Paraguay',
    title: 'Anuario Estadístico del Paraguay — Superficie departamental (406.752 km²)',
    url: 'https://www.ine.gov.py/',
    referenceYear: 2022,
    accessDate: '2026-12-31',
    category: 'geography',
  },
  {
    id: 'geoboundaries-pry-adm1',
    institution: 'geoBoundaries / DGEEC-INE Paraguay',
    title: 'geoBoundaries PRY-ADM1 (release 63826900)',
    url: 'https://www.geoboundaries.org/api/current/gbOpen/PRY/ADM1/',
    referenceYear: 2012,
    accessDate: '2026-12-31',
    category: 'geography',
    notes: 'Snapshot congelado em src/data/geo/countries/pry-adm1.json (CC BY 4.0) com 18 feições (17 departamentos + Asunción).',
  },
  {
    id: 'snc-py-cultura',
    institution: 'Secretaría Nacional de Cultura (SNC) — Paraguay',
    title: 'Archivo Nacional, patrimônio histórico e cultura paraguaia',
    url: 'https://www.cultura.gov.py/',
    accessDate: '2026-12-31',
    category: 'history',
  },
  {
    id: 'unesco-py-misiones',
    institution: 'UNESCO — World Heritage Centre',
    title: 'Missões Jesuíticas de La Santísima Trinidad del Paraná e Jesús de Tavarangüé',
    url: 'https://whc.unesco.org/en/list/648/',
    referenceYear: 1993,
    accessDate: '2026-12-31',
    category: 'heritage',
  },
  {
    id: 'mre-py-institucional',
    institution: 'Ministerio de Relaciones Exteriores — República del Paraguay',
    title: 'Dados institucionais, história republicana e língua oficial guarani',
    url: 'https://www.mre.gov.py/',
    accessDate: '2026-12-31',
    category: 'institutional',
  },
  {
    id: 'bcp-py-moneda',
    institution: 'Banco Central del Paraguay (BCP)',
    title: 'Moneda Nacional — Guaraní (PYG)',
    url: 'https://www.bcp.gov.py/',
    accessDate: '2026-12-31',
    category: 'institutional',
  },
  {
    id: 'itaipu-binacional',
    institution: 'Itaipu Binacional',
    title: 'Histórico e operação da Usina Hidrelétrica de Itaipu (Paraguai–Brasil)',
    url: 'https://www.itaipu.gov.py/',
    accessDate: '2026-12-31',
    category: 'institutional',
  },
];

export const PARAGUAY_SOURCES_BY_ID: Record<string, ContentSource> = Object.fromEntries(
  PARAGUAY_SOURCES.map((source) => [source.id, source]),
);
