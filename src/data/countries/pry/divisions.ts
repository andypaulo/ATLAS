import type { AdminDivision } from '@/types/continental';

const BASE_SOURCES = ['ine-py-censo-2022', 'ine-py-anuario-superficie', 'geoboundaries-pry-adm1'];

/**
 * 18 unidades ADM1 do Paraguai (Distrito Capital de Assunção + 17 departamentos).
 * População (Censo 2022) e área (km²) verificadas com soma exata: 6.109.903 hab. e 406.752 km².
 */
export const PARAGUAY_DIVISIONS: AdminDivision[] = [
  {
    id: 'country:pry:PY-ASU',
    parentEntityId: 'country:pry',
    officialCode: 'PY-ASU',
    name: 'Asunción',
    nomenclature: 'distrito capital',
    capital: 'Assunção',
    areaKm2: 117,
    population: { value: 462241, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Sede do governo nacional às margens do Rio Paraguai, fundada em 1537 como um dos núcleos urbanos mais antigos da bacia do Prata.',
    curiosities: [
      'É conhecida historicamente como "Madre de Ciudades", pois dali partiram expedições fundadoras de Buenos Aires e Corrientes.',
      'Abriga o Palacio de los López, sede do Executivo paraguaio.',
    ],
    sourceIds: [...BASE_SOURCES, 'snc-py-cultura'],
  },
  {
    id: 'country:pry:PY-1',
    parentEntityId: 'country:pry',
    officialCode: 'PY-1',
    name: 'Concepción',
    nomenclature: 'departamento',
    capital: 'Concepción',
    areaKm2: 18051,
    population: { value: 206181, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'No norte da Região Oriental, junto ao Rio Paraguai e à fronteira com Mato Grosso do Sul, combina pecuária, mineração calcária e história fluvial.',
    curiosities: [
      'A cidade de Concepción preserva um conjunto urbano neoclássico ligado ao comércio fluvial do início do século XX.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-2',
    parentEntityId: 'country:pry',
    officialCode: 'PY-2',
    name: 'San Pedro',
    nomenclature: 'departamento',
    capital: 'San Pedro de Ycuamandyyú',
    areaKm2: 20002,
    population: { value: 355175, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Maior departamento da Região Oriental em extensão, com economia baseada em pecuária, produção de soja, milho e agricultura familiar.',
    curiosities: [
      'Abriga áreas importantes de preservação dos remanescentes da Mata Atlântica do Alto Paraná.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-3',
    parentEntityId: 'country:pry',
    officialCode: 'PY-3',
    name: 'Cordillera',
    nomenclature: 'departamento',
    capital: 'Caacupé',
    areaKm2: 4948,
    population: { value: 268037, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Área serrana próxima a Assunção, conhecida pelo turismo religioso, artesanato em couro e vilas históricas como Tobatí e Atyrá.',
    curiosities: [
      'Caacupé concentra a maior peregrinação religiosa anual do Paraguai em 8 de dezembro.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-4',
    parentEntityId: 'country:pry',
    officialCode: 'PY-4',
    name: 'Guairá',
    nomenclature: 'departamento',
    capital: 'Villarrica',
    areaKm2: 3846,
    population: { value: 179555, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'No centro-sul oriental, destaca-se pela tradição literária e cultural de Villarrica, além da produção açucareira e da Serra do Ybytyruzú.',
    curiosities: [
      'O Cerro Tres Kandú (842 m), na cordilheira do Ybytyruzú, é o ponto culminante do Paraguai.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-5',
    parentEntityId: 'country:pry',
    officialCode: 'PY-5',
    name: 'Caaguazú',
    nomenclature: 'departamento',
    capital: 'Coronel Oviedo',
    areaKm2: 11474,
    population: { value: 431519, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Entroncamento rodoviário estratégico entre Assunção e Ciudad del Este, forte na agroindústria, silvicultura e produção de grãos.',
    curiosities: [
      'Seu nome deriva do guarani "Ka\'aguasu", que significa "grande mata".',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-6',
    parentEntityId: 'country:pry',
    officialCode: 'PY-6',
    name: 'Caazapá',
    nomenclature: 'departamento',
    capital: 'Caazapá',
    areaKm2: 9496,
    population: { value: 139479, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Departamento rural tradicional de origem missioneira franciscana, abrigando importantes áreas naturais protegidas como o Parque Nacional Caazapá.',
    curiosities: [
      'A cidade de Caazapá foi fundada em 1607 pelo frei Luis de Bolaños.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-7',
    parentEntityId: 'country:pry',
    officialCode: 'PY-7',
    name: 'Itapúa',
    nomenclature: 'departamento',
    capital: 'Encarnación',
    areaKm2: 16525,
    population: { value: 449642, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Polo agrícola no sudeste junto ao Rio Paraná, marcado pela imigração europeia e japonesa e pelo maior patrimônio jesuítico do país.',
    curiosities: [
      'Abriga as ruínas de La Santísima Trinidad del Paraná e Jesús de Tavarangüé, Patrimônio Mundial da UNESCO desde 1993.',
    ],
    sourceIds: [...BASE_SOURCES, 'unesco-py-misiones'],
  },
  {
    id: 'country:pry:PY-8',
    parentEntityId: 'country:pry',
    officialCode: 'PY-8',
    name: 'Misiones',
    nomenclature: 'departamento',
    capital: 'San Juan Bautista',
    areaKm2: 9556,
    population: { value: 111142, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'No sul oriental, com tradição pecuarista e herança direta das reduções jesuíticas de San Ignacio Guazú, Santa Rosa e Santiago.',
    curiosities: [
      'San Ignacio Guazú é reconhecida como o berço das missões jesuíticas no Paraguai (1609).',
    ],
    sourceIds: [...BASE_SOURCES, 'snc-py-cultura'],
  },
  {
    id: 'country:pry:PY-9',
    parentEntityId: 'country:pry',
    officialCode: 'PY-9',
    name: 'Paraguarí',
    nomenclature: 'departamento',
    capital: 'Paraguarí',
    areaKm2: 8705,
    population: { value: 200472, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Paisagem de morros e vales próximos a Assunção, preservando o Parque Nacional Ybycuí e importante patrimônio ferroviário histórico.',
    curiosities: [
      'Em Cerro Porteño e Tacuarí ocorreram em 1811 batalhas decisivas para a afirmação da autonomia paraguaia.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-10',
    parentEntityId: 'country:pry',
    officialCode: 'PY-10',
    name: 'Alto Paraná',
    nomenclature: 'departamento',
    capital: 'Ciudad del Este',
    areaKm2: 14895,
    population: { value: 763702, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Segundo departamento mais populoso do Paraguai, na tríplice fronteira com Brasil e Argentina, motor comercial, agrícola e hidrelétrico.',
    curiosities: [
      'Sedia do lado paraguaio a Usina Hidrelétrica de Itaipu, compartilhada com o Brasil sobre o Rio Paraná.',
    ],
    sourceIds: [...BASE_SOURCES, 'itaipu-binacional'],
  },
  {
    id: 'country:pry:PY-11',
    parentEntityId: 'country:pry',
    officialCode: 'PY-11',
    name: 'Central',
    nomenclature: 'departamento',
    capital: 'Areguá',
    areaKm2: 2465,
    population: { value: 1883927, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Menor departamento em área (fora Assunção) e de longe o mais populoso, concentrando quase um terço dos habitantes do país na região metropolitana.',
    curiosities: [
      'Itauguá, no departamento Central, é famosa pela renda artesanal em ñandutí.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-12',
    parentEntityId: 'country:pry',
    officialCode: 'PY-12',
    name: 'Ñeembucú',
    nomenclature: 'departamento',
    capital: 'Pilar',
    areaKm2: 12147,
    population: { value: 76719, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'No extremo sudoeste, entre os rios Paraguai e Paraná, marcado por extensas áreas úmidas, pecuária tradicional e memória histórica da Guerra da Tríplice Aliança.',
    curiosities: [
      'As ruínas de Humaitá simbolizam a resistência fluvial paraguaia no século XIX.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-13',
    parentEntityId: 'country:pry',
    officialCode: 'PY-13',
    name: 'Amambay',
    nomenclature: 'departamento',
    capital: 'Pedro Juan Caballero',
    areaKm2: 12933,
    population: { value: 179412, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Na fronteira seca com Ponta Porã (Mato Grosso do Sul), articula comércio binacional, pecuária e patrimônio natural na Cordilheira de Amambay.',
    curiosities: [
      'O Parque Nacional Cerro Corá preserva o sítio histórico final da Guerra da Tríplice Aliança (1870).',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-14',
    parentEntityId: 'country:pry',
    officialCode: 'PY-14',
    name: 'Canindeyú',
    nomenclature: 'departamento',
    capital: 'Salto del Guairá',
    areaKm2: 14667,
    population: { value: 191114, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'No nordeste oriental, fronteiriço ao Brasil, combina agricultura de alta produtividade e a Reserva Natural del Bosque Mbaracayú.',
    curiosities: [
      'Salto del Guairá fica diretamente na margem paraguaia do reservatório de Itaipu.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-15',
    parentEntityId: 'country:pry',
    officialCode: 'PY-15',
    name: 'Presidente Hayes',
    nomenclature: 'departamento',
    capital: 'Villa Hayes',
    areaKm2: 72907,
    population: { value: 123313, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Portal sul do Chaco paraguaio, ligado a Assunção pelo Rio Paraguai, com grandes planícies pecuárias e áreas úmidas do Baixo Chaco.',
    curiosities: [
      'Homenageia o presidente norte-americano Rutherford B. Hayes, árbitro internacional que reconheceu a soberania paraguaia sobre a região em 1878.',
    ],
    sourceIds: [...BASE_SOURCES, 'mre-py-institucional'],
  },
  {
    id: 'country:pry:PY-16',
    parentEntityId: 'country:pry',
    officialCode: 'PY-16',
    name: 'Alto Paraguay',
    nomenclature: 'departamento',
    capital: 'Fuerte Olimpo',
    areaKm2: 82349,
    population: { value: 17195, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'No extremo norte chaqueño, é o departamento menos populoso do Paraguai e abriga parte expressiva do Pantanal paraguaio.',
    curiosities: [
      'Sua densidade demográfica é de apenas cerca de 0,2 hab/km², a menor do país.',
    ],
    sourceIds: BASE_SOURCES,
  },
  {
    id: 'country:pry:PY-19',
    parentEntityId: 'country:pry',
    officialCode: 'PY-19',
    name: 'Boquerón',
    nomenclature: 'departamento',
    capital: 'Filadelfia',
    areaKm2: 91669,
    population: { value: 71078, referenceYear: 2022, kind: 'census', sourceId: 'ine-py-censo-2022' },
    regionalSummary:
      'Maior departamento do Paraguai em área (22,5% do país), situado no Chaco Central com forte presença indígena e cooperativas agropecuárias.',
    curiosities: [
      'Abriga a maior diversidade linguística indígena do Paraguai contemporâneo.',
    ],
    sourceIds: BASE_SOURCES,
  },
];

export const PARAGUAY_DIVISIONS_BY_CODE: Record<string, AdminDivision> = Object.fromEntries(
  PARAGUAY_DIVISIONS.map((division) => [division.officialCode, division]),
);
