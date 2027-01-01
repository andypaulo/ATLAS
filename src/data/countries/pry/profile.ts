import type { CountryProfile } from '@/types/continental';

/**
 * Perfil nacional editorial do Paraguai (`country:pry`).
 * Dados demográficos e territoriais rastreáveis ao Censo 2022 e Anuário do INE Paraguay.
 */
export const PARAGUAY_PROFILE: CountryProfile = {
  entityId: 'country:pry',
  officialName: 'República do Paraguai',
  displayName: 'Paraguai',
  politicalStatus: 'sovereign-country',
  capital: 'Assunção',
  languages: ['Espanhol', 'Guarani'],
  currency: { code: 'PYG', name: 'Guarani' },
  areaKm2: 406752,
  population: {
    value: 6109903,
    referenceYear: 2022,
    kind: 'census',
    sourceId: 'ine-py-censo-2022',
  },
  adminNomenclature: {
    singular: 'departamento',
    plural: 'departamentos',
    count: 17,
  },
  introduction:
    'Sem litoral marítimo, no coração da bacia platense, o Paraguai é dividido pelo Rio Paraguai em duas grandes regiões contrastantes: a Região Oriental (concentrando a maioria da população e da agricultura) e a Região Ocidental ou Chaco (vasta planície de baixa densidade e grande diversidade ecológica e indígena).',
  indigenousHistory:
    'O território abriga há milênios os povos guarani (na Região Oriental) e múltiplas famílias linguísticas do Chaco (como Nivaclé, Ayoreo, Enlhet, Lengua-Maskoy e Ishir). Diferente de grande parte da América do Sul, a língua guarani manteve-se viva e hoje é idioma oficial co-igual ao espanhol em todo o país.',
  colonialHistory:
    'Fundada em 1537, Assunção tornou-se um dos mais antigos núcleos urbanos coloniais do Prata, chamada historicamente de "Madre de Ciudades". Nos séculos XVII e XVIII, as missões jesuíticas-guarani (como Trinidad e Jesús de Tavarangüé) construíram uma experiência urbana, artística e produtiva singular até a expulsão da Companhia de Jesús em 1767.',
  independenceOrStatus:
    'O Paraguai proclamou sua independência em maio de 1811, separando-se tanto da Coroa espanhola quanto das pretensões da junta de Buenos Aires. Sob José Gaspar Rodríguez de Francia, Carlos Antonio López e Francisco Solano López, o país construiu forte autonomia estatal — drasticamente abalada pela Guerra da Tríplice Aliança (1864–1870).',
  modernFormation:
    'No século XX, o país enfrentou a Guerra do Chaco contra a Bolívia (1932–1935) e a longa ditadura de Alfredo Stroessner (1954–1989). A redemocratização culminou na Constituição de 1992, que consagrou o bilinguismo oficial espanhol-guarani e a descentralização departamental.',
  culturalContext:
    'A identidade paraguaia une a música da harpa e da guarânia, o bilinguismo cotidiano no jopará (mescla expressiva de espanhol e guarani), o consumo diário do tereré, o artesanato em ñandutí e a memória monumental das missões jesuíticas.',
  periods: [
    {
      id: 'pry-povos-originarios',
      title: 'Povos Guarani e sociedades do Chaco',
      dateLabel: 'Antes do século XVI',
      summary: 'Ocupação milenar de povos agricultores guarani a leste e grupos caçadores-coletores no Chaco.',
      sourceIds: ['snc-py-cultura'],
    },
    {
      id: 'pry-assuncao-missoes',
      title: 'Assunção e as Missões Jesuíticas',
      dateLabel: '1537 – 1767',
      summary: 'Fundação de Assunção (1537) e florescimento das reduções jesuíticas-guarani em Itapúa e Misiones.',
      sourceIds: ['unesco-py-misiones', 'snc-py-cultura'],
    },
    {
      id: 'pry-independencia',
      title: 'Independência e Estado nacional',
      dateLabel: '1811 – 1864',
      summary: 'Revolução de maio de 1811 e modernização estatal sob Francia e os López.',
      sourceIds: ['mre-py-institucional', 'snc-py-cultura'],
    },
    {
      id: 'pry-guerras-seculo-xx',
      title: 'Guerra da Tríplice Aliança e Guerra do Chaco',
      dateLabel: '1864 – 1935',
      summary: 'Dois conflitos decisivos que redefiniram a demografia e as fronteiras definitivas do Paraguai.',
      sourceIds: ['mre-py-institucional'],
    },
    {
      id: 'pry-itaipu-democracia',
      title: 'Itaipu e Constituição de 1992',
      dateLabel: '1973 – XXI',
      summary: 'Integração energética binacional com o Brasil, fim do regime Stroessner (1989) e democracia bilíngue.',
      sourceIds: ['itaipu-binacional', 'ine-py-censo-2022'],
    },
  ],
  sourceIds: [
    'ine-py-censo-2022',
    'ine-py-anuario-superficie',
    'snc-py-cultura',
    'unesco-py-misiones',
    'mre-py-institucional',
    'bcp-py-moneda',
    'itaipu-binacional',
  ],
};
