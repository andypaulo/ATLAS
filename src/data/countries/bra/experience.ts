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
  {
    id: 'planalto-constituicoes-br',
    institution: 'Presidência da República — Portal da Legislação',
    title: 'Constituições do Brasil (1824, 1891, 1934, 1946, 1967 e 1988)',
    url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    accessDate: '2026-12-31',
    category: 'institutional',
  },
  {
    id: 'senado-historia-br',
    institution: 'Senado Federal — Arquivo e Agência Senado',
    title: 'Império, Proclamação da República, Ditadura Militar (1964–1985) e Redemocratização',
    url: 'https://www12.senado.leg.br/noticias/especiais',
    accessDate: '2026-12-31',
    category: 'history',
  },
  {
    id: 'biblioteca-presidencia-br',
    institution: 'Biblioteca da Presidência da República',
    title: 'Galeria dos Presidentes do Brasil (de Deodoro da Fonseca à Nova República)',
    url: 'https://www.gov.br/planalto/pt-br/conheca-a-presidencia/acervo/galeria-de-presidentes',
    accessDate: '2026-12-31',
    category: 'institutional',
  },
  {
    id: 'cnv-gov-br',
    institution: 'Comissão Nacional da Verdade (CNV) — Relatório Final',
    title: 'Registros históricos sobre o período do regime militar (1964–1985)',
    url: 'https://cnv.memoriasreveladas.gov.br/',
    referenceYear: 2014,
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
    'Milênios antes da chegada dos portugueses em 1500, o território abrigava milhões de pessoas organizadas em centenas de povos e línguas — troncos Tupi, Macro-Jê, Aruak e Karib — com complexas redes de agricultura, manejo florestal e troca.',
  colonialHistory:
    'Entre 1500 e 1822, a colonização portuguesa estruturou ciclos voltados ao mercado atlântico (pau-brasil, açúcar, mineração e café), apoiados na exploração de terras e no tráfico transatlântico de pessoas africanas escravizadas. Em 1808, a transferência da corte portuguesa ao Rio de Janeiro transformou o Brasil na sede do Império português e acelerou sua autonomia administrativa.',
  independenceOrStatus:
    'Em 7 de setembro de 1822, Dom Pedro I proclamou a independência, instaurando o Império do Brasil e outorgando a primeira Constituição em 1824. Após o longo reinado de Dom Pedro II (1840–1889) e a abolição formal da escravidão (Lei Áurea, 1888), a monarquia deu lugar à República em 15 de novembro de 1889, com o marechal Deodoro da Fonseca como primeiro presidente e a Constituição federalista de 1891.',
  modernFormation:
    'O século XX alternou modernização econômica e rupturas institucionais: a Era Vargas (1930–1945), o desenvolvimentismo e a inauguração de Brasília por Juscelino Kubitschek (1960), o golpe e a Ditadura Militar (1964–1985, de Castelo Branco a João Figueiredo) e a redemocratização consolidada pela Constituição de 1988.',
  culturalContext:
    'A cultura brasileira resulta do encontro e da tensão entre matrizes indígenas, africanas e europeias, enriquecida por fluxos migratórios modernos — expressa na música, literatura, arquitetura moderna, culinária regional e festas populares.',
  periods: [],
  sourceIds: [
    'ibge-censo-2022',
    'ibge-educa-brasil',
    'unesco-br-patrimonio',
    'arquivo-nacional-br',
    'planalto-constituicoes-br',
    'senado-historia-br',
    'biblioteca-presidencia-br',
    'cnv-gov-br',
  ],
};

export const BRAZIL_EXPERIENCE: CountryExperienceData = {
  entityId: 'country:bra',
  flagMediaId: 'br-flag',
  heroEyebrow: 'América do Sul · País soberano · BRA',
  heroSummary:
    'De dimensões continentais, o Brasil reúne a maior biodiversidade tropical do planeta, uma república federativa de 27 unidades e uma das formações históricas e culturais mais diversas do mundo.',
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
      title: 'Povos originários e sociedades da floresta',
      summary: 'Centenas de etnias e línguas ocupavam todo o atual território brasileiro.',
      explanation:
        'Sociedades como Tupi, Guarani, Yanomami, Kaiapó, Ticuna e povos do Alto Xingu desenvolveram sistemas próprios de agricultura, manejo de terras pretas e organização social muito antes do contato europeu.',
      consequences:
        'A herança indígena está presente no português brasileiro, na culinária, na medicina tradicional e no conhecimento ambiental contemporâneo.',
      mediaIds: [],
      sourceIds: ['ibge-educa-brasil'],
    },
    {
      id: 'br-ev-colonia',
      periodId: 'br-colonia',
      dateLabel: '1500 – 1808',
      title: 'Brasil Colonial e diáspora africana',
      summary: 'Três séculos de colonização portuguesa e ciclos econômicos atlânticos.',
      explanation:
        'A ocupação avançou do litoral para o interior com o açúcar, a pecuária e o ouro em Minas Gerais, sustentada pela escravização de povos indígenas e pelo tráfico transatlântico de africanos. Em 1808, a chegada da família real portuguesa elevou o Rio de Janeiro à capital do Império.',
      consequences:
        'Consolidou cidades históricas, expandiu as fronteiras para além de Tordesilhas e forjou a matriz afro-brasileira da sociedade nacional.',
      mediaIds: [],
      sourceIds: ['arquivo-nacional-br'],
    },
    {
      id: 'br-ev-pedro-i',
      periodId: 'br-imperio',
      dateLabel: '1822 – 1831',
      title: 'Dom Pedro I, Independência e Constituição de 1824',
      summary: 'Separação formal de Portugal e criação do Império do Brasil.',
      explanation:
        'Proclamada a Independência em 7 de setembro de 1822 por Dom Pedro I, o Brasil tornou-se uma monarquia constitucional. Em 1824 foi outorgada a primeira Constituição brasileira, que introduziu o Poder Moderador concentrado nas mãos do imperador e manteve a unidade territorial.',
      consequences:
        'Encerrou o vínculo político direto com Lisboa e estruturou o primeiro Estado soberano brasileiro, embora sob regime escravista e voto censitário.',
      mediaIds: [],
      sourceIds: ['planalto-constituicoes-br', 'senado-historia-br'],
    },
    {
      id: 'br-ev-pedro-ii',
      periodId: 'br-imperio',
      dateLabel: '1840 – 1889',
      title: 'Dom Pedro II, Segundo Reinado e Abolição',
      summary: 'Longo período imperial marcado pela expansão do café, Guerra do Paraguai e Lei Áurea.',
      explanation:
        'Coroado após o Golpe da Maioridade, Dom Pedro II governou por quase cinco décadas. O período viu a expansão ferroviária e cafeeira, a imigração europeia, conflitos no Prata e o crescimento do movimento abolicionista, culminando na Lei Áurea assinada pela princesa Isabel em 13 de maio de 1888.',
      consequences:
        'A perda de apoio de setores agrários, militares e republicanos após a abolição abriu caminho direto para o fim da monarquia.',
      mediaIds: [],
      sourceIds: ['senado-historia-br', 'arquivo-nacional-br'],
    },
    {
      id: 'br-ev-republica-1889',
      periodId: 'br-republica',
      dateLabel: '1889 – 1930',
      title: 'Proclamação da República e 1º presidente',
      summary: 'Saída da monarquia para o regime presidencialista federalista.',
      explanation:
        'Em 15 de novembro de 1889, o marechal Deodoro da Fonseca liderou a Proclamação da República e tornou-se o primeiro presidente do Brasil (seguido por Floriano Peixoto e, a partir de 1894, por presidentes civis como Prudente de Morais e Campos Sales). A Constituição de 1891 transformou as províncias em estados federados e separou Igreja e Estado.',
      consequences:
        'Inaugurou o presidencialismo e a autonomia estadual, inaugurando a República Velha marcada pela alternância política de elites agrárias.',
      mediaIds: [],
      sourceIds: ['biblioteca-presidencia-br', 'planalto-constituicoes-br'],
    },
    {
      id: 'br-ev-vargas-jk',
      periodId: 'br-moderno',
      dateLabel: '1930 – 1961',
      title: 'Era Vargas, industrialização e Brasília',
      summary: 'Transformação urbana, direitos trabalhistas e interiorização da capital.',
      explanation:
        'Getúlio Vargas liderou a Revolução de 1930, consolidou leis trabalhistas (CLT) e indústria de base (como CSN e Petrobras), atravessando também o regime autoritário do Estado Novo (1937–1945). Após a redemocratização de 1946, Juscelino Kubitschek acelerou a industrialização e inaugurou Brasília em 1960.',
      consequences:
        'Deslocou o eixo econômico do campo para a indústria urbana e levou a sede do governo federal para o Planalto Central.',
      mediaIds: [],
      sourceIds: ['biblioteca-presidencia-br', 'senado-historia-br'],
    },
    {
      id: 'br-ev-ditadura-1964',
      periodId: 'br-moderno',
      dateLabel: '1964 – 1985',
      title: 'Ditadura Militar (1964–1985)',
      summary: 'Vinte e um anos de regime autoritário sob cinco presidentes militares.',
      explanation:
        'O golpe de 1964 depôs João Goulart e instalou o regime militar governado sucessivamente por Castelo Branco, Costa e Silva, Emílio Médici, Ernesto Geisel e João Figueiredo. Atos Institucionais (como o AI-5 em 1968) suspenderam garantias civis, impuseram censura e reprimiram opositores, em paralelo a obras de infraestrutura e ao posterior endividamento externo.',
      consequences:
        'A mobilização social pelas Diretas Já (1984) e a abertura gradual encerraram o ciclo militar, levando à eleição indireta de Tancredo Neves e à posse de José Sarney em 1985.',
      mediaIds: [],
      sourceIds: ['cnv-gov-br', 'senado-historia-br', 'biblioteca-presidencia-br'],
    },
    {
      id: 'br-ev-nova-republica',
      periodId: 'br-moderno',
      dateLabel: '1988 – XXI',
      title: 'Constituição de 1988 e Nova República',
      summary: 'Redemocratização, voto direto, estabilização monetária e pluralismo federativo.',
      explanation:
        'A Constituição cidadã de 1988 restabeleceu plenamente as liberdades democráticas, o SUS e direitos sociais, indígenas e quilombolas. Nas décadas seguintes, eleições presidenciais diretas sucessivas (de Fernando Collor e Itamar Franco — com o Plano Real em 1994 — a Fernando Henrique Cardoso, Lula, Dilma Rousseff, Michel Temer, Jair Bolsonaro e novamente Lula) moldaram o Brasil contemporâneo.',
      consequences:
        'Consolidou o mais longo período contínuo de eleições diretas da história brasileira e ampliou o reconhecimento internacional do patrimônio natural e cultural do país.',
      mediaIds: [],
      sourceIds: ['planalto-constituicoes-br', 'biblioteca-presidencia-br', 'ibge-censo-2022'],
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
