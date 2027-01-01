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

const WMC = 'https://commons.wikimedia.org/wiki/Special:FilePath/';

/**
 * Bandeiras nacionais oficiais (Domínio público) usadas no preenchimento animado
 * da silhueta do país quando selecionado na escala continental.
 * `?width=640` força entrega raster (PNG) no Wikimedia Commons para que
 * `preserveAspectRatio="xMidYMid slice"` preencha 100% da área sem brechas nem distorção.
 */
export const COUNTRY_FLAG_URLS: Record<string, string> = {
  'country:bra': `${WMC}Flag_of_Brazil.svg?width=640`,
  'country:ury': `${WMC}Flag_of_Uruguay.svg?width=640`,
  'country:pry': `${WMC}Flag_of_Paraguay.svg?width=640`,
};

/**
 * Bandeiras oficiais dos departamentos do Uruguai (Wikimedia Commons).
 * Nota: Montevidéu e Tacuarembó não possuem bandeira departamental oficial registrada
 * no Wikimedia Commons; nesses dois casos utiliza-se fallback para brasão/bandeira nacional.
 */
export const URUGUAY_DIVISION_FLAGS: Record<string, string> = {
  'country:ury:UY-AR': `${WMC}Flag_of_Artigas_Department.svg?width=480`,
  'country:ury:UY-CA': `${WMC}Flag_of_Canelones_Department.svg?width=480`,
  'country:ury:UY-CL': `${WMC}Flag_of_Cerro_Largo_Department.svg?width=480`,
  'country:ury:UY-CO': `${WMC}Flag_of_Colonia_Department.svg?width=480`,
  'country:ury:UY-DU': `${WMC}Flag_of_Durazno_Department.svg?width=480`,
  'country:ury:UY-FS': `${WMC}Flag_of_Flores_Department.svg?width=480`,
  'country:ury:UY-FD': `${WMC}Flag_of_Florida_Department.svg?width=480`,
  'country:ury:UY-LA': `${WMC}Flag_of_Lavalleja_Department.svg?width=480`,
  'country:ury:UY-MA': `${WMC}Bandera_de_la_Ciudad_de_Maldonado.svg?width=480`,
  'country:ury:UY-MO': `${WMC}Coat_of_arms_of_Montevideo_Department.png?width=480`,
  'country:ury:UY-PA': `${WMC}Flag_of_Paysand%C3%BA_Department.svg?width=480`,
  'country:ury:UY-RN': `${WMC}Flag_of_Rio_Negro_Department.svg?width=480`,
  'country:ury:UY-RV': `${WMC}Flag_of_Rivera_Department.png?width=480`,
  'country:ury:UY-RO': `${WMC}Flag_of_Rocha_Department.svg?width=480`,
  'country:ury:UY-SA': `${WMC}Flag_of_Salto_Department.svg?width=480`,
  'country:ury:UY-SJ': `${WMC}Flag_of_San_Jos%C3%A9_Department.svg?width=480`,
  'country:ury:UY-SO': `${WMC}Flag_of_Soriano_Department.svg?width=480`,
  'country:ury:UY-TT': `${WMC}Flag_of_Treinta_y_Tres_Department.svg?width=480`,
  // Tacuarembó não possui bandeira oficial adotada no Commons; usa bandeira nacional como fallback visual
  'country:ury:UY-TA': `${WMC}Flag_of_Uruguay.svg?width=480`,
};

/**
 * Bandeiras oficiais das 18 unidades ADM1 do Paraguai (Wikimedia Commons).
 */
export const PARAGUAY_DIVISION_FLAGS: Record<string, string> = {
  'country:pry:PY-ASU': `${WMC}Flag_of_Asunci%C3%B3n.svg?width=480`,
  'country:pry:PY-1': `${WMC}Flag_of_Concepci%C3%B3n_Department.svg?width=480`,
  'country:pry:PY-2': `${WMC}Flag_of_San_Pedro_Department_(Paraguay).svg?width=480`,
  'country:pry:PY-3': `${WMC}Flag_of_Cordillera,_Paraguay.svg?width=480`,
  'country:pry:PY-4': `${WMC}Flag_of_Guair%C3%A1_Department.svg?width=480`,
  'country:pry:PY-5': `${WMC}Flag_of_Caaguaz%C3%BA_Department.svg?width=480`,
  'country:pry:PY-6': `${WMC}Flag_of_Caazap%C3%A1_Department.svg?width=480`,
  'country:pry:PY-7': `${WMC}Flag_of_Itap%C3%BAa_Department.svg?width=480`,
  'country:pry:PY-8': `${WMC}Flag_of_Misiones,_Paraguay.svg?width=480`,
  'country:pry:PY-9': `${WMC}Flag_of_Paraguar%C3%AD_Department.svg?width=480`,
  'country:pry:PY-10': `${WMC}Flag_of_Alto_Paran%C3%A1_Department.svg?width=480`,
  'country:pry:PY-11': `${WMC}Flag_of_Central_Department,_Paraguay.svg?width=480`,
  'country:pry:PY-12': `${WMC}Flag_of_%C3%91eembuc%C3%BA_Department.svg?width=480`,
  'country:pry:PY-13': `${WMC}Flag_of_Amambay.png?width=480`,
  'country:pry:PY-14': `${WMC}Flag_of_Canindey%C3%BA,_Paraguay.png?width=480`,
  'country:pry:PY-15': `${WMC}Flag_of_Presidente_Hayes_Department.svg?width=480`,
  'country:pry:PY-16': `${WMC}Flag_of_Alto_Paraguay_Department.svg?width=480`,
  'country:pry:PY-19': `${WMC}Flag_of_Boqueron,_Paraguay.png?width=480`,
};

/** Resolve a bandeira oficial de uma divisão administrativa (com fallback seguro para a bandeira nacional). */
export function getDivisionFlagUrl(divisionId: string, countryEntityId: string): string | null {
  return (
    URUGUAY_DIVISION_FLAGS[divisionId] ??
    PARAGUAY_DIVISION_FLAGS[divisionId] ??
    COUNTRY_FLAG_URLS[countryEntityId] ??
    null
  );
}
