import type { CountryProfile } from '@/types/continental';

/**
 * Perfil nacional editorial do Uruguai (`country:ury`).
 * Dados demográficos e territoriais rastreáveis ao Censo 2023 e Anuário do INE.
 */
export const URUGUAY_PROFILE: CountryProfile = {
  entityId: 'country:ury',
  officialName: 'República Oriental do Uruguai',
  displayName: 'Uruguai',
  politicalStatus: 'sovereign-country',
  capital: 'Montevidéu',
  languages: ['Espanhol'],
  currency: { code: 'UYU', name: 'Peso uruguaio' },
  areaKm2: 175016,
  population: {
    value: 3499451,
    referenceYear: 2023,
    kind: 'census',
    sourceId: 'ine-uy-censo-2023',
  },
  adminNomenclature: {
    singular: 'departamento',
    plural: 'departamentos',
    count: 19,
  },
  introduction:
    'Situado na margem oriental do Rio da Prata e do Rio Uruguai, o Uruguai é o segundo menor país independente da América do Sul em extensão territorial, mas reúne uma das maiores taxas de urbanização do continente: mais da metade da população vive na região metropolitana de Montevidéu e em Canelones.',
  indigenousHistory:
    'Antes da chegada dos europeus, o território era habitado por povos móveis e semi-sedentários das planícies platenses, entre eles os charrúas, os chanás, os minuanos, os guenoas e os guarani missioneiros em áreas do litoral oeste e do norte. Esses grupos deixaram marcas na toponímia, no conhecimento do território e na memória cultural uruguaia.',
  colonialHistory:
    'Entre os séculos XVII e XVIII, a chamada Banda Oriental foi zona de disputa estratégica entre Portugal e Espanha. Em 1680, os portugueses fundaram a Colônia do Sacramento frente a Buenos Aires; em resposta, a coroa espanhola consolidou Montevidéu entre 1724 e 1726 como porto fortificado e polo militar no Atlântico Sul.',
  independenceOrStatus:
    'O processo de autonomia atravessou o ciclo artiguista iniciado em 1811, o domínio luso-brasileiro (Província Cisplatina) e a cruzada dos Treinta y Tres Orientales. Em 25 de agosto de 1825, o Congresso de Florida declarou a independência; após a guerra entre as Províncias Unidas e o Império do Brasil, a Convención Preliminar de Paz (27 de agosto de 1828), com mediação britânica, criou um Estado independente. A primeira Constituição foi jurada em 18 de julho de 1830.',
  modernFormation:
    'Após as guerras civis do século XIX entre blancos e colorados, o início do século XX marcou a consolidação institucional e social associada às reformas de José Batlle y Ordóñez (batllismo): Estado laico, legislação trabalhista pioneira, educação pública universal e fortalecimento da classe média urbana.',
  culturalContext:
    'A identidade cultural uruguaia combina herança rio-platense, tradição rural gauchesca, imigração europeia (sobretudo espanhola e italiana) e matriz afro-uruguaia. O país preserva o candombe (tambores chico, repique e piano) e o tango, ambos reconhecidos pela UNESCO como Patrimônio Cultural Imaterial da Humanidade em 2009, além do hábito cotidiano do mate e do tradicional carnaval de rua mais longo do mundo.',
  periods: [
    {
      id: 'ury-povos-originarios',
      title: 'Povos originários das planícies platenses',
      dateLabel: 'Antes do século XVI',
      summary:
        'Ocupação do território por povos charrúas, chanás, minuanos, guenoas e grupos guarani, adaptados às pradarias, rios e lagoas costeiras.',
      sourceIds: ['mhn-uy-historia'],
    },
    {
      id: 'ury-colonia-montevideo',
      title: 'Fronteira luso-espanhola',
      dateLabel: '1680 – 1726',
      summary:
        'Fundação portuguesa de Colônia do Sacramento (1680) e estabelecimento espanhol de Montevidéu (1724–1726) como bastiões estratégicos no Rio da Prata.',
      sourceIds: ['mhn-uy-historia', 'unesco-uy-patrimonio'],
    },
    {
      id: 'ury-ciclo-artiguista',
      title: 'Revolução Oriental e ciclo artiguista',
      dateLabel: '1811 – 1820',
      summary:
        'Liderança de José Gervasio Artigas na defesa do projeto federalista e na organização das primeiras bases políticas e sociais da Província Oriental.',
      sourceIds: ['mhn-uy-historia'],
    },
    {
      id: 'ury-independencia-constituicao',
      title: 'Independência e primeira Constituição',
      dateLabel: '1825 – 1830',
      summary:
        'Declaratoria de Florida (1825), Convención Preliminar de Paz (1828) criando o Estado Oriental do Uruguai e juramento da Constituição de 18 de julho de 1830.',
      sourceIds: ['anep-uy-independencia', 'parlamento-uy-constitucion-1830'],
    },
    {
      id: 'ury-modernizacao-seculo-xx',
      title: 'Modernização institucional e patrimônio mundial',
      dateLabel: 'Século XX – XXI',
      summary:
        'Consolidação do Estado de bem-estar no início do século XX, afirmação democrática contemporânea e reconhecimento de três sítios e duas expressões imateriais pela UNESCO.',
      sourceIds: ['unesco-uy-patrimonio', 'ine-uy-censo-2023'],
    },
  ],
  sourceIds: [
    'ine-uy-censo-2023',
    'ine-uy-anuario-superficie',
    'mhn-uy-historia',
    'anep-uy-independencia',
    'parlamento-uy-constitucion-1830',
    'unesco-uy-patrimonio',
    'bcu-uy-moneda',
  ],
};
