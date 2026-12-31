import type {
  CountryExperienceData,
  CulturalHighlight,
  EditorialMedia,
  IndigenousPeopleGroup,
  TimelineEvent,
} from '@/types/country-experience';

const PARAGUAY_MEDIA: Record<string, EditorialMedia> = {
  'py-flag': {
    id: 'py-flag',
    source: 'https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_Paraguay.svg',
    kind: 'flag',
    title: 'Bandeira Nacional da República do Paraguai',
    caption: 'Uma das poucas bandeiras nacionais do mundo com emblemas diferentes na frente (Escudo Nacional) e no verso (Selo do Tesouro).',
    credit: 'Símbolo nacional oficial',
    license: 'Domínio público',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Flag_of_Paraguay.svg',
    yearLabel: '1842',
  },
  'py-trinidad': {
    id: 'py-trinidad',
    source: 'https://commons.wikimedia.org/wiki/Special:FilePath/TrinidadKirche.jpg',
    kind: 'photo',
    title: 'Missão Jesuítica de La Santísima Trinidad del Paraná',
    caption: 'Conjunto arquitetônico jesuítico-guarani fundado em 1706 em Itapúa. Patrimônio Mundial da UNESCO desde 1993.',
    credit: 'Acervo Wikimedia Commons',
    license: 'CC BY-SA',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:TrinidadKirche.jpg',
    yearLabel: '1706 / 1993',
  },
  'py-palacio-lopez': {
    id: 'py-palacio-lopez',
    source: 'https://commons.wikimedia.org/wiki/Special:FilePath/Palacio_de_los_L%C3%B3pez.jpg',
    kind: 'photo',
    title: 'Palacio de los López — Assunção',
    caption: 'Sede histórica do Poder Executivo paraguaio às margens da Baía de Assunção.',
    credit: 'Acervo Wikimedia Commons',
    license: 'CC BY-SA',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Palacio_de_los_L%C3%B3pez.jpg',
    yearLabel: 'Século XIX',
  },
  'py-itaipu': {
    id: 'py-itaipu',
    source: 'https://commons.wikimedia.org/wiki/Special:FilePath/Itaipu_Dam.jpg',
    kind: 'photo',
    title: 'Usina Hidrelétrica de Itaipu',
    caption: 'Empreendimento binacional paraguaio-brasileiro sobre o Rio Paraná em Alto Paraná.',
    credit: 'Acervo Wikimedia Commons',
    license: 'CC BY-SA',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Itaipu_Dam.jpg',
    yearLabel: '1984',
  },
};

const PARAGUAY_TIMELINE: TimelineEvent[] = [
  {
    id: 'pry-ev-originarios',
    periodId: 'pry-povos-originarios',
    dateLabel: 'Antes do século XVI',
    title: 'Povos Guarani e sociedades do Chaco',
    summary: 'Ocupação milenar das duas regiões divididas pelo Rio Paraguai.',
    explanation:
      'Na Região Oriental predominavam comunidades agrícolas de língua guarani; no Chaco, sociedades adaptadas à savana semiárida e aos rios sazonais mantinham redes próprias de subsistência e troca.',
    consequences:
      'Legaram a base linguística e cultural guarani que diferencia o Paraguai como nação oficialmente bilíngue na América do Sul.',
    mediaIds: [],
    relatedDivisionCodes: ['PY-19', 'PY-16'],
    sourceIds: ['snc-py-cultura'],
  },
  {
    id: 'pry-ev-assuncao-missoes',
    periodId: 'pry-assuncao-missoes',
    dateLabel: '1537 – 1767',
    title: 'Fundação de Assunção e Missões Jesuíticas',
    summary: 'Centro irradiador da colonização platense e apogeu das reduções guarani.',
    explanation:
      'Assunção foi fundada em 1537 como ponto estratégico fluvial. Nos séculos XVII e XVIII, as missões jesuíticas em Itapúa e Misiones integraram arquitetura em pedra, música barroca e agricultura organizada com artesãos guarani.',
    consequences:
      'As ruínas de La Santísima Trinidad del Paraná e Jesús de Tavarangüé foram inscritas pela UNESCO em 1993 como Patrimônio Mundial.',
    mediaIds: ['py-trinidad'],
    relatedDivisionCodes: ['PY-ASU', 'PY-7', 'PY-8'],
    sourceIds: ['unesco-py-misiones', 'snc-py-cultura'],
  },
  {
    id: 'pry-ev-independencia',
    periodId: 'pry-independencia',
    dateLabel: '1811 – 1864',
    title: 'Independência de 1811 e modernização estatal',
    summary: 'Ruptura com a Coroa espanhola e construção de autonomia soberana.',
    explanation:
      'Em maio de 1811, os próceres paraguaios declararam a independência. Os governos de José Gaspar Rodríguez de Francia e dos López priorizaram defesa de fronteiras, estaleiros, ferrovias e ensino público.',
    consequences:
      'Consolidou uma identidade nacional autônoma frente às disputas regionais de Buenos Aires e do Império do Brasil.',
    mediaIds: ['py-palacio-lopez'],
    relatedDivisionCodes: ['PY-ASU'],
    sourceIds: ['mre-py-institucional', 'snc-py-cultura'],
  },
  {
    id: 'pry-ev-guerra-triplice',
    periodId: 'pry-guerras-seculo-xx',
    dateLabel: '1864 – 1870',
    title: 'Guerra da Tríplice Aliança',
    summary: 'Conflito devastador contra Brasil, Argentina e Uruguai.',
    explanation:
      'A guerra redesenhou a geopolítica do Prata e provocou perda dramática de população e destruição econômica no Paraguai, encerrando-se em Cerro Corá (Amambay) em 1870.',
    consequences:
      'Marcou profundamente a demografia, as fronteiras e a memória coletiva paraguaia ao longo de todo o século XX.',
    mediaIds: [],
    relatedDivisionCodes: ['PY-12', 'PY-13'],
    sourceIds: ['mre-py-institucional'],
  },
  {
    id: 'pry-ev-chaco',
    periodId: 'pry-guerras-seculo-xx',
    dateLabel: '1932 – 1935',
    title: 'Guerra do Chaco',
    summary: 'Disputa territorial com a Bolívia pela Região Ocidental.',
    explanation:
      'Conflito travado nas difíceis condições climáticas do Chaco Boreal entre 1932 e 1935, encerrado pelo tratado de paz de 1938.',
    consequences:
      'Garantiu ao Paraguai a soberania sobre grande parte da atual Região Ocidental (Boquerón, Alto Paraguay e Presidente Hayes).',
    mediaIds: [],
    relatedDivisionCodes: ['PY-19', 'PY-15'],
    sourceIds: ['mre-py-institucional'],
  },
  {
    id: 'pry-ev-itaipu-1992',
    periodId: 'pry-itaipu-democracia',
    dateLabel: '1973 – 1992',
    title: 'Itaipu e redemocratização (Constituição de 1992)',
    summary: 'Integração energética binacional e transição para a democracia bilíngue.',
    explanation:
      'Construída em parceria com o Brasil a partir do tratado de 1973, a usina de Itaipu transformou a matriz energética do país. Em 1989 encerrou-se a ditadura de Alfredo Stroessner, abrindo caminho à Constituição democrática de 1992.',
    consequences:
      'O texto de 1992 reconheceu o Paraguai como nação multicultural e bilíngue (espanhol e guarani).',
    mediaIds: ['py-itaipu'],
    relatedDivisionCodes: ['PY-10', 'PY-ASU'],
    sourceIds: ['itaipu-binacional', 'ine-py-censo-2022'],
  },
];

const PARAGUAY_INDIGENOUS: IndigenousPeopleGroup[] = [
  {
    id: 'pry-guarani',
    name: 'Povos Guarani (Mbyá, Avá, Paĩ Tavyterã)',
    historicalRegion: 'Região Oriental (bacias do Paraná e do Paraguai)',
    contemporaryPresence: 'Comunidades ativas em departamentos como Canindeyú, Alto Paraná, Itapúa e Amambay.',
    languageFamily: 'Tupi-Guarani',
    summary:
      'Base demográfica e linguística da sociedade paraguaia, com cosmologia ligada à terra ("yvy marãe\'ỹ") e forte influência no idioma oficial guarani.',
    sourceIds: ['snc-py-cultura', 'ine-py-censo-2022'],
  },
  {
    id: 'pry-chaco',
    name: 'Povos do Chaco (Nivaclé, Ayoreo, Enlhet, Ishir)',
    historicalRegion: 'Região Ocidental (Boquerón, Presidente Hayes e Alto Paraguay)',
    contemporaryPresence: 'Maior diversidade étnica e linguística contemporânea do Paraguai.',
    languageFamily: 'Mataco-Guaicurú, Zamuco, Lengua-Maskoy',
    summary:
      'Sociedades com organização própria adaptada às savanas, banhados e florestas secas do Chaco paraguaio.',
    sourceIds: ['ine-py-censo-2022', 'snc-py-cultura'],
  },
];

const PARAGUAY_CULTURE: CulturalHighlight[] = [
  {
    id: 'pry-cult-guarani',
    category: 'language',
    title: 'Bilinguismo oficial espanhol–guarani',
    description:
      'Consagrado pela Constituição de 1992, o guarani é falado cotidianamente pela maioria da população ao lado do espanhol, frequentemente entrelaçados no jopará.',
    sourceIds: ['mre-py-institucional'],
  },
  {
    id: 'pry-cult-missoes',
    category: 'heritage',
    title: 'Patrimônio Jesuítico-Guarani',
    description:
      'As missões de La Santísima Trinidad del Paraná e Jesús de Tavarangüé preservam frisos esculpidos em pedra e traçado urbano singular do período colonial (UNESCO, 1993).',
    mediaId: 'py-trinidad',
    sourceIds: ['unesco-py-misiones'],
  },
  {
    id: 'pry-cult-harpa',
    category: 'tradition',
    title: 'Harpa paraguaia, guarânia e tereré',
    description:
      'A harpa diatônica e a guarânia expressam a sensibilidade musical nacional, acompanhadas pelo hábito diário do tereré (infusão fria de erva-mate com ervas medicinais).',
    sourceIds: ['snc-py-cultura'],
  },
];

export const PARAGUAY_EXPERIENCE: CountryExperienceData = {
  entityId: 'country:pry',
  flagMediaId: 'py-flag',
  heroEyebrow: 'América do Sul · País soberano · PRY',
  heroSummary:
    'No coração geográfico do Cone Sul, o Paraguai distingue-se pelo bilinguismo oficial espanhol–guarani, pela grande energia hidrelétrica binacional e pela dualidade entre a Região Oriental e o vasto Chaco.',
  geographyHighlights: [
    'Superfície de 406.752 km² dividida em 17 departamentos e o Distrito Capital de Assunção (INE).',
    'O Rio Paraguai separa a Região Oriental (mais povoada) da imensa planície do Chaco.',
    'População de 6.109.903 habitantes apurada no Censo Nacional 2022.',
    'Fronteira com Brasil, Argentina e Bolívia, com forte integração fluvial pela hidrovia Paraná–Paraguai.',
  ],
  timelineEvents: PARAGUAY_TIMELINE,
  indigenousGroups: PARAGUAY_INDIGENOUS,
  indigenousContemporaryNote:
    'O Paraguai mantém reconhecidos constitucionalmente dezenove povos indígenas em cinco famílias linguísticas, concentrados sobretudo no Chaco e em regiões de floresta da Região Oriental.',
  culturalHighlights: PARAGUAY_CULTURE,
  media: PARAGUAY_MEDIA,
};
