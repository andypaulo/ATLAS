/**
 * Utilitários puros de formatação geográfica e normalização textual.
 */

const ptBrInt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
const ptBrDec = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatPopulation(value: number): string {
  return ptBrInt.format(value);
}

export function formatAreaKm2(area: number): string {
  return `${ptBrInt.format(Math.round(area))} km²`;
}

export function formatDensity(population: number, area: number): string {
  if (area <= 0) return '—';
  return `${ptBrDec.format(population / area)} hab/km²`;
}

/** Remove acentos e normaliza para caixa baixa (usado na busca por estado/capital). */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
