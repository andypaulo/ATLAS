import type { ContentSource } from '@/data/countries/ury/sources';
import type { CountryProfile } from '@/types/continental';
import type { CountryExperienceData } from '@/types/country-experience';

export const BRAZIL_SOURCES: ContentSource[] = [
  {
    id: 'ibge-censo-2022',
    institution: 'IBGE — Instituto Brasileiro de Geografia e Estatística',
    title: 'Censo Demográfico 2022 — População e Malha Territorial Oficial',
    url: 'https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html',
    referenceYear: 2022,
    accessDate: '2026-12-31',
    category: 'statistics',
  },
  {
    id: 'ibge-educa-brasil',
    institution: 'IBGE Educa',
    title: 'Conheça o Brasil — Território, População e Povos Indígenas',
    url: 'https://educa.ibge.gov.br/',
    accessDate: '2026-12-31',
    category: 'geography',
  },
  {
    id: 'unesco-br-patrimonio',
    institution: 'UNESCO — World Heritage Centre',
    title: 'Sítios do Patrimônio Mundial no Brasil',
    url: 'https://whc.unesco.org/en/statesparties/br',
    accessDate: '2026-12-31',
    category: 'heritage',
  },
  {
    id: 'arquivo-nacional-br',
    institution: 'Arquivo Nacional — Governo Federal',
    title: 'Memória documental do Brasil Colonial, Império e República',
    url: 'https://www.gov.br/arquivonacional/pt-br',
    accessDate: '2026-12-31',
    category: 'history',
  },
];

export const BRAZIL_SOURCES_BY_ID: Record<string, ContentSource> = Object.fromEntries(
  BRAZIL_SOURCES.map((s) => [s.id, s]),
);

export const BRAZIL_PROFILE: CountryProfile = {
  entityId: 'country:bra',
  officialName: 'República Federativa do Brasil',
  displayName: 'Brasil',
  politicalStatus: 'sovereign-country',
  capital: 'Brasília',
  languages: ['Português'],
  currency: { code: 'BRL', name: 'Real' },
  areaKm2: 8510417,
  population: {
    value: 203080756,
    referenceYear: 2022,
    kind: 'census',
    sourceId: 'ibge-censo-2022',
  },
  adminNomenclature: {
    singular: 'unidade federativa',
    plural: 'unidades federativas',
    count: 27,
  },
  introduction:
    'Maior país da América do Sul em território e população, o Brasil articula seis grandes biomas continentais, cinco macrorregiões e 27 unidades federativas com trajetórias históricas, econômicas e culturais distintas.',
  indigenousHistory:
    'Milênios antes da chegada dos portugueses em 1500, o território abrigava milhões de pessoas organizadas em centenas de povos e línguas — como troncos Tupi, Macro-Jê, Aruak e Karib — com complexas redes de agricultura, manejo florestal e troca.',
  colonialHistory:
    'Entre 1500 e 1822, a colonização portuguesa estruturou ciclos econômicos voltados ao mercado atlântico (pau-brasil, açúcar, mineração e café), apoiados na exploração de terras e no tráfico transatlântico de pessoas africanas escravizadas.',
  independenceOrStatus:
    'A independência foi proclamada em 7 de setembro de 1822, inaugurando o período imperial. Em 15 de novembro de 1889 foi proclamada a República, consolidando o modelo federativo atual.',
  modernFormation:
    'No século XX, industrialização acelerada, urbanização, construção de Brasília (1960) e a Constituição Federal de 1988 redefiniram o país como uma democracia federativa plural.',
  culturalContext:
    'A cultura brasileira resulta do encontro e da tensão entre matrizes indígenas, africanas e europeias, enriquecida por fluxos migratórios modernos — expressa na música, literatura, arquitetura moderna, culinária regional e festas populares.',
  periods: [],
  sourceIds: ['ibge-censo-2022', 'ibge-educa-brasil', 'unesco-br-patrimonio', 'arquivo-nacional-br'],
};

export const BRAZIL_EXPERIENCE: CountryExperienceData = {
  entityId: 'country:bra',
  flagMediaId: 'br-flag',
  heroEyebrow: 'América do Sul · País soberano · BRA',
  heroSummary:
    'De dimensões continentais, o Brasil reúne a maior biodiversidade tropical do planeta, uma república federativa de 27 unidades e uma das formações culturais mais diversas do mundo.',
  geographyHighlights: [
    'Extensão de 8.510.417 km² distribuída em 26 estados e o Distrito Federal (IBGE).',
    'Faz fronteira com quase todos os territórios sul-americanos, exceto Chile e Equador.',
    'Abriga seis biomas: Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal.',
    'População residente de 203.080.756 habitantes registrada pelo Censo Demográfico 2022.',
  ],
  timelineEvents: [
    {
      id: 'br-ev-originarios',
      periodId: 'br-originarios',
      dateLabel: 'Antes de 1500',
      title: 'Povos originários e sociedades da floresta e do cerrado',
      summary: 'Centenas de etnias e línguas ocupavam todo o atual território brasileiro.',
      explanation:
        'Sociedades como os Tupi, Guarani, Yanomami, Kaiapó, Ticuna e povos do Alto Xingu desenvolveram sistemas próprios de agricultura, manejo de terras pretas e organização social antes do contato europeu.',
      consequences:
        'A herança indígena está presente na língua portuguesa do Brasil, na culinária, na medicina tradicional e no conhecimento ambiental contemporâneo.',
      mediaIds: [],
      sourceIds: ['ibge-educa-brasil'],
    },
    {
      id: 'br-ev-colonia',
      periodId: 'br-colonia',
      dateLabel: '1500 – 1822',
      title: 'Brasil Colonial e diáspora africana',
      summary: 'Três séculos de colonização portuguesa e ciclos econômicos atlânticos.',
      explanation:
        'A ocupação portuguesa avançou do litoral para o interior com os ciclos do açúcar, da mineração e das drogas do sertão, marcando profundamente o território pela escravização de povos indígenas e africanos.',
      consequences:
        'Formou a base urbana colonial (como Salvador, Olinda e Ouro Preto) e consolidou a matriz afro-brasileira na cultura nacional.',
      mediaIds: [],
      sourceIds: ['arquivo-nacional-br'],
    },
    {
      id: 'br-ev-independencia',
      periodId: 'br-independencia',
      dateLabel: '1822 – 1889',
      title: 'Independência, Império e Proclamação da República',
      summary: 'Do Estado monárquico unitário à República Federativa.',
      explanation:
        'Após a independência em 1822 e a abolição formal da escravidão em 1888, a Proclamação da República em 1889 transformou as antigas províncias nos estados federados.',
      consequences:
        'Estabeleceu a autonomia estadual e abriu caminho para o desenho territorial moderno do país.',
      mediaIds: [],
      sourceIds: ['arquivo-nacional-br'],
    },
    {
      id: 'br-ev-brasilia',
      periodId: 'br-moderno',
      dateLabel: '1960 – 1988',
      title: 'Brasília e Constituição cidadã',
      summary: 'Interiorização da capital federal e redemocratização.',
      explanation:
        'Inaugurada em 1960 no Planalto Central, Brasília deslocou o eixo político para o interior. Em 1988, a nova Constituição ampliou direitos sociais e reconheceu expressamente direitos originários dos povos indígenas e comunidades quilombolas.',
      consequences:
        'Consolidou o marco democrático contemporâneo e a arquitetura modernista reconhecida pela UNESCO.',
      mediaIds: [],
      sourceIds: ['unesco-br-patrimonio', 'ibge-censo-2022'],
    },
  ],
  indigenousGroups: [
    {
      id: 'br-ind-censo',
      name: 'Diversidade dos povos indígenas no Brasil',
      historicalRegion: 'Todas as cinco macrorregiões brasileiras',
      contemporaryPresence:
        'Mais de 1,69 milhão de pessoas autodeclaradas indígenas no Censo IBGE 2022, em mais de 300 etnias.',
      languageFamily: 'Troncos Tupi, Macro-Jê e famílias Aruak, Karib, Pano, Yanomami, entre outras',
      summary:
        'Os povos originários mantêm línguas, territórios e formas próprias de governança e cuidado ambiental em todos os biomas brasileiros.',
      sourceIds: ['ibge-censo-2022', 'ibge-educa-brasil'],
    },
  ],
  indigenousContemporaryNote:
    'Segundo o Censo Demográfico 2022 do IBGE, a população indígena está presente em todas as 27 unidades federativas, tanto em terras indígenas quanto em áreas urbanas, com papel central na proteção de florestas e na vida política e cultural do país.',
  culturalHighlights: [
    {
      id: 'br-cult-patrimonio',
      category: 'heritage',
      title: 'Patrimônio Mundial da UNESCO',
      description:
        'De Ouro Preto e Salvador a Brasília e o Pantanal, o Brasil preserva mais de duas dezenas de bens culturais e naturais inscritos pela UNESCO.',
      sourceIds: ['unesco-br-patrimonio'],
    },
    {
      id: 'br-cult-lingua',
      category: 'language',
      title: 'Português brasileiro e multilinguismo',
      description:
        'Embora o português seja a língua oficial de todo o país, centenas de línguas indígenas, além da Libras e de línguas de imigração, compõem o panorama linguístico nacional.',
      sourceIds: ['ibge-educa-brasil'],
    },
  ],
  media: {
    'br-flag': {
      id: 'br-flag',
      source: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Brazil.svg',
      kind: 'flag',
      title: 'Bandeira Nacional da República Federativa do Brasil',
      caption:
        'Instituída em 1889, com 27 estrelas representando os 26 estados e o Distrito Federal.',
      credit: 'Símbolo nacional oficial',
      license: 'Domínio público',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Flag_of_Brazil.svg',
      yearLabel: '1889',
    },
  },
};
