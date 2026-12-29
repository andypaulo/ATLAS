import type { State } from '@/types/geography';

/**
 * Dados verificáveis das 27 Unidades Federativas do Brasil (chave = código oficial IBGE).
 * Fontes: IBGE — Censo Demográfico 2022, Malhas Territoriais e Cidades e Estados.
 * Cada território possui apresentação, curiosidades e notas culturais próprias.
 */
export const BRAZIL_STATES: Record<string, State> = {
  '11': {
    id: '11',
    name: 'Rondônia',
    abbreviation: 'RO',
    regionId: 'norte',
    capital: 'Porto Velho',
    flag: 'assets/flags/states/ro.png',
    area: 237754,
    population: { value: 1581196, referenceYear: 2022 },
    demonym: 'Rondoniense',
    description:
      'Terra de fronteira na Amazônia Ocidental marcada pelo encontro dos rios Madeira e Mamoré e pela migração agrícola de várias regiões do país.',
    curiosities: [
      'A Estrada de Ferro Madeira-Mamoré ficou conhecida como "Ferrovia do Diabo" pelos desafios enfrentados em sua construção no início do século XX.',
      'Guajará-Mirim faz fronteira direta com a Bolívia, separada pelo rio Mamoré.',
    ],
    culturalNotes:
      'Reúne tradições ribeirinhas amazônicas e festas populares como o Arraial Flor do Maracujá em Porto Velho.',
  },
  '12': {
    id: '12',
    name: 'Acre',
    abbreviation: 'AC',
    regionId: 'norte',
    capital: 'Rio Branco',
    flag: 'assets/flags/states/ac.png',
    area: 164173,
    population: { value: 830018, referenceYear: 2022 },
    demonym: 'Acreano',
    description:
      'No extremo oeste do Brasil, o Acre possui uma história singular de incorporação ao território nacional pelo Tratado de Petrópolis (1903).',
    curiosities: [
      'O estado adota fuso horário duas horas atrás do horário de Brasília.',
      'Os misteriosos geoglifos acreanos revelam civilizações indígenas antigas que moldaram a floresta muito antes da colonização.',
    ],
    culturalNotes:
      'Forte ligação histórica com o ciclo da borracha, os seringueiros e o ativismo ambiental de Chico Mendes.',
  },
  '13': {
    id: '13',
    name: 'Amazonas',
    abbreviation: 'AM',
    regionId: 'norte',
    capital: 'Manaus',
    flag: 'assets/flags/states/am.png',
    area: 1559255,
    population: { value: 3941613, referenceYear: 2022 },
    demonym: 'Amazonense',
    description:
      'Maior estado do Brasil em extensão territorial, abriga a maior porção contínua da Floresta Amazônica e a bacia hidrográfica mais volumosa do planeta.',
    curiosities: [
      'Em frente a Manaus ocorre o Encontro das Águas: os rios Negro e Solimões correm lado a lado sem se misturar por quilômetros.',
      'O Pico da Neblina, ponto mais alto do Brasil (2.995 m), fica no extremo norte do estado.',
    ],
    culturalNotes:
      'O Festival Folclórico de Parintins (bois Garantido e Caprichoso) e o Teatro Amazonas são ícones culturais do estado.',
  },
  '14': {
    id: '14',
    name: 'Roraima',
    abbreviation: 'RR',
    regionId: 'norte',
    capital: 'Boa Vista',
    flag: 'assets/flags/states/rr.png',
    area: 223644,
    population: { value: 636707, referenceYear: 2022 },
    demonym: 'Roraimense',
    description:
      'Estado mais setentrional do país, combina floresta amazônica, savanas (lavrados) e os imponentes tepuis na tríplice fronteira com Venezuela e Guiana.',
    curiosities: [
      'Boa Vista é a única capital brasileira totalmente localizada ao norte da Linha do Equador.',
      'O Monte Roraima, formação tabular milenar, inspirou o romance "O Mundo Perdido".',
    ],
    culturalNotes:
      'Possui a maior proporção de população indígena do Brasil e um traçado urbano radial único em Boa Vista.',
  },
  '15': {
    id: '15',
    name: 'Pará',
    abbreviation: 'PA',
    regionId: 'norte',
    capital: 'Belém',
    flag: 'assets/flags/states/pa.png',
    area: 1245870,
    population: { value: 8120131, referenceYear: 2022 },
    demonym: 'Paraense',
    description:
      'Segundo maior estado brasileiro, conecta o estuário amazônico ao oceano Atlântico por meio da maior ilha fluviomarinha do mundo, Marajó.',
    curiosities: [
      'Belém abriga o Ver-o-Peso, a maior feira a céu aberto da América Latina.',
      'A pororoca nos rios paraenses forma ondas contínuas de vários metros quando a maré oceânica encontra a corrente fluvial.',
    ],
    culturalNotes:
      'O Círio de Nazaré reúne milhões de fiéis, e a culinária traz pratos únicos como tacacá, pato no tucupi e açaí com farinha.',
  },
  '16': {
    id: '16',
    name: 'Amapá',
    abbreviation: 'AP',
    regionId: 'norte',
    capital: 'Macapá',
    flag: 'assets/flags/states/ap.png',
    area: 142470,
    population: { value: 733759, referenceYear: 2022 },
    demonym: 'Amapaense',
    description:
      'Cercado pela Amazônia e pelo Atlântico, o Amapá destaca-se por preservar a maior parte de sua cobertura vegetal original.',
    curiosities: [
      'Macapá é cortada exatamente pela Linha do Equador, celebrada no monumento Marco Zero.',
      'O Parque Nacional Montanhas do Tumucumaque é o maior parque de floresta tropical protegida do mundo.',
    ],
    culturalNotes:
      'O Marabaixo, manifestação afro-brasileira de tambor e canto, é patrimônio cultural imaterial do Brasil.',
  },
  '17': {
    id: '17',
    name: 'Tocantins',
    abbreviation: 'TO',
    regionId: 'norte',
    capital: 'Palmas',
    flag: 'assets/flags/states/to.png',
    area: 277423,
    population: { value: 1511460, referenceYear: 2022 },
    demonym: 'Tocantinense',
    description:
      'Estado mais jovem do Brasil, criado pela Constituição de 1988, situado na transição entre o Cerrado e a Amazônia.',
    curiosities: [
      'Palmas foi inaugurada em 1989 como a última capital estadual totalmente planejada do século XX.',
      'Os fervedouros do Jalapão têm nascentes com tanta pressão que impedem o banhista de afundar.',
    ],
    culturalNotes:
      'O artesanato em capim-dourado do Jalapão tornou-se símbolo reconhecido internacionalmente.',
  },
  '21': {
    id: '21',
    name: 'Maranhão',
    abbreviation: 'MA',
    regionId: 'nordeste',
    capital: 'São Luís',
    flag: 'assets/flags/states/ma.png',
    area: 329651,
    population: { value: 6776699, referenceYear: 2022 },
    demonym: 'Maranhense',
    description:
      'Encontro de três grandes biomas (Amazônia, Cerrado e Caatinga), guarda paisagens únicas como as dunas e lagoas sazonais dos Lençóis Maranhenses.',
    curiosities: [
      'São Luís é a única capital brasileira fundada por franceses (1612).',
      'O centro histórico da capital possui mais de três mil imóveis revestidos por azulejos coloniais.',
    ],
    culturalNotes:
      'Berço do Bumba Meu Boi em seus diversos sotaques e do Tambor de Crioula.',
  },
  '22': {
    id: '22',
    name: 'Piauí',
    abbreviation: 'PI',
    regionId: 'nordeste',
    capital: 'Teresina',
    flag: 'assets/flags/states/pi.png',
    area: 251755,
    population: { value: 3271199, referenceYear: 2022 },
    demonym: 'Piauiense',
    description:
      'De litoral curto mas rico em biodiversidade no Delta do Parnaíba, o Piauí abriga um dos maiores acervos de arte rupestre das Américas.',
    curiosities: [
      'O Parque Nacional da Serra da Capivara preserva pinturas pré-históricas com dezenas de milhares de anos.',
      'Teresina é a única capital do Nordeste que não fica no litoral.',
    ],
    culturalNotes:
      'Tradição marcante na arte santeira em madeira, no reisado e na culinária do interior nordestino.',
  },
  '23': {
    id: '23',
    name: 'Ceará',
    abbreviation: 'CE',
    regionId: 'nordeste',
    capital: 'Fortaleza',
    flag: 'assets/flags/states/ce.png',
    area: 148894,
    population: { value: 8794957, referenceYear: 2022 },
    demonym: 'Cearense',
    description:
      'Conhecido por suas falésias coloridas, dunas, ventos constantes e pela criatividade literária e artística de seu povo.',
    curiosities: [
      'Foi a primeira província brasileira a abolir a escravidão, em 1884, quatro anos antes da Lei Áurea.',
      'O Cariri cearense é referência mundial em paleontologia graças à Bacia do Araripe.',
    ],
    culturalNotes:
      'Terra de cordel, renda de bilro, xilogravura e de nomes fundamentais da literatura brasileira como José de Alencar.',
  },
  '24': {
    id: '24',
    name: 'Rio Grande do Norte',
    abbreviation: 'RN',
    regionId: 'nordeste',
    capital: 'Natal',
    flag: 'assets/flags/states/rn.png',
    area: 52809,
    population: { value: 3302729, referenceYear: 2022 },
    demonym: 'Potiguar',
    description:
      'Situado na "esquina do continente", o estado tem mais de 400 km de praias ensolaradas, dunas móveis e grande produção de sal marinho e energia eólica.',
    curiosities: [
      'Natal é chamada de "Cidade do Sol" e foi ponto estratégico aliado durante a Segunda Guerra Mundial.',
      'O maior cajueiro do mundo fica em Pirangi do Norte, cobrindo cerca de 8.500 m².',
    ],
    culturalNotes:
      'O gentílico "potiguar" vem do tupi e significa "comedor de camarão". Forte tradição no forró e na culinária litorânea.',
  },
  '25': {
    id: '25',
    name: 'Paraíba',
    abbreviation: 'PB',
    regionId: 'nordeste',
    capital: 'João Pessoa',
    flag: 'assets/flags/states/pb.png',
    area: 56467,
    population: { value: 3974687, referenceYear: 2022 },
    demonym: 'Paraibano',
    description:
      'Une praias preservadas, brejos de altitude e o sertão rochoso de Campina Grande e do Lajedo de Pai Mateus.',
    curiosities: [
      'A Ponta do Seixas, em João Pessoa, é o ponto mais oriental das Américas continentais.',
      'Campina Grande realiza um dos maiores festejos juninos do mundo.',
    ],
    culturalNotes:
      'Referência nacional em literatura de cordel, cantoria de viola e no movimento cultural armorial.',
  },
  '26': {
    id: '26',
    name: 'Pernambuco',
    abbreviation: 'PE',
    regionId: 'nordeste',
    capital: 'Recife',
    flag: 'assets/flags/states/pe.png',
    area: 98067,
    population: { value: 9058931, referenceYear: 2022 },
    demonym: 'Pernambucano',
    description:
      'Palco central da história colonial brasileira, estende-se do arquipélago de Fernando de Noronha ao sertão do São Francisco.',
    curiosities: [
      'Recife é chamada de "Veneza Brasileira" por seus rios, ilhas e dezenas de pontes.',
      'O arquipélago de Fernando de Noronha é Patrimônio Natural Mundial da UNESCO.',
    ],
    culturalNotes:
      'Berço do frevo, do maracatu, do manguebeat e da xilogravura popular de Bezerros e Caruaru.',
  },
  '27': {
    id: '27',
    name: 'Alagoas',
    abbreviation: 'AL',
    regionId: 'nordeste',
    capital: 'Maceió',
    flag: 'assets/flags/states/al.png',
    area: 27830,
    population: { value: 3127683, referenceYear: 2022 },
    demonym: 'Alagoano',
    description:
      'Entre lagoas costeiras, piscinas naturais de águas turquesa e os cânions do rio São Francisco, Alagoas concentra grande beleza em território compacto.',
    curiosities: [
      'O nome do estado vem das dezenas de lagoas que recortam seu litoral, como Mundaú e Manguaba.',
      'A Serra da Barriga, em União dos Palmares, foi sede do Quilombo dos Palmares.',
    ],
    culturalNotes:
      'Tradição secular do filé (bordado típico), do reisado e do guerreiro alagoano.',
  },
  '28': {
    id: '28',
    name: 'Sergipe',
    abbreviation: 'SE',
    regionId: 'nordeste',
    capital: 'Aracaju',
    flag: 'assets/flags/states/se.png',
    area: 21938,
    population: { value: 2210004, referenceYear: 2022 },
    demonym: 'Sergipano',
    description:
      'Menor estado brasileiro em área territorial, surpreende pela diversidade que vai da orla tranquila de Aracaju aos cânions de Xingó.',
    curiosities: [
      'São Cristóvão é a quarta cidade mais antiga do Brasil e abriga a histórica Praça São Francisco.',
      'O estado tem a maior proporção relativa de território acessível em poucas horas de viagem.',
    ],
    culturalNotes:
      'Festejos juninos intensos, barcos de fogo em Estância e forte culinária à base de caranguejo.',
  },
  '29': {
    id: '29',
    name: 'Bahia',
    abbreviation: 'BA',
    regionId: 'nordeste',
    capital: 'Salvador',
    flag: 'assets/flags/states/ba.png',
    area: 564760,
    population: { value: 14141626, referenceYear: 2022 },
    demonym: 'Baiano',
    description:
      'Coração histórico e afro-brasileiro do país, possui o litoral mais extenso do Brasil e as serras imponentes da Chapada Diamantina.',
    curiosities: [
      'Salvador foi a primeira capital do Brasil, de 1549 até 1763.',
      'A Baía de Todos-os-Santos é a maior baía do litoral brasileiro.',
    ],
    culturalNotes:
      'Berço do samba de roda, da capoeira, do axé e de uma culinária icônica com acarajé, moqueca e dendê.',
  },
  '31': {
    id: '31',
    name: 'Minas Gerais',
    abbreviation: 'MG',
    regionId: 'sudeste',
    capital: 'Belo Horizonte',
    flag: 'assets/flags/states/mg.png',
    area: 586513,
    population: { value: 20539989, referenceYear: 2022 },
    demonym: 'Mineiro',
    description:
      'Estado de montanhas, cidades históricas barrocas e forte vocação industrial, agrícola e científica, fazendo divisa com seis outros estados e o DF.',
    curiosities: [
      'Ouro Preto foi a primeira cidade brasileira declarada Patrimônio Cultural Mundial pela UNESCO.',
      'Minas possui o maior número de municípios do país: 853.',
    ],
    culturalNotes:
      'Famosa pelo barroco de Aleijadinho, pela hospitalidade, pelo pão de queijo, pelo queijo minas artesanal e pelos grandes escritores.',
  },
  '32': {
    id: '32',
    name: 'Espírito Santo',
    abbreviation: 'ES',
    regionId: 'sudeste',
    capital: 'Vitória',
    flag: 'assets/flags/states/es.png',
    area: 46074,
    population: { value: 3833712, referenceYear: 2022 },
    demonym: 'Capixaba',
    description:
      'Combina ilhas litorâneas, montanhas de clima serrano colonizadas por europeus e importantes complexos portuários.',
    curiosities: [
      'Vitória é uma das três únicas capitais brasileiras situadas em uma ilha.',
      'O Convento da Penha, em Vila Velha, foi fundado no século XVI no alto de um penhasco de 154 metros.',
    ],
    culturalNotes:
      'A moqueca capixaba (feita sem dendê, em panela de barro) e o congo são patrimônios culturais do estado.',
  },
  '33': {
    id: '33',
    name: 'Rio de Janeiro',
    abbreviation: 'RJ',
    regionId: 'sudeste',
    capital: 'Rio de Janeiro',
    flag: 'assets/flags/states/rj.png',
    area: 43750,
    population: { value: 16055174, referenceYear: 2022 },
    demonym: 'Fluminense',
    description:
      'Conhecido pelo relevo dramático onde montanhas cobertas de Mata Atlântica encontram o mar, e pela importância histórica como antiga capital nacional.',
    curiosities: [
      'O estado foi capital do Império Português (1808–1821) e capital do Brasil até 1960.',
      'O Parque Nacional da Tijuca abriga uma das maiores florestas urbanas replantadas do mundo.',
    ],
    culturalNotes:
      'Berço da bossa nova, do samba carioca e do maior desfile de escolas de samba do planeta.',
  },
  '35': {
    id: '35',
    name: 'São Paulo',
    abbreviation: 'SP',
    regionId: 'sudeste',
    capital: 'São Paulo',
    flag: 'assets/flags/states/sp.png',
    area: 248219,
    population: { value: 44411238, referenceYear: 2022 },
    demonym: 'Paulista',
    description:
      'Estado mais populoso e industrializado do Brasil, reúne metrópoles globais, polos tecnológicos, agricultura avançada e litoral recortado pela Serra do Mar.',
    curiosities: [
      'A cidade de São Paulo concentra a maior população de origem japonesa fora do Japão.',
      'O estado abriga mais de 21% de toda a população brasileira.',
    ],
    culturalNotes:
      'Centro cultural cosmopolita marcado pelo MASP, pela Semana de Arte Moderna de 1922 e por influências imigrantes de todo o mundo.',
  },
  '41': {
    id: '41',
    name: 'Paraná',
    abbreviation: 'PR',
    regionId: 'sul',
    capital: 'Curitiba',
    flag: 'assets/flags/states/pr.png',
    area: 199298,
    population: { value: 11444380, referenceYear: 2022 },
    demonym: 'Paranaense',
    description:
      'Porta de entrada para a Região Sul, equilibra florestas de araucárias, cânions, forte agronegócio e planejamento urbano inovador.',
    curiosities: [
      'As Cataratas do Iguaçu formam o maior conjunto de quedas d’água do mundo em extensão.',
      'A Usina Hidrelétrica de Itaipu é uma das maiores geradoras de energia limpa do planeta.',
    ],
    culturalNotes:
      'Influências eslavas, japonesas, alemãs e italianas refletidas em festas típicas, arquitetura e no barreado caiçara.',
  },
  '42': {
    id: '42',
    name: 'Santa Catarina',
    abbreviation: 'SC',
    regionId: 'sul',
    capital: 'Florianópolis',
    flag: 'assets/flags/states/sc.png',
    area: 95730,
    population: { value: 7610361, referenceYear: 2022 },
    demonym: 'Catarinense',
    description:
      'De praias e ilhas no Atlântico à serra mais fria do país, apresenta alto índice de desenvolvimento e cidades com forte herança europeia.',
    curiosities: [
      'Florianópolis tem mais de 40 praias em sua ilha principal.',
      'A Serra do Rio do Rastro possui uma das estradas panorâmicas mais impressionantes do Brasil.',
    ],
    culturalNotes:
      'Herança açoriana no litoral, alemã no Vale do Itajaí e italiana no sul e oeste do estado.',
  },
  '43': {
    id: '43',
    name: 'Rio Grande do Sul',
    abbreviation: 'RS',
    regionId: 'sul',
    capital: 'Porto Alegre',
    flag: 'assets/flags/states/rs.png',
    area: 281707,
    population: { value: 10882965, referenceYear: 2022 },
    demonym: 'Gaúcho',
    description:
      'No extremo sul brasileiro, combina os campos abertos do Pampa, cânions dos Aparados da Serra e a tradição vitivinícola da Serra Gaúcha.',
    curiosities: [
      'O estado faz fronteira com dois países: Uruguai e Argentina.',
      'As Ruínas de São Miguel das Missões são Patrimônio Cultural Mundial da UNESCO.',
    ],
    culturalNotes:
      'O chimarrão, o churrasco de chão, a música nativista e os CTGs mantêm viva a identidade gaúcha.',
  },
  '50': {
    id: '50',
    name: 'Mato Grosso do Sul',
    abbreviation: 'MS',
    regionId: 'centro-oeste',
    capital: 'Campo Grande',
    flag: 'assets/flags/states/ms.png',
    area: 357142,
    population: { value: 2757013, referenceYear: 2022 },
    demonym: 'Sul-mato-grossense',
    description:
      'Santuário ecológico que reúne grande parte do Pantanal e as águas cristalinas de Bonito, em fronteira com Paraguai e Bolívia.',
    curiosities: [
      'O estado foi criado oficialmente em 1977, desmembrado do antigo Mato Grosso.',
      'Os rios calcários de Bonito oferecem visibilidade quase total em flutuação natural.',
    ],
    culturalNotes:
      'Forte presença da cultura pantaneira, do tereré, da viola de cocho e do chamamé.',
  },
  '51': {
    id: '51',
    name: 'Mato Grosso',
    abbreviation: 'MT',
    regionId: 'centro-oeste',
    capital: 'Cuiabá',
    flag: 'assets/flags/states/mt.png',
    area: 903208,
    population: { value: 3658649, referenceYear: 2022 },
    demonym: 'Mato-grossense',
    description:
      'Terceiro maior estado do Brasil, único a abrigar simultaneamente os biomas Amazônia, Cerrado e Pantanal.',
    curiosities: [
      'Cuiabá é considerada o centro geodésico da América do Sul.',
      'A Chapada dos Guimarães concentra formações areníticas, cavernas e cachoeiras monumentais.',
    ],
    culturalNotes:
      'Tradições do siriri, do cururu e da gastronomia cuiabana como a mojica de pintado.',
  },
  '52': {
    id: '52',
    name: 'Goiás',
    abbreviation: 'GO',
    regionId: 'centro-oeste',
    capital: 'Goiânia',
    flag: 'assets/flags/states/go.png',
    area: 340242,
    population: { value: 7056495, referenceYear: 2022 },
    demonym: 'Goiano',
    description:
      'Coração do Planalto Central brasileiro, une o Cerrado preservado da Chapada dos Veadeiros, águas termais e cidades coloniais.',
    curiosities: [
      'A Cidade de Goiás (Goiás Velho) preserva arquitetura colonial intacta e foi terra de Cora Coralina.',
      'Caldas Novas e Rio Quente formam a maior estância hidrotermal do mundo.',
    ],
    culturalNotes:
      'Marcado pelas cavalhadas de Pirenópolis, pela música sertaneja de raiz e pelo empadão goiano.',
  },
  '53': {
    id: '53',
    name: 'Distrito Federal',
    abbreviation: 'DF',
    regionId: 'centro-oeste',
    capital: 'Brasília',
    flag: 'assets/flags/states/df.png',
    area: 5760,
    population: { value: 2817381, referenceYear: 2022 },
    demonym: 'Brasiliense',
    description:
      'Unidade federativa que abriga a capital do país, Brasília, inaugurada em 1960 e reconhecida como marco absoluto do urbanismo e da arquitetura modernista.',
    curiosities: [
      'O Plano Piloto de Lúcio Costa e os palácios de Oscar Niemeyer tornaram Brasília Patrimônio Mundial da UNESCO.',
      'É a menor unidade federativa do Brasil em área, porém com altíssima densidade demográfica.',
    ],
    culturalNotes:
      'Polo político e arquitetônico com forte cena musical (do rock brasiliense ao choro) e céu aberto monumental.',
  },
};
