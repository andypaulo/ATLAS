# ATLAS — Design System & Technical Blueprint

> Plataforma interativa de exploração geográfica modular, fluida e escalável.
> **Escopo v1:** Brasil (27 Unidades Federativas — 26 estados + Distrito Federal, identificadas pelo código oficial do IBGE).

---

## 1. Visão e Pilares do Produto

1. **Exploração:** Descoberta territorial por meio de interface cartográfica interativa.
2. **Conhecimento:** Informações geográficas, históricas e culturais verificáveis e com personalidade própria por território.
3. **Experiência:** Navegação imersiva com animações e transições coreografadas que nunca bloqueiam a interação.
4. **Expansibilidade:** Arquitetura desacoplada por escalas geográficas (Estados → Regiões → Países → Continentes → Planeta).

---

## 2. Stack Técnica e Responsabilidades

| Camada | Tecnologia | Responsabilidade |
| :--- | :--- | :--- |
| **App & Navegação** | Expo (SDK 58) + React Native + Expo Router | Aplicação cross-platform (`src/app/` exclusivo para rotas) |
| **Linguagem** | TypeScript | Tipagem estrita de entidades, projeções e estado |
| **Estilização** | Tailwind CSS | Utilitários de layout e tokens visuais |
| **Animações** | React Native Reanimated (core/gestos) / GSAP (timelines web complexas) | Subsistema de motion com ciclo de vida controlado |
| **Cartografia** | `d3-geo` + `topojson-client` + `react-native-svg` | Conversão TopoJSON → Projeção D3 → `<Path>` SVG independentes |
| **Estado Global** | Zustand | Seleção, hover, zoom/pan, painel contextual, escala e histórico |
| **Ícones** | Lucide | Iconografia consistente e leve |
| **Qualidade & Testes** | Vitest + Playwright | Testes unitários de lógica/dados e testes E2E visuais |

---

## 3. Arquitetura de Pastas (Modular & Escalável)

```text
├── public/                     # Assets estáticos (geo, bandeiras)
│   ├── geo/                    # Topologias TopoJSON (ex: brazil-states.topojson)
│   └── flags/                  # Bandeiras por escala (states/, regions/)
├── src/
│   ├── app/                    # Rotas Expo Router (apenas telas e _layout.tsx)
│   ├── components/             # UI reutilizável (layout/, navigation/, panels/, ui/)
│   ├── features/               # Domínios funcionais (atlas/, geography/, exploration/, search/, state-details/)
│   ├── data/                   # Dados verificáveis desacoplados do mapa (states/, regions/, countries/)
│   ├── stores/                 # Stores Zustand (navegação, seleção, câmera, histórico)
│   ├── animations/             # Subsistema de motion design (tokens, timelines, hooks)
│   ├── hooks/                  # Hooks compartilhados
│   ├── services/               # Serviços e adaptadores de dados/geo
│   ├── types/                  # Contratos TypeScript (State, Region, Scale, etc.)
│   ├── utils/                  # Utilitários puros (formatação, projeção, busca)
│   └── styles/                 # Tokens globais e configuração de tema
└── tests/
    ├── unit/                   # Vitest
    └── e2e/                    # Playwright
```

**Regras de fronteira:**
- O componente de mapa **não** armazena dados informativos nem conhece detalhes do painel.
- O painel informativo **não** conhece detalhes internos do SVG.
- Cada geometria é vinculada ao dado via **código oficial do IBGE** (`id`), nunca por nome ou posição visual.

---

## 4. Modelo de Dados (v1 — Brasil)

```ts
export interface State {
  id: string; // Código oficial da UF no IBGE (ex: "35" para SP)
  name: string;
  abbreviation: string;
  regionId: string;
  capital: string;
  flag: string;
  area: number; // km²
  population: {
    value: number;
    referenceYear: number;
  };
  demonym: string;
  description: string;
  curiosities: string[];
}
```

**Diretrizes de conteúdo:**
- Proibido texto genérico ou repetido entre estados.
- Fontes oficiais obrigatórias: **IBGE**, **Governo Federal do Brasil**, **IBGE Educa** e **Portal da Presidência**.
- Sempre exibir/rastrear o ano de referência populacional e territorial.

---

## 5. Motor Cartográfico & Sistema de Bandeiras

### Pipeline de Renderização
`TopoJSON` → `topojson-client` → `d3-geo` (projeção) → `<Path>` SVG independente por UF → Interações e animações.

### Estados Visuais do Território
> **Regra de Ouro:** A bandeira é uma propriedade exclusiva do estado **`SELECTED`**, nunca permanente no estado `DEFAULT`. Na visualização inicial, o mapa mantém cores cartográficas limpas e bordas brancas nítidas; a bandeira entra apenas ao selecionar o território.

1. **`DEFAULT`**: Preenchimento cartográfico limpo (paleta suave por região para distinguir fronteiras sem ruído visual) + borda branca nítida (`#FFFFFF`).
2. **`HOVER`**: Realce de luminosidade/saturação no território + borda destacada + identificação imediata (sem disparar animações em cascata).
3. **`SELECTED`**: Preenchimento com a bandeira oficial respeitando o contorno irregular do território via `<Pattern>` / `<ClipPath>` SVG, com controle de escala e posicionamento para preservar legibilidade (mesmo padrão visual vibrante da referência).

### Sequência de Seleção
1. Território recebe destaque inicial.
2. Preenchimento transiciona da cor cartográfica para a bandeira.
3. Borda ganha destaque.
4. Painel informativo contextual entra em cena.
5. Conteúdo do painel é revelado progressivamente.

---

## 6. Sistema de Motion Design

As animações pertencem a um subsistema próprio (`src/animations/`) e seguem regras estritas:
- **Categorias:**
  - `Map Motion`: Desenho progressivo de fronteiras, preenchimento de territórios, destaque regional e transições de câmera.
  - `Interface Motion`: Painéis, menus, tooltips, botões e indicadores.
  - `Ambient Motion`: Detalhes decorativos discretos que dão vida à interface sem poluir.
  - `Transition Motion`: Transições entre escalas (Estado ↔ Região ↔ País ↔ Continente ↔ Planeta).
- **Regras de implementação:**
  - Timelines devem ser **interrompíveis e reversíveis**.
  - Animações **nunca bloqueiam** interações de zoom, pan ou seleção.
  - Estado lógico (Zustand) permanece independente da animação visual.
  - Hover não deve disparar dezenas de animações simultâneas nem disputar câmera com o usuário.
  - Respeitar `prefers-reduced-motion` / `AccessibilityInfo.isReduceMotionEnabled`.

---

## 7. Identidade Visual, Tokens & Layout (Calibrado pela Referência)

> **Direção Visual:** Atlas Editorial Claro e Nítido — oceano azul-celeste com camadas batimétricas suaves, fronteiras recortadas por bordas brancas limpas, tipografia cartográfica sem-serifa de alta legibilidade e bandeiras vibrantes reveladas sob demanda na seleção.

### Paleta de Cores (`src/styles/tokens`)

| Categoria | Token | Valor Sugerido | Uso |
| :--- | :--- | :--- | :--- |
| **Oceano** | `ocean.base` | `#DDF2FA` | Fundo principal do mar |
| **Oceano** | `ocean.shelf` | `#C3E8F7` | Plataformas costeiras / batimetria rasa |
| **Oceano** | `ocean.deep` | `#B2DFF2` | Camadas de profundidade sutis |
| **Oceano** | `ocean.label` | `#5E8499` | Rótulos oceânicos (caixa alta, tracking amplo) |
| **Território** | `territory.border` | `#FFFFFF` | Separação nítida entre territórios e costa |
| **Território** | `territory.borderSelected` | `#0F172A` | Contorno de foco no estado selecionado (sobre halo branco) |
| **Território** | `territory.default` | `#EEF2F6` | Base neutra caso sem cor regional |
| **Regiões (DEFAULT)** | `region.norte` | `#DCEFE3` | Verde sálvia claro |
| **Regiões (DEFAULT)** | `region.nordeste` | `#F7E8D8` | Areia/âmbar suave |
| **Regiões (DEFAULT)** | `region.centroOeste` | `#F5F0D6` | Marfim cálido |
| **Regiões (DEFAULT)** | `region.sudeste` | `#E1EAF6` | Azul névoa suave |
| **Regiões (DEFAULT)** | `region.sul` | `#E8E4F3` | Lavanda acinzentada suave |
| **UI / Superfícies** | `surface.panel` | `rgba(255, 255, 255, 0.92)` | Painel contextual e controles flutuantes |
| **UI / Texto** | `text.primary` | `#0F172A` | Títulos, nomes de estados e dados principais |
| **UI / Texto** | `text.secondary` | `#475569` | Capitais, metadados e fontes IBGE |
| **Acento** | `accent.primary` | `#0284C7` | Estados ativos, foco de teclado e ações principais |

### Tipografia
- **Display / Territórios:** Sans-serif geométrica/humanista limpa (ex: `Plus Jakarta Sans` ou `Inter`), caixa alta nos rótulos principais do mapa com tracking leve (`+0.04em`).
- **UI & Leitura:** `Inter` para textos informativos, curiosidades e navegação.
- **Dados Numéricos:** `tabular-nums` obrigatório para área (`km²`), população e ano de referência.
- **Legibilidade no Mapa:** Rótulos sobre territórios selecionados (com bandeira) devem usar halo/contorno sutil branco ou placa translúcida para garantir contraste sobre qualquer cor da bandeira.

### Estrutura da Tela Principal
| Área | Elementos | Comportamento |
| :--- | :--- | :--- |
| **Cabeçalho** | Logo ATLAS, escala atual, navegação/breadcrumbs | Fixo, discreto, prioridade ao mapa |
| **Superior Secundária** | Busca (estado/capital) e localização/região atual | Acesso rápido, não intrusivo |
| **Área Central** | Mapa geográfico interativo (27 UFs) | Protagonista da tela (100% fluido sobre oceano batimétrico) |
| **Lateral (Contextual)** | Painel de detalhes do estado (bandeira, mini-localização, região, dados IBGE, curiosidades) | Visível apenas quando há seleção |
| **Inferior** | Controles de zoom, reset de câmera, histórico (voltar) | Compacto e acessível |

### Tokens de Animação (`src/animations/tokens`)
- **Durações:** `fast` (`150ms`), `normal` (`280ms`), `slow` (`480ms`), `camera` (`600ms`).
- **Curvas / Springs:** `easeOutCubic` para entrada de painéis e reveal de bandeira; spring amortecido (`damping: 20, stiffness: 180`) para zoom/pan de câmera.

---

## 8. Requisitos Não Funcionais & Qualidade

- **Otimização:** Código enxuto, modular e sem excesso de linhas ou abstrações prematuras (alinhado ao fluxo *Ponytail*).
- **Performance:** 60fps em pan, zoom e hover; memoização de paths SVG projetados.
- **Responsividade:** Adaptação fluida para Desktop, Tablet e Mobile.
- **Acessibilidade:** Navegação por teclado, contraste adequado, suporte a reduced-motion.
- **Testes:** Cobertura unitária (Vitest) para dados/projeções/stores e E2E (Playwright) para fluxos críticos do mapa.

---

## 9. Plano de Fases e Critérios de Aceitação (v1)

1. **Fase 1 — Design System & Estrutura:** Setup, tokens, tipografia, componentes-base, layout principal, tokens de animação.
2. **Fase 2 — Motor Cartográfico:** Geometrias oficiais IBGE, TopoJSON, projeção D3, renderização das 27 UFs.
3. **Fase 3 — Interatividade Geográfica:** Hover, seleção, preenchimento com bandeiras, zoom, pan, navegação regional.
4. **Fase 4 — Interface Informativa:** Painel contextual, conteúdo verificável dos 27 territórios, busca e histórico.
5. **Fase 5 — Motion Design Avançado:** Animação inicial, desenho de fronteiras, transições de câmera e painel, microinterações.
6. **Fase 6 — Polimento & Validação:** Vitest, Playwright E2E, responsividade, performance, acessibilidade e revisão visual.

---

## 10. Fontes Oficiais de Dados (Referência Obrigatória)

- **IBGE — Malhas Territoriais (Geometrias oficiais):** https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais.html
- **IBGE — Portal Principal:** https://www.ibge.gov.br/
- **IBGE — Cidades e Estados (População, área, gentílico, dados oficiais):** https://www.ibge.gov.br/cidades-e-estados
