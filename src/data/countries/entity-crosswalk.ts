import type { EntityCrosswalk } from '@/types/continental';

/**
 * Tabela explícita de correspondência entre identificadores do ATLAS:
 * `entityId` (interno) ↔ `iso3` (geoBoundaries / ISO 3166-1) ↔ `m49` (vizinhos atuais).
 * Não substitui os códigos IBGE (`11`–`53`) nem os códigos UN M49 já em uso no mapa.
 */
export const SOUTH_AMERICA_CROSSWALK: EntityCrosswalk[] = [
  {
    entityId: 'country:bra',
    iso3: 'BRA',
    m49: '076',
    adminCodeSystem: 'IBGE',
    displayName: 'Brasil',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:arg',
    iso3: 'ARG',
    m49: '032',
    adminCodeSystem: 'ISO-3166-2',
    displayName: 'Argentina',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:bol',
    iso3: 'BOL',
    m49: '068',
    adminCodeSystem: 'ISO-3166-2',
    displayName: 'Bolívia',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:chl',
    iso3: 'CHL',
    m49: '152',
    adminCodeSystem: 'ISO-3166-2',
    displayName: 'Chile',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:col',
    iso3: 'COL',
    m49: '170',
    adminCodeSystem: 'DIVIPOLA',
    displayName: 'Colômbia',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:ecu',
    iso3: 'ECU',
    m49: '218',
    adminCodeSystem: 'ISO-3166-2',
    displayName: 'Equador',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:guy',
    iso3: 'GUY',
    m49: '328',
    adminCodeSystem: 'ISO-3166-2',
    displayName: 'Guiana',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'territory:guf',
    iso3: 'GUF',
    m49: '254',
    adminCodeSystem: 'INSEE-COG',
    displayName: 'Guiana Francesa',
    politicalStatus: 'overseas-territory',
  },
  {
    entityId: 'country:pry',
    iso3: 'PRY',
    m49: '600',
    adminCodeSystem: 'ISO-3166-2',
    displayName: 'Paraguai',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:per',
    iso3: 'PER',
    m49: '604',
    adminCodeSystem: 'UBIGEO',
    displayName: 'Peru',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:sur',
    iso3: 'SUR',
    m49: '740',
    adminCodeSystem: 'ISO-3166-2',
    displayName: 'Suriname',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:ury',
    iso3: 'URY',
    m49: '858',
    adminCodeSystem: 'ISO-3166-2',
    displayName: 'Uruguai',
    politicalStatus: 'sovereign-country',
  },
  {
    entityId: 'country:ven',
    iso3: 'VEN',
    m49: '862',
    adminCodeSystem: 'ISO-3166-2',
    displayName: 'Venezuela',
    politicalStatus: 'sovereign-country',
  },
];

export const CROSSWALK_BY_M49: Record<string, EntityCrosswalk> = Object.fromEntries(
  SOUTH_AMERICA_CROSSWALK.map((entry) => [entry.m49, entry]),
);

export const CROSSWALK_BY_ISO3: Record<string, EntityCrosswalk> = Object.fromEntries(
  SOUTH_AMERICA_CROSSWALK.map((entry) => [entry.iso3, entry]),
);
