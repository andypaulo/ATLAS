import type { AdminDivision } from '@/types/continental';

/**
 * Nota sobre o snapshot cartográfico `src/data/geo/countries/ury-adm1.json`.
 * O dataset geoBoundaries/IDE Uruguay contém 20 feições: os 19 departamentos oficiais
 * mais 1 polígono adicional de limite contestado (Rincón de Artigas), compartilhando `shapeISO: "UY-AR"`.
 */
export const URUGUAY_CONTESTED_FEATURE_NOTE = {
  shapeID: '66152727B16471951361209',
  shapeName: 'LIMITE CONTESTADO',
  shapeISO: 'UY-AR',
  note: 'Área de fronteira em disputa conhecida como Rincón de Artigas; mantida intacta no snapshot GeoJSON para fidelidade à fonte IDE Uruguay/geoBoundaries, mas não contabilizada como um 20º departamento.',
  sourceId: 'geoboundaries-ury-adm1',
} as const;

const BASE_SOURCES = ['ine-uy-censo-2023', 'ine-uy-anuario-superficie', 'geoboundaries-ury-adm1'];

/**
 * 19 departamentos do Uruguai — população (Censo 2023) e superfície terrestre (km²) do INE.
 * Soma verificada: 3.499.451 habitantes e 175.016 km².
 */
export const URUGUAY_DIVISIONS: AdminDivision[] = [
  {
    id: 'country:ury:UY-AR',
    parentEntityId: 'country:ury',
    officialCode: 'UY-AR',
    name: 'Artigas',
    nomenclature: 'departamento',
    capital: 'Artigas',
    areaKm2: 11928,
    population: {
      value: 77488,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No extremo norte, na tríplice fronteira entre Uruguai, Brasil e Argentina, combina pecuária extensiva, cultivo de arroz e forte intercâmbio fronteiriço com Quaraí (RS).',
    curiosities: [
      'A região é reconhecida pela extração e lapidação de ágatas e ametistas de alta qualidade.',
      'No snapshot geográfico da IDE Uruguay há um polígono adjacente identificado como limite contestado (Rincón de Artigas).',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-CA',
    parentEntityId: 'country:ury',
    officialCode: 'UY-CA',
    name: 'Canelones',
    nomenclature: 'departamento',
    capital: 'Canelones',
    areaKm2: 4536,
    population: {
      value: 608960,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'Segundo departamento mais populoso do país, circunda Montevidéu com uma faixa metropolitana densa, polo vitivinícola, agricultura familiar e balneários na Costa de Oro.',
    curiosities: [
      'Abriga em Atlántida a Igreja de Cristo Obrero, obra em cerâmica armada de Eladio Dieste inscrita como Patrimônio Mundial da UNESCO em 2021.',
      'Concentra grande parte das vinícolas responsáveis pela produção de vinho Tannat no Uruguai.',
    ],
    sourceIds: [...BASE_SOURCES, 'unesco-uy-patrimonio'],
  },
  {
    id: 'country:ury:UY-CL',
    parentEntityId: 'country:ury',
    officialCode: 'UY-CL',
    name: 'Cerro Largo',
    nomenclature: 'departamento',
    capital: 'Melo',
    areaKm2: 13648,
    population: {
      value: 91021,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No nordeste do país, entre a Lagoa Mirim e a fronteira com o Rio Grande do Sul, mantém economia voltada à pecuária, arrozeiras e comércio binacional em Río Branco e Aceguá.',
    curiosities: [
      'Sua capital, Melo, tem forte presença histórica do português uruguaio na fala cotidiana de fronteira.',
      'O território faz parte da bacia da Lagoa Mirim, compartilhada com o Brasil.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-CO',
    parentEntityId: 'country:ury',
    officialCode: 'UY-CO',
    name: 'Colonia',
    nomenclature: 'departamento',
    capital: 'Colonia del Sacramento',
    areaKm2: 6106,
    population: {
      value: 135797,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'Às margens do Rio da Prata e diretamente oposto a Buenos Aires, destaca-se pela produção leiteira, herança imigrante suíço-valdense e turismo histórico.',
    curiosities: [
      'O Barrio Histórico de Colonia del Sacramento, fundado por portugueses em 1680, foi o primeiro sítio uruguaio incluído na lista da UNESCO (1995).',
      'A ligação fluvial rápida conecta a capital departamental a Buenos Aires em cerca de uma hora.',
    ],
    sourceIds: [...BASE_SOURCES, 'unesco-uy-patrimonio'],
  },
  {
    id: 'country:ury:UY-DU',
    parentEntityId: 'country:ury',
    officialCode: 'UY-DU',
    name: 'Durazno',
    nomenclature: 'departamento',
    capital: 'Durazno',
    areaKm2: 11643,
    population: {
      value: 62010,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No coração geográfico do Uruguai, entre os rios Negro e Yí, tem baixa densidade demográfica e forte base agropecuária e florestal.',
    curiosities: [
      'A capital departamental já abrigou sedes provisórias do governo nacional no século XIX durante conflitos internos.',
      'Ao norte do departamento fica a represa de Rincón del Bonete, sobre o Rio Negro.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-FS',
    parentEntityId: 'country:ury',
    officialCode: 'UY-FS',
    name: 'Flores',
    nomenclature: 'departamento',
    capital: 'Trinidad',
    areaKm2: 5144,
    population: {
      value: 26271,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'Departamento menos populoso do Uruguai, localizado no centro-sul em região de coxilhas suaves, produção agrícola e pecuária.',
    curiosities: [
      'Criado em 1885, é um dos departamentos mais jovens da organização territorial uruguaia.',
      'Abriga a Reserva de Flora y Fauna Dr. Rodolfo Tálice e as Grutas del Palacio, sítio de geologia singular.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-FD',
    parentEntityId: 'country:ury',
    officialCode: 'UY-FD',
    name: 'Florida',
    nomenclature: 'departamento',
    capital: 'Florida',
    areaKm2: 10417,
    population: {
      value: 70324,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No centro-sul, destaca-se como um dos principais polos da bacia leiteira uruguaia e guarda papel central na história da independência.',
    curiosities: [
      'Em 25 de agosto de 1825, o Congresso reunido em Florida votou a Declaratoria de Independencia da Província Oriental.',
      'A cidade de Florida preserva a Piedra Alta, marco simbólico desse episódio histórico.',
    ],
    sourceIds: [...BASE_SOURCES, 'mhn-uy-historia'],
  },
  {
    id: 'country:ury:UY-LA',
    parentEntityId: 'country:ury',
    officialCode: 'UY-LA',
    name: 'Lavalleja',
    nomenclature: 'departamento',
    capital: 'Minas',
    areaKm2: 10016,
    population: {
      value: 59173,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No sudeste, em paisagem marcada pelas serras de Minas e Carapé, combina turismo serrano, mineração de calcário e pecuária.',
    curiosities: [
      'Recebe o nome em homenagem a Juan Antonio Lavalleja, líder dos Treinta y Tres Orientales.',
      'O Cerro Arequita e o Salto del Penitente estão entre as formações mais conhecidas do relevo uruguaio.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-MA',
    parentEntityId: 'country:ury',
    officialCode: 'UY-MA',
    name: 'Maldonado',
    nomenclature: 'departamento',
    capital: 'Maldonado',
    areaKm2: 4793,
    population: {
      value: 212954,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No litoral atlântico, é o terceiro departamento mais populoso e um dos destinos turísticos mais dinâmicos da América do Sul, além de área de crescimento residencial permanente.',
    curiosities: [
      'Em seu território encontra-se Punta del Este, exatamente onde as águas do Rio da Prata se abrem ao Oceano Atlântico.',
      'O Cerro Catedral, com 514 metros de altitude, é o ponto mais alto do Uruguai.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-MO',
    parentEntityId: 'country:ury',
    officialCode: 'UY-MO',
    name: 'Montevideo',
    nomenclature: 'departamento',
    capital: 'Montevidéu',
    areaKm2: 530,
    population: {
      value: 1302950,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'Menor departamento em área territorial e de longe o mais populoso e denso (2.458 hab/km²), concentra a capital nacional, o principal porto do país e o núcleo político e cultural.',
    curiosities: [
      'Os bairros Sur, Palermo e Cordón são o berço histórico das chamadas de candombe, Patrimônio Imaterial da UNESCO.',
      'Sua Rambla costeira acompanha mais de 20 km contínuos de margem sobre o Rio da Prata.',
    ],
    sourceIds: [...BASE_SOURCES, 'unesco-uy-patrimonio'],
  },
  {
    id: 'country:ury:UY-PA',
    parentEntityId: 'country:ury',
    officialCode: 'UY-PA',
    name: 'Paysandú',
    nomenclature: 'departamento',
    capital: 'Paysandú',
    areaKm2: 13922,
    population: {
      value: 121838,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No litoral do Rio Uruguai, integra indústria, agricultura extensiva, turismo termal e conexão internacional direta com Colón (Argentina) pela ponte General Artigas.',
    curiosities: [
      'A cidade de Paysandú sedia a tradicional Semana de la Cerveza, um dos maiores festivais anuais do interior uruguaio.',
      'É o terceiro maior departamento do país em extensão territorial.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-RN',
    parentEntityId: 'country:ury',
    officialCode: 'UY-RN',
    name: 'Río Negro',
    nomenclature: 'departamento',
    capital: 'Fray Bentos',
    areaKm2: 9282,
    population: {
      value: 57338,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'Entre os rios Uruguai e Negro, combina agronegócio, indústria florestal-celulose e patrimônio industrial às margens do estuário.',
    curiosities: [
      'O Paisaje Industrial Fray Bentos (antigo Frigorífico Anglo) foi inscrito pela UNESCO em 2015 por seu papel histórico na alimentação mundial.',
      'A ponte internacional Libertador General San Martín liga Fray Bentos à província argentina de Entre Ríos.',
    ],
    sourceIds: [...BASE_SOURCES, 'unesco-uy-patrimonio'],
  },
  {
    id: 'country:ury:UY-RV',
    parentEntityId: 'country:ury',
    officialCode: 'UY-RV',
    name: 'Rivera',
    nomenclature: 'departamento',
    capital: 'Rivera',
    areaKm2: 9370,
    population: {
      value: 109299,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'Na fronteira seca com o Rio Grande do Sul, vive intensa integração urbana, comercial e cultural com Santana do Livramento, além de forte atividade florestal e pecuária.',
    curiosities: [
      'Rivera e Santana do Livramento formam a chamada Fronteira da Paz, onde a Praça Internacional é compartilhada livremente entre os dois países.',
      'É um dos departamentos com maior uso cotidiano do portunhol e do português uruguaio.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-RO',
    parentEntityId: 'country:ury',
    officialCode: 'UY-RO',
    name: 'Rocha',
    nomenclature: 'departamento',
    capital: 'Rocha',
    areaKm2: 10551,
    population: {
      value: 80710,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No extremo leste atlântico, reúne lagoas costeiras, banhados de grande biodiversidade, fortes coloniais e vilas litorâneas de perfil mais preservado.',
    curiosities: [
      'Abriga o Cabo Polonio, parque nacional com dunas móveis e grande colônia de lobos-marinhos.',
      'As fortalezas de Santa Teresa e San Miguel lembram a disputa luso-espanhola pela fronteira atlântica.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-SA',
    parentEntityId: 'country:ury',
    officialCode: 'UY-SA',
    name: 'Salto',
    nomenclature: 'departamento',
    capital: 'Salto',
    areaKm2: 14163,
    population: {
      value: 136195,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'Segundo maior departamento em área, no noroeste do país, é polo de citricultura, horticultura, energia hidrelétrica e águas termais às margens do Rio Uruguai.',
    curiosities: [
      'A barragem binacional de Salto Grande é compartilhada entre Uruguai e Argentina sobre o Rio Uruguai.',
      'As termas de Daymán e Arapey tornam o departamento referência nacional em turismo termal.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-SJ',
    parentEntityId: 'country:ury',
    officialCode: 'UY-SJ',
    name: 'San José',
    nomenclature: 'departamento',
    capital: 'San José de Mayo',
    areaKm2: 4992,
    population: {
      value: 119718,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'A oeste de Montevidéu, integra a área metropolitana na altura de Ciudad del Plata e possui uma das bacias leiteiras e agrícolas mais produtivas do Uruguai.',
    curiosities: [
      'As Barrancas de Mauricio e Kiyú expõem falésias sedimentares sobre o Rio da Prata onde já foram encontrados fósseis pleistocênicos.',
      'Possui a quarta maior densidade demográfica do país (24,0 hab/km²).',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-SO',
    parentEntityId: 'country:ury',
    officialCode: 'UY-SO',
    name: 'Soriano',
    nomenclature: 'departamento',
    capital: 'Mercedes',
    areaKm2: 9008,
    population: {
      value: 83684,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No litoral oeste, na confluência do Rio Negro com o Rio Uruguai, concentra solos agrícolas de alta fertilidade e importante patrimônio histórico nacional.',
    curiosities: [
      'A localidade de Villa Soriano, fundada em 1624, é o povoamento europeu mais antigo ainda existente no território uruguaio.',
      'Na Playa de la Agraciada desembarcaram os Treinta y Tres Orientales em abril de 1825.',
    ],
    sourceIds: [...BASE_SOURCES, 'mhn-uy-historia'],
  },
  {
    id: 'country:ury:UY-TA',
    parentEntityId: 'country:ury',
    officialCode: 'UY-TA',
    name: 'Tacuarembó',
    nomenclature: 'departamento',
    capital: 'Tacuarembó',
    areaKm2: 15438,
    population: {
      value: 96016,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'Maior departamento do Uruguai em superfície terrestre, no centro-norte, articula pecuária tradicional, silvicultura e forte identidade cultural gauchesca.',
    curiosities: [
      'Sua área (15.438 km²) é quase 29 vezes maior do que a do departamento de Montevidéu.',
      'Sedia a Fiesta de la Patria Gaucha, celebração das tradições rurais do Prata.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:ury:UY-TT',
    parentEntityId: 'country:ury',
    officialCode: 'UY-TT',
    name: 'Treinta y Tres',
    nomenclature: 'departamento',
    capital: 'Treinta y Tres',
    areaKm2: 9529,
    population: {
      value: 47705,
      referenceYear: 2023,
      kind: 'census',
      sourceId: 'ine-uy-censo-2023',
    },
    regionalSummary:
      'No leste do país, junto à bacia da Lagoa Mirim, é um dos principais polos produtores de arroz do Uruguai e tem uma das menores densidades demográficas nacionais.',
    curiosities: [
      'A Quebrada de los Cuervos, no oeste do departamento, foi a primeira área protegida incorporada ao Sistema Nacional de Áreas Protegidas do Uruguai.',
      'Seu nome lembra os Treinta y Tres Orientales de 1825.',
    ],
    sourceIds: BASE_SOURCES,
  },
];

export const URUGUAY_DIVISIONS_BY_CODE: Record<string, AdminDivision> = Object.fromEntries(
  URUGUAY_DIVISIONS.map((division) => [division.officialCode, division]),
);
