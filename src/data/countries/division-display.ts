/**
 * Siglas cartográficas legíveis para as 18 divisões ADM1 do Paraguai
 * (substituem os códigos numéricos ISO `PY-1..PY-19` no mapa e nos selos).
 */
export const PARAGUAY_ABBREVIATIONS: Record<string, string> = {
  'PY-ASU': 'ASU',
  'PY-1': 'CON',
  'PY-2': 'SPE',
  'PY-3': 'COR',
  'PY-4': 'GUA',
  'PY-5': 'CAA',
  'PY-6': 'CAZ',
  'PY-7': 'ITA',
  'PY-8': 'MIS',
  'PY-9': 'PAR',
  'PY-10': 'APA',
  'PY-11': 'CEN',
  'PY-12': 'ÑEE',
  'PY-13': 'AMA',
  'PY-14': 'CAN',
  'PY-15': 'PHA',
  'PY-16': 'APY',
  'PY-19': 'BOQ',
};

export function getParaguayAbbreviation(isoCode: string): string {
  return PARAGUAY_ABBREVIATIONS[isoCode] ?? isoCode.replace('PY-', '');
}

/**
 * Bandeiras nacionais verificadas (Domínio público) usadas como preenchimento
 * animado nos territórios/subdivisões da Fase 2 enquanto bandeiras departamentais
 * individuais são incorporadas progressivamente.
 */
export const COUNTRY_FLAG_URLS: Record<string, string> = {
  'country:ury': 'https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_Uruguay.svg',
  'country:pry': 'https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_Paraguay.svg',
};
