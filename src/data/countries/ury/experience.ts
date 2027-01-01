import type {
  CountryExperienceData,
  CulturalHighlight,
  EditorialMedia,
  IndigenousPeopleGroup,
  TimelineEvent,
} from '@/types/country-experience';

/**
 * Catálogo de mídia editorial verificada para o Uruguai.
 * Todas as referências usam acervos públicos (Wikimedia Commons / UNESCO) com crédito e licença.
 * Fallback tipográfico é exibido automaticamente caso a imagem não carregue offline.
 */
const URUGUAY_MEDIA: Record<string, EditorialMedia> = {
  'uy-flag': {
    id: 'uy-flag',
    source: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Uruguay.svg',
    kind: 'flag',
    title: 'Pavilhão Nacional da República Oriental do Uruguai',
    caption: 'Nove faixas alternadas brancas e azuis representando os departamentos originais de 1828, com o Sol de Maio no cantão.',
    credit: 'Símbolo nacional oficial',
    license: 'Domínio público',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Flag_of_Uruguay.svg',
    yearLabel: '1830',
  },
  'uy-colonia': {
    id: 'uy-colonia',
    source: 'https://commons.wikimedia.org/wiki/Special:FilePath/Calle_de_los_Suspiros_2015.JPG',
    kind: 'photo',
    title: 'Calle de los Suspiros — Colônia do Sacramento',
    caption: 'Traçado urbano luso-espanhol preservado às margens do Rio da Prata. Patrimônio Mundial da UNESCO desde 1995.',
    credit: 'Acervo Wikimedia Commons',
    license: 'CC BY-SA',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Calle_de_los_Suspiros_2015.JPG',
    yearLabel: '1680 / 1995',
  },
  'uy-fray-bentos': {
    id: 'uy-fray-bentos',
    source:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Frigorifico_Anglo_-_Fray_Bentos_-_Rio_Negro_-_Uruguay.JPG',
    kind: 'photo',
    title: 'Paisagem Industrial de Fray Bentos',
    caption: 'Complexo do antigo Frigorífico Anglo, conhecido historicamente como "a cozinha do mundo". Inscrito pela UNESCO em 2015.',
    credit: 'Acervo Wikimedia Commons',
    license: 'CC BY-SA',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Frigorifico_Anglo_-_Fray_Bentos_-_Rio_Negro_-_Uruguay.JPG',
    yearLabel: 'Século XIX–XX',
  },
  'uy-atlantida': {
    id: 'uy-atlantida',
    source:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Iglesia_Atl%C3%A1ntida_Dieste_6.jpg',
    kind: 'photo',
    title: 'Igreja de Cristo Obrero — Atlántida',
    caption: 'Obra de engenharia em cerâmica armada projetada por Eladio Dieste. Patrimônio Mundial da UNESCO desde 2021.',
    credit: 'Acervo Wikimedia Commons',
    license: 'CC BY-SA',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Iglesia_Atl%C3%A1ntida_Dieste_6.jpg',
    yearLabel: '1958–1960',
  },
  'uy-candombe': {
    id: 'uy-candombe',
    source: 'https://commons.wikimedia.org/wiki/Special:FilePath/Candombe_Uruguay.jpg',
    kind: 'photo',
    title: 'Candombe nas ruas de Montevidéu',
    caption: 'Tradição afro-uruguaia dos tambores chico, repique e piano nos bairros Sur e Palermo. Patrimônio Imaterial da UNESCO (2009).',
    credit: 'Acervo Wikimedia Commons',
    license: 'CC BY-SA',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Candombe_Uruguay.jpg',
    yearLabel: '2009',
  },
  'uy-jura-1830': {
    id: 'uy-jura-1830',
    source:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Boceto_para_la_Jura_de_la_Constituci%C3%B3n_de_1830.jpg',
    kind: 'painting',
    title: 'Jura de la Constitución (1830)',
    caption: 'Estudo a óleo de Juan Manuel Blanes retratando o juramento da primeira Constituição do Estado Oriental do Uruguay.',
    credit: 'Juan Manuel Blanes · Museo Histórico Nacional',
    license: 'Domínio público',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Boceto_para_la_Jura_de_la_Constituci%C3%B3n_de_1830.jpg',
    yearLabel: '1830 / 1872',
  },
  'uy-rambla': {
    id: 'uy-rambla',
    source:
      'https://commons.wikimedia.org/wiki/Special:FilePath/2016_Rambla_de_Pocitos_Montevideo.jpg',
    kind: 'photo',
    title: 'Rambla de Pocitos — Montevidéu',
    caption: 'Orla contínua de mais de 20 km sobre o Rio da Prata, espaço central da convivência urbana e cultural da capital.',
    credit: 'Acervo Wikimedia Commons',
    license: 'CC BY-SA',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:2016_Rambla_de_Pocitos_Montevideo.jpg',
  },
};

const URUGUAY_TIMELINE: TimelineEvent[] = [
  {
    id: 'ury-ev-originarios',
    periodId: 'ury-povos-originarios',
    dateLabel: 'Antes do século XVI',
    title: 'Sociedades das planícies platenses',
    summary: 'Povos charrúas, chanás, minuanos, guenoas e guarani ocupavam as pradarias, rios e lagoas costeiras.',
    explanation:
      'Adaptados à mobilidade sazonal e ao manejo dos recursos fluviais e campestres, os povos originários estabeleceram redes de troca e territorialidade que antecederam em milênios a fronteira colonial. Grupos guarani missioneiros também tiveram presença marcante no litoral oeste e no norte.',
    consequences:
      'Influenciaram a toponímia nacional (rios, departamentos e localidades) e permanecem parte viva da memória social e de comunidades descendentes contemporâneas.',
    mediaIds: [],
    relatedDivisionCodes: ['UY-SA', 'UY-SO', 'UY-RO'],
    sourceIds: ['mhn-uy-historia'],
  },
  {
    id: 'ury-ev-colonia-1680',
    periodId: 'ury-colonia-montevideo',
    dateLabel: '1680 – 1726',
    title: 'Colônia do Sacramento e Montevidéu',
    summary: 'Disputa estratégica entre Portugal e Espanha pelo controle da margem oriental do Rio da Prata.',
    explanation:
      'Em 1680, expedições luso-brasileiras fundaram a Colônia do Sacramento diretamente oposta a Buenos Aires. Em resposta militar e comercial, a coroa espanhola consolidou a praça forte de Montevidéu entre 1724 e 1726, criando dois polos urbanos complementares.',
    consequences:
      'A convivência forçada entre arquiteturas e jurisdições ibéricas moldou o caráter fronteiriço do Uruguai e legou o centro histórico de Colônia do Sacramento.',
    mediaIds: ['uy-colonia'],
    relatedDivisionCodes: ['UY-CO', 'UY-MO'],
    sourceIds: ['mhn-uy-historia', 'unesco-uy-patrimonio'],
  },
  {
    id: 'ury-ev-artigas-1811',
    periodId: 'ury-ciclo-artiguista',
    dateLabel: '1811 – 1820',
    title: 'Revolução Oriental e ciclo artiguista',
    summary: 'José Gervasio Artigas liderou a defesa da autonomia regional e do federalismo platense.',
    explanation:
      'No contexto das revoluções hispano-americanas, Artigas articulou uma coalizão rural e urbana na Banda Oriental, formulando instruções de cunho federalista e reformas agrárias provisórias. A pressão combinada de Buenos Aires e da ocupação luso-brasileira encerrou o ciclo em 1820.',
    consequences:
      'O ideário artiguista consolidou a consciência política própria da população oriental e tornou-se referência fundadora do republicanismo uruguaio.',
    mediaIds: [],
    relatedDivisionCodes: ['UY-MO', 'UY-PA'],
    sourceIds: ['mhn-uy-historia'],
  },
  {
    id: 'ury-ev-independencia-1825',
    periodId: 'ury-independencia-constituicao',
    dateLabel: '1825 – 1828',
    title: 'Declaratoria de Florida e Convención Preliminar de Paz',
    summary: 'Independência proclamada em 1825 e criação internacional do Estado Oriental em 1828.',
    explanation:
      'Após o desembarque dos Treinta y Tres Orientales em Soriano (abril de 1825), o Congresso reunido em Florida votou em 25 de agosto de 1825 a independência da Província Oriental. O impasse na guerra entre as Provincias Unidas e o Império do Brasil levou à assinatura da Convención Preliminar de Paz (27 de agosto de 1828), sob mediação britânica.',
    consequences:
      'Nasceu juridicamente um Estado independente entre Argentina e Brasil, pondo fim à disputa militar pela margem oriental do Prata.',
    mediaIds: [],
    relatedDivisionCodes: ['UY-FD', 'UY-SO'],
    sourceIds: ['anep-uy-independencia', 'mhn-uy-historia'],
  },
  {
    id: 'ury-ev-constituicao-1830',
    periodId: 'ury-independencia-constituicao',
    dateLabel: '18 de julho de 1830',
    title: 'Jura da primeira Constituição',
    summary: 'Organização jurídica e departamental do Estado Oriental do Uruguay.',
    explanation:
      'A Assembleia Geral Constituyente y Legislativa redigiu a primeira Carta Magna nacional, solenemente jurada em praça pública em 18 de julho de 1830. O texto instituiu o sistema republicano unitário e a estrutura dos poderes do Estado.',
    consequences:
      'Estabeleceu o marco institucional que regeu a transição das guerras civis do século XIX para a estabilidade democrática contemporânea.',
    mediaIds: ['uy-jura-1830'],
    relatedDivisionCodes: ['UY-MO'],
    sourceIds: ['parlamento-uy-constitucion-1830', 'mhn-uy-historia'],
  },
  {
    id: 'ury-ev-modernizacao-xx',
    periodId: 'ury-modernizacao-seculo-xx',
    dateLabel: 'Século XX – XXI',
    title: 'Industrialização, batllismo e patrimônio mundial',
    summary: 'Consolidação do Estado social, engenharia moderna e reconhecimento internacional pela UNESCO.',
    explanation:
      'Entre o fim do século XIX e o início do XX, complexos frigoríficos como o Anglo em Fray Bentos conectaram o Uruguai ao comércio global. No plano institucional, as reformas de José Batlle y Ordóñez consolidaram educação pública laica, direitos trabalhistas pioneiros e modernização urbana.',
    consequences:
      'O país alcançou elevados indicadores históricos de alfabetização e urbanização, e hoje preserva três sítios do Patrimônio Mundial e duas expressões imateriais reconhecidas pela UNESCO.',
    mediaIds: ['uy-fray-bentos', 'uy-atlantida'],
    relatedDivisionCodes: ['UY-RN', 'UY-CA'],
    sourceIds: ['unesco-uy-patrimonio', 'ine-uy-censo-2023'],
  },
];

const URUGUAY_INDIGENOUS: IndigenousPeopleGroup[] = [
  {
    id: 'uy-charrua',
    name: 'Charrúa',
    historicalRegion: 'Pradarias centrais, litoral do Rio Uruguai e margem do Prata',
    contemporaryPresence: 'Comunidades e organizações de descendência charrúa atuantes no Uruguai e na região platense',
    languageFamily: 'Família charrúa (extinta como língua de uso corrente, com vocábulos preservados)',
    summary:
      'Sociedade de elevada mobilidade territorial que resistiu por séculos ao avanço colonial espanhol e luso-brasileiro. Tornou-se referência simbólica na memória histórica e identitária do Uruguai.',
    sourceIds: ['mhn-uy-historia'],
  },
  {
    id: 'uy-chana',
    name: 'Chaná',
    historicalRegion: 'Baixo Rio Uruguai e delta do Paraná (área de Soriano e Río Negro)',
    contemporaryPresence: 'Memória linguística e cultural preservada por comunidades e projetos de revitalização regional',
    languageFamily: 'Língua chaná (família charrúa-chaná)',
    summary:
      'Povos ribeirinhos com tradição em cerâmica, navegação em canoas e assentamentos semi-sedentários próximos à confluência dos rios Negro e Uruguai.',
    sourceIds: ['mhn-uy-historia'],
  },
  {
    id: 'uy-minuano-guenoa',
    name: 'Minuano e Guenoa',
    historicalRegion: 'Norte e nordeste do território (fronteira com o atual Rio Grande do Sul)',
    languageFamily: 'Família charrúa',
    summary:
      'Grupos ligados ao espaço campestre binacional que mantiveram alianças, comércio e disputas tanto com as missões jesuíticas quanto com estancieiros coloniais.',
    sourceIds: ['mhn-uy-historia'],
  },
  {
    id: 'uy-guarani',
    name: 'Guarani missioneiros',
    historicalRegion: 'Litoral oeste, norte e bacia do Rio Uruguai',
    contemporaryPresence: 'Presença contínua na região platense e influência linguística em topônimos uruguaios',
    languageFamily: 'Tupi-Guarani',
    summary:
      'Comunidades agrícolas e missionais com forte contribuição na formação demográfica rural, na erva-mate e em nomes geográficos como Tacuarembó, Paysandú e Uruguai.',
    sourceIds: ['mhn-uy-historia'],
  },
];

const URUGUAY_CULTURE: CulturalHighlight[] = [
  {
    id: 'uy-cult-candombe',
    category: 'tradition',
    title: 'Candombe e as Llamadas',
    description:
      'Expressão comunitária afro-uruguaia conduzida pelos tambores chico, repique e piano, enraizada nos bairros Sur, Palermo e Cordón de Montevidéu. Reconhecida como Patrimônio Cultural Imaterial da UNESCO em 2009.',
    mediaId: 'uy-candombe',
    sourceIds: ['unesco-uy-patrimonio'],
  },
  {
    id: 'uy-cult-tango',
    category: 'heritage',
    title: 'Tango rio-platense',
    description:
      'Nascido nas classes populares de Montevidéu e Buenos Aires, fusionando raízes africanas, criollas e imigrantes europeias. Patrimônio Imaterial compartilhado entre Uruguai e Argentina (UNESCO, 2009).',
    sourceIds: ['unesco-uy-patrimonio'],
  },
  {
    id: 'uy-cult-dieste',
    category: 'architecture',
    title: 'Engenharia em cerâmica armada',
    description:
      'O trabalho pioneiro do engenheiro Eladio Dieste — exemplificado pela Igreja de Cristo Obrero em Atlántida (1958–1960) — redefiniu a arquitetura moderna com abóbadas autoportantes de tijolo aparente.',
    mediaId: 'uy-atlantida',
    sourceIds: ['unesco-uy-patrimonio'],
  },
  {
    id: 'uy-cult-rambla',
    category: 'region',
    title: 'A cultura da Rambla e do mate',
    description:
      'A orla de Montevidéu traduz o ritmo cotidiano uruguaio: encontro social ao ar livre com o mate e a garrafa térmica sob o braço, conectando bairros costeiros ao Rio da Prata.',
    mediaId: 'uy-rambla',
    sourceIds: ['ine-uy-censo-2023'],
  },
  {
    id: 'uy-cult-fronteira',
    category: 'language',
    title: 'Espanhol rio-platense e fronteira binacional',
    description:
      'O espanhol oficial apresenta o voseo e entonação típica do Prata. Nos departamentos ao norte (como Rivera e Cerro Largo), o contato histórico com o Brasil mantém viva a prática do português uruguaio.',
    sourceIds: ['ine-uy-censo-2023'],
  },
];

export const URUGUAY_EXPERIENCE: CountryExperienceData = {
  entityId: 'country:ury',
  flagMediaId: 'uy-flag',
  heroEyebrow: 'América do Sul · País soberano · URY',
  heroSummary:
    'Entre o estuário do Rio da Prata e as coxilhas do Atlântico Sul, o Uruguai combina escala territorial compacta com uma das trajetórias institucionais, urbanas e culturais mais singulares da América Latina.',
  geographyHighlights: [
    'Segunda menor república independente da América do Sul em área terrestre (175.016 km²).',
    'Mais da metade da população vive em Montevidéu e Canelones, formando uma faixa metropolitana contínua sobre o Rio da Prata.',
    'Fronteira seca integrada ao Brasil (Rio Grande do Sul) e divisa fluvial com a Argentina pelo Rio Uruguai.',
    'Relevo suavemente ondulado de pradarias e serras baixas, com o Cerro Catedral (514 m) como ponto culminante.',
  ],
  timelineEvents: URUGUAY_TIMELINE,
  indigenousGroups: URUGUAY_INDIGENOUS,
  indigenousContemporaryNote:
    'Embora a narrativa oficial do século XIX tenha enfatizado a homogeneidade europeia, pesquisas históricas, genéticas e comunitárias contemporâneas reconhecem tanto a persistência cultural quanto a mobilização de descendentes charrúas, chanás e guarani no Uruguai atual. A presença indígena não se encerrou no período colonial.',
  culturalHighlights: URUGUAY_CULTURE,
  media: URUGUAY_MEDIA,
};
