import type { BrazilRegionId } from '@/types/geography';

export interface StateIndexEntry {
  /** Código oficial da UF no IBGE. */
  id: string;
  name: string;
  abbreviation: string;
  regionId: BrazilRegionId;
}

/**
 * Índice mínimo das 27 Unidades Federativas do Brasil (chave = código IBGE).
 * Mantém a geometria completamente desacoplada do conteúdo editorial (Fase 4).
 */
export const BRAZIL_STATE_INDEX: Record<string, StateIndexEntry> = {
  '11': { id: '11', name: 'Rondônia', abbreviation: 'RO', regionId: 'norte' },
  '12': { id: '12', name: 'Acre', abbreviation: 'AC', regionId: 'norte' },
  '13': { id: '13', name: 'Amazonas', abbreviation: 'AM', regionId: 'norte' },
  '14': { id: '14', name: 'Roraima', abbreviation: 'RR', regionId: 'norte' },
  '15': { id: '15', name: 'Pará', abbreviation: 'PA', regionId: 'norte' },
  '16': { id: '16', name: 'Amapá', abbreviation: 'AP', regionId: 'norte' },
  '17': { id: '17', name: 'Tocantins', abbreviation: 'TO', regionId: 'norte' },
  '21': { id: '21', name: 'Maranhão', abbreviation: 'MA', regionId: 'nordeste' },
  '22': { id: '22', name: 'Piauí', abbreviation: 'PI', regionId: 'nordeste' },
  '23': { id: '23', name: 'Ceará', abbreviation: 'CE', regionId: 'nordeste' },
  '24': { id: '24', name: 'Rio Grande do Norte', abbreviation: 'RN', regionId: 'nordeste' },
  '25': { id: '25', name: 'Paraíba', abbreviation: 'PB', regionId: 'nordeste' },
  '26': { id: '26', name: 'Pernambuco', abbreviation: 'PE', regionId: 'nordeste' },
  '27': { id: '27', name: 'Alagoas', abbreviation: 'AL', regionId: 'nordeste' },
  '28': { id: '28', name: 'Sergipe', abbreviation: 'SE', regionId: 'nordeste' },
  '29': { id: '29', name: 'Bahia', abbreviation: 'BA', regionId: 'nordeste' },
  '31': { id: '31', name: 'Minas Gerais', abbreviation: 'MG', regionId: 'sudeste' },
  '32': { id: '32', name: 'Espírito Santo', abbreviation: 'ES', regionId: 'sudeste' },
  '33': { id: '33', name: 'Rio de Janeiro', abbreviation: 'RJ', regionId: 'sudeste' },
  '35': { id: '35', name: 'São Paulo', abbreviation: 'SP', regionId: 'sudeste' },
  '41': { id: '41', name: 'Paraná', abbreviation: 'PR', regionId: 'sul' },
  '42': { id: '42', name: 'Santa Catarina', abbreviation: 'SC', regionId: 'sul' },
  '43': { id: '43', name: 'Rio Grande do Sul', abbreviation: 'RS', regionId: 'sul' },
  '50': { id: '50', name: 'Mato Grosso do Sul', abbreviation: 'MS', regionId: 'centro-oeste' },
  '51': { id: '51', name: 'Mato Grosso', abbreviation: 'MT', regionId: 'centro-oeste' },
  '52': { id: '52', name: 'Goiás', abbreviation: 'GO', regionId: 'centro-oeste' },
  '53': { id: '53', name: 'Distrito Federal', abbreviation: 'DF', regionId: 'centro-oeste' },
};
