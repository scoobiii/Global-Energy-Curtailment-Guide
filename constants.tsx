import React from 'react';
import type {
  GlossaryItem,
  CurtailmentType,
  SurplusData,
  InterconnectionData,
  QuestionCategory,
  SolutionCategory,
  SummaryCategory,
  ConclusionData,
  TimelineEvent,
  StakeholderCategory,
  NuisanceTier,
  StrategyPhase,
  Scenario,
  BrazilOpportunity,
  SectionLink,
  CountryDeepDive,
  CurtailmentByContinentData
} from './types';

export const sections: SectionLink[] = [
    { id: 'what-is', title: 'O Que é' },
    { id: 'glossary', title: 'Glossário' },
    { id: 'types', title: 'Tipos' },
    { id: 'surplus', title: 'Excedente' },
    { id: 'continent-curtailment', title: 'Continentes' },
    { id: 'country-deep-dives', title: 'Deep Dives' },
    { id: 'interconnection', title: 'Interligação' },
    { id: 'questions', title: 'Perguntas' },
    { id: 'solutions', title: 'Soluções' },
    { id: 'summary', title: 'Resumo' },
    { id: 'timeline', title: 'Timeline' },
    { id: 'stakeholders', title: 'Atores' },
    { id: 'nuisances', title: '"Chatos"' },
    { id: 'strategy', title: 'Estratégia' },
    { id: 'scenarios', title: 'Cenários' },
    { id: 'brazil', title: 'Brasil' },
];

export const curtailmentGuide = {
  title: 'CURTAILMENT: O Guia Completo',
  subtitle: 'Entendendo o Excedente Energético Global e Suas Implicações',
  whatIs: {
    id: 'what-is',
    title: 'O que é Curtailment para "Idiotas"',
    content: {
      intro: 'Imagine que você tem uma torneira que não para de pingar (energia renovável) mas seu balde já está cheio (demanda atendida). O curtailment é quando você tem que:',
      points: [
        '🚰 "Fechar a torneira" temporariamente',
        '💸 Jogar água fora porque não tem onde armazenar',
        '🔌 Desconectar a fonte para não sobrecarregar o sistema',
      ],
    },
    analogy: {
      title: 'Analogia da Padaria',
      points: [
        '400 pães "sobram" (excesso de produção)',
        'Não pode guardar todos (falta armazenamento)',
        'Tem que descartar (curtailment)',
        'Perde dinheiro no processo',
      ],
    },
  },
  glossary: {
    id: 'glossary',
    title: 'Glossário Essencial',
    data: [
      { term: 'Curtailment', simple: '"Desligar" energia renovável', technical: 'Redução forçada da geração renovável' },
      { term: 'TWh', simple: 'Terawatt-hora', technical: '1 trilhão de watts por hora' },
      { term: 'GW', simple: 'Gigawatt', technical: '1 bilhão de watts' },
      { term: 'Merit Order', simple: '"Fila de prioridade"', technical: 'Ordem de despacho por custo' },
      { term: 'TSO', simple: '"Controlador da rede"', technical: 'Transmission System Operator' },
      { term: 'BESS', simple: '"Bateria gigante"', technical: 'Battery Energy Storage System' },
      { term: 'V2G', simple: '"Carro vira bateria"', technical: 'Vehicle-to-Grid' },
      { term: 'MMGD', simple: '"Energia caseira"', technical: 'Micro e Minigeração Distribuída' },
      { term: 'aFRR', simple: '"Ajuste automático"', technical: 'automatic Frequency Restoration Reserve' },
      { term: 'Preços Negativos', simple: '"Te pagam para consumir"', technical: 'Preços abaixo de zero no mercado' },
    ] as GlossaryItem[],
  },
  types: {
      id: 'types',
      title: 'Os Três Tipos de Curtailment',
      data: [
          { icon: <div className="text-yellow-400">💰</div>, title: 'Econômico', subtitle: 'Preços Negativos', description: 'Sobrou energia, preços ficaram negativos, então é mais barato desligar do que vender com prejuízo.', example: 'Holanda pagou -7,45€/MWh (te pagavam para usar energia).', winner: 'Quem consome energia', loser: 'Quem produz energia' },
          { icon: <div className="text-red-400">⚡</div>, title: 'Técnico', subtitle: 'Segurança da Rede', description: 'A rede física não aguenta a quantidade de energia, precisa desligar para não quebrar ou causar apagões.', example: 'Cabo de energia "entupido", precisa reduzir fluxo.', winner: 'Operador do sistema (ONS)', loser: 'Gerador e consumidor (potencialmente)' },
          { icon: <div className="text-green-400">🔄</div>, title: 'Flexível', subtitle: 'Serviço de Rede', description: 'Usa o "corte" de forma inteligente como um serviço para equilibrar a rede, transformando o problema em oportunidade.', example: 'Ganha dinheiro para ficar "de prontidão" para cortar se necessário.', winner: 'Gerador flexível', loser: 'Gerador inflexível' }
      ] as CurtailmentType[],
  },
  surplus: {
    id: 'surplus',
    title: 'Excedente Global 2025-2030: Os Números',
    content: {
        title: 'Crescimento Explosivo da Capacidade',
        points: [
            '2025: Renováveis representarão 35% da geração global',
            '2030: Capacidade renovável vai triplicar (11 TW globalmente)',
            'Realidade: Crescimento de 5.500 GW entre 2024-2030',
        ],
        table: {
            headers: ['Ano', 'Demanda Global', 'Capacidade Renovável', 'Excedente Potencial'],
            rows: [
                ['2025', '~31.000 TWh', '~40.000 TWh', '9.000 TWh (29%)'],
                ['2030', '~38.000 TWh', '~65.000 TWh', '27.000 TWh (71%)'],
            ]
        },
        chartData: [
            { year: '2025', demanda: 31000, capacidade: 40000, excedente: 9000 },
            { year: '2030', demanda: 38000, capacidade: 65000, excedente: 27000 },
        ],
        translation: {
            title: 'Traduzindo em Curtailment',
            points: [
                '2025: 2-5% da produção renovável cortada',
                '2030: 15-25% da produção renovável em risco de curtailment',
            ],
        },
        cases: {
            title: 'Casos Concretos Atuais',
            points: [
                'Reino Unido: 9,3 TWh eólica cortada (2024/25)',
                'Alemanha: 9,4 TWh cortados (2024)',
                'Austrália: 194,6 GWh em uma semana',
                'Brasil: Projeção de 20% solar e 10% eólica cortadas até 2029',
            ],
            chartData: [
                { name: 'Alemanha', value: 9.4, unit: 'TWh' },
                { name: 'Reino Unido', value: 9.3, unit: 'TWh' },
                { name: 'Austrália', value: 0.195, unit: 'TWh' },
            ]
        }
    } as SurplusData,
  },
  curtailmentByContinent: {
    id: 'continent-curtailment',
    title: 'Curtailment vs. Demanda por Continente (TWh)',
    description: 'Projeções de energia renovável desperdiçada (curtailment) em contraste com a demanda total de energia. A Ásia lidera em ambos, mostrando a escala do desafio e da oportunidade.',
    chartData: [
        { continent: 'Ásia', curtailment2025: 150, curtailment2030: 1200, demand2025: 14000, demand2030: 18000 },
        { continent: 'Europa', curtailment2025: 120, curtailment2030: 950, demand2025: 4000, demand2030: 4200 },
        { continent: 'América do N.', curtailment2025: 90, curtailment2030: 800, demand2025: 5500, demand2030: 6000 },
        { continent: 'América do Sul', curtailment2025: 30, curtailment2030: 250, demand2025: 1500, demand2030: 1800 },
        { continent: 'Oceania', curtailment2025: 20, curtailment2030: 150, demand2025: 300, demand2030: 350 },
        { continent: 'África', curtailment2025: 10, curtailment2030: 100, demand2025: 1000, demand2030: 1300 },
    ]
  } as CurtailmentByContinentData,
  countryDeepDives: {
    id: 'country-deep-dives',
    title: 'Deep Dives por País',
    data: [
      {
        name: 'Alemanha',
        flag: '🇩🇪',
        curtailmentLevel: '9.4 TWh em 2024',
        mainCauses: {
            icon: <>📉</>,
            title: 'Causas Principais',
            points: [
                'Congestionamento da rede Norte-Sul',
                'Excesso de geração eólica no Mar do Norte',
                'Demanda negativa em feriados',
            ],
        },
        mitigationStrategies: {
            icon: <>📈</>,
            title: 'Estratégias de Mitigação',
            points: [
                'Expansão da rede (SuedLink)',
                'Leilões de curtailment remunerado (Redispatch 2.0)',
                'Incentivos a eletrolisadores para H2',
            ],
        },
      },
      {
        name: 'Estados Unidos',
        flag: '🇺🇸',
        curtailmentLevel: '~5 TWh em 2024 (principalmente CA, TX)',
        mainCauses: {
            icon: <>📉</>,
            title: 'Causas Principais',
            points: [
                'Curva do Pato na Califórnia (excesso solar)',
                'Congestionamento de transmissão no Texas (eólica)',
                'Falta de mercado inter-regional robusto',
            ],
        },
        mitigationStrategies: {
            icon: <>📈</>,
            title: 'Estratégias de Mitigação',
            points: [
                'Instalação massiva de BESS (Baterias)',
                'Incentivos fiscais (Inflation Reduction Act - IRA)',
                'Melhora do planejamento de transmissão (FERC Order 1000)',
            ],
        },
      },
      {
        name: 'Brasil',
        flag: '🇧🇷',
        curtailmentLevel: 'Projeção de 20% (solar) e 10% (eólica) até 2029',
        mainCauses: {
            icon: <>📉</>,
            title: 'Causas Principais',
            points: [
                'Expansão solar centralizada mais rápida que a rede',
                'Excesso de geração no Nordeste longe dos centros de carga',
                '"Geração Invisível" da Geração Distribuída (GD)',
            ],
        },
        mitigationStrategies: {
            icon: <>📈</>,
            title: 'Estratégias de Mitigação',
            points: [
                'Leilões de reserva de capacidade',
                'Projetos de armazenamento por hidrelétricas reversíveis',
                'Debate sobre remuneração da GD e sinais de preço',
            ],
        },
      },
    ] as CountryDeepDive[],
  },
  interconnection: {
      id: 'interconnection',
      title: 'Interligação Global: Limitada mas Crescente',
      content: {
          status: {
              title: 'Estado Atual por Continente',
              points: [
                  'Europa lidera com ~15% da capacidade interligada, mas a conectividade varia muito.',
                  'América do Norte tem boa interligação regional (~10%), mas pouca entre EUA, Canadá e México.',
                  'Ásia está expandindo rapidamente com projetos liderados pela China, mas parte de uma base baixa (~8%).',
                  'América do Sul, África e Oceania possuem as redes menos integradas, representando grandes oportunidades.',
              ],
              chartData: [
                  { name: 'Europa', value: 15 },
                  { name: 'América do N.', value: 10 },
                  { name: 'Ásia', value: 8 },
                  { name: 'América do Sul', value: 7 },
                  { name: 'África', value: 4 },
                  { name: 'Oceania', value: 2 },
                  { name: 'Média Global', value: 1 },
              ],
          },
          limitations: {
              title: 'Limitações Técnicas',
              points: [
                  'Sincronização de frequência (50Hz vs 60Hz)',
                  'Perdas na transmissão (3-8% por 1000km)',
                  'Custos de infraestrutura ($1-5 milhões/km para HVDC)',
                  'Diferenças regulatórias entre países',
              ],
          },
          potential: {
              title: 'Potencial até 2030',
              points: [
                  'Interligação regional: 25-30%',
                  'Intercontinental: 2-5%',
                  'Impacto no curtailment: Redução de 20-40% localmente',
              ],
              chartData: [
                { name: 'Regional', value: 25 },
                { name: 'Intercontinental', value: 2 },
                { name: 'Redução Curtailment', value: 20 },
              ]
          }
      } as InterconnectionData,
  },
  questions: {
      id: 'questions',
      title: 'Perguntas Críticas que Ninguém Está Fazendo',
      data: [
          { icon: <>💼</>, title: 'Para Investidores', questions: ['Seus projetos consideram 20% de curtailment no business plan?', 'Quanto vale um projeto que ganha dinheiro sendo cortado?', 'Onde estão as oportunidades em BESS e flexibilidade?'] },
          { icon: <>🏛️</>, title: 'Para Políticos', questions: ['Quem paga a conta do curtailment: gerador ou consumidor?', 'Por que subsídios para expansão quando já sobra energia?', 'Cadê a regulação para GD que opera "invisível" ao sistema?'] },
          { icon: <>🌐</>, title: 'Para o Sistema', questions: ['É melhor cortar centralizada ou distribuída?', 'Como transformar curtailment de custo em receita?', 'Qual o ponto ótimo entre excesso e segurança?'] },
      ] as QuestionCategory[],
  },
  solutions: {
      id: 'solutions',
      title: 'Soluções e Oportunidades',
      data: [
          { icon: <>💡</>, title: 'Tecnológicas', points: ['BESS (Baterias): Mercado de $120bi até 2030', 'V2G (Carros como baterias): 41 GW potencial nos EUA', 'Hidrogênio Verde: Usar excesso para eletrólise', 'Redes Inteligentes: Controle em tempo real'] },
          { icon: <>📜</>, title: 'Regulatórias', points: ['Tarifa dinâmica: Preços por hora', 'Curtailment remunerado: Pagar para não produzir', 'Certificados de flexibilidade: Novo mercado', 'Interoperabilidade GD: Controle distribuído'] },
          { icon: <>💸</>, title: 'Financeiras', points: ['Mercados de flexibilidade: $50 bi/ano potencial', 'Seguros contra curtailment: Novo produto', 'Contratos por disponibilidade', 'PPAs flexíveis: Preços variáveis'] },
      ] as SolutionCategory[],
  },
  summary: {
      id: 'summary',
      title: 'Resumo Executivo: Os Números que Importam',
      data: [
          { icon: <>😥</>, title: 'O Problema', points: ['27.000 TWh de excesso potencial em 2030', 'R$ 70 bilhões de prejuízo no Brasil até 2029', '15-25% da produção renovável em risco'] },
          { icon: <>🚀</>, title: 'A Oportunidade', points: ['$1,3 trilhão investimento anual necessário', '$120 bilhões mercado de baterias', '50% redução possível com gestão inteligente'] },
          { icon: <>⏰</>, title: 'A Urgência', points: ['2026 Impactos severos começam (Brasil)', '2027 30 GW/dia de curtailment médio', '2030 Ponto de inflexão global'] },
      ] as SummaryCategory[],
  },
  conclusion: {
      title: 'Conclusão: Quem Dominar o Curtailment Dominará o Futuro',
      body: 'O curtailment não é um problema técnico - é uma oportunidade de mercado de trilhões de dólares. Países e empresas que transformarem "desperdício" em "flexibilidade" vão liderar a transição energética. O Brasil tem tudo para ser protagonista, mas precisa agir AGORA.',
      quote: 'A pergunta não é SE teremos excesso de energia renovável, mas COMO vamos lucrar com ele.',
      source: 'Fonte: Análise baseada em dados da IEA, Ember, documentos do ONS e mercados europeus (2025)'
  } as ConclusionData,
};

export const solarGovernance = {
    title: 'Governança Solar Global',
    subtitle: 'Quando o Mundo Acorda e Quem São os "Chatos"',
    timeline: {
        id: 'timeline',
        title: 'Timeline: O Despertar da Governança Global',
        data: [
            { period: '2025', title: 'O Ano da Virada', points: ['ONU convoca conferência sobre Interconexão Energética Global (GEI)', 'COP30 no Brasil deve aprovar "Protocolo de Interconexão Renovável"', 'Problema: Emissões ainda não atingiram pico, devem crescer até 2025-35'] },
            { period: '2026-2027', title: 'Pressão dos Fatos', points: ['Curtailment Crisis: Europa e EUA atingem 15-20% de desperdício', 'Primeira "Guerra do Curtailment": Disputas comerciais por excesso renovável', 'Breakthrough Moment: Primeira interligação intercontinental lucrativa'] },
            { period: '2028-2030', title: 'Governança ou Caos', points: ['Ponto de Não Retorno: 25% da energia renovável desperdiçada globalmente', 'Pressão Financeira: $500 bilhões/ano em perdas por curtailment', 'Solução Forçada: Tratado Global de Interconexão Energética'] },
        ] as TimelineEvent[],
    },
    stakeholders: {
        id: 'stakeholders',
        title: 'Stakeholders: Os Principais Atores',
        data: [
            { 
                icon: <>🟢</>, 
                title: 'Os Aceleradores', 
                color: 'border-green-500', 
                data: [
                    { category: 'Organizações Internacionais', organizations: ['IRENA', 'IEA', 'ONU/SDG7', 'GEIDCO (China)'], countries: [], privateSector: [] },
                    { category: 'Países Líderes', countries: ['China', 'UE', 'Brasil', 'Índia'], organizations: [], privateSector: [] },
                    { category: 'Setor Privado Favorável', privateSector: ['Fabricantes (Vestas, Goldwind)', 'Utilities Globais (Enel, EDP)', 'Tech Giants (Google, Microsoft)', 'Transmissão (ABB, Siemens)'], organizations: [], countries: [] }
                ] 
            },
            { 
                icon: <>🔴</>, 
                title: 'Os Resistentes', 
                color: 'border-red-500', 
                data: [
                    { category: 'Incumbentes Fósseis', privateSector: ['Petrolíferas (Exxon, Shell)', 'Mineradoras de Carvão', 'Utilities Térmica (RWE, AES)'], organizations: [], countries: [] },
                    { category: 'Países Petro-Estados', countries: ['Arábia Saudita', 'Rússia', 'Emirados Árabes', 'Irã, Venezuela'], organizations: [], privateSector: [] },
                    { category: 'Setores Nacionalistas', organizations: ['Militares (segurança nacional)', 'Sindicalistas (empregos fósseis)', 'Políticos Populistas'], countries: [], privateSector: [] }
                ] 
            },
            { 
                icon: <>🟡</>, 
                title: 'Os Neutros Estratégicos', 
                color: 'border-yellow-500', 
                data: [
                    { category: 'Gigantes Industriais', countries: ['Estados Unidos', 'Japão', 'Coreia do Sul', 'Alemanha'], organizations: [], privateSector: [] }
                ]
            }
        ] as StakeholderCategory[],
    },
    nuisances: {
        id: 'nuisances',
        title: 'Os "Chatos" e Fogos Amigos',
        data: [
            { icon: <>🎯</>, title: 'Tier 1: Sabotadores Ativos', items: [
                { title: 'Lobby Fóssil Disfarçado', tactic: 'Financiam "estudos" sobre "instabilidade da rede"', example: 'American Petroleum Institute publica "Riscos da Interconexão"', solution: 'Transparência obrigatória de financiamento' },
                { title: 'Utilities Locais Protecionistas', problem: 'Perdem monopópio regional', tactic: 'Regulação local para bloquear interligação', example: 'Empresas estaduais americanas bloqueiam linhas interestaduais', solution: 'Regulação federal/supranacional' }
            ] },
            { icon: <>🎯</>, title: 'Tier 2: Fogo Amigo', items: [
                { title: 'Ambientalistas Extremos', problem: 'Bloqueiam linhas por "impacto visual"', tactic: 'Litígios contra projetos de transmissão', example: 'Sierra Club vs. projetos de linha no deserto', solution: 'Educação sobre benefício líquido' },
                { title: 'Países Renováveis Egoístas', problem: 'Querem vender caro, não cooperar', tactic: 'Relutância em compartilhar recursos', example: 'Noruega hesita em compartilhar hidrelétricas', solution: 'Mecanismos de reciprocidade' },
                { title: 'Tecnocratas da "Segurança da Rede"', problem: 'Superestimam riscos técnicos', tactic: 'Exigem padrões impossíveis de cumprir', example: 'Operadores de rede cautelosouxs', solution: 'Pilotos pequenos para provar viabilidade' }
            ] },
            { icon: <>🎯</>, title: 'Tier 3: Burocratas Lentos', items: [
                { title: 'Reguladores Nacionais', problem: 'Processos de 5-10 anos para aprovar conexões', tactic: 'Atrasos burocráticos', example: 'FERC (EUA) demora 4 anos para aprovar linha', solution: 'Fast-track para projetos de interesse global' },
                { title: 'Organismos Internacionais Ineficientes', problem: 'Consenso entre muitos países paralisa ação', tactic: 'Debates intermináveis', example: 'Negociações na ONU', solution: 'Coalizão dos "dispostos" (willing coalition)' }
            ] },
        ] as NuisanceTier[],
    },
    strategy: {
        id: 'strategy',
        title: 'Estratégia para Acelerar a Governança',
        data: [
            { icon: <>🔬</>, title: 'Fase 1: Viabilidade (2025-27)', points: ['Pilotos Regionais (EU-N. Africa, US-Mexico)', 'Casos de Sucesso ($10-50 bi/ano economia)', 'Padronização Técnica (IEEE, IEC)'] },
            { icon: <>💰</>, title: 'Fase 2: Pressão Econômica (2027-29)', points: ['Taxa sobre Curtailment (penalizar desperdício)', 'Créditos de Interconexão (premiar partilha)', 'Mercados Transfronteiriços'] },
            { icon: <>🤝</>, title: 'Fase 3: Governança Formal (2029-35)', points: ['Tratado Global ("Acordo de Paris" da transmissão)', 'Organismo Supranacional ("FMI da Energia")', 'Enforcement com sanções comerciais'] },
        ] as StrategyPhase[],
    },
    scenarios: {
        id: 'scenarios',
        title: 'Cenários de Despertar',
        data: [
            { icon: <>🟢</>, title: 'Otimista: "Cooperação Forçada" (2026)', color: 'border-green-500', trigger: 'Crise energética no inverno europeu + preços negativos massivos.', result: 'Acordo EU-MENA em 6 meses.', consequence: 'Efeito Dominó: EUA-México, Ásia-Pacífico seguem.' },
            { icon: <>🟡</>, title: 'Realista: "Fragmentação Regional" (2028)', color: 'border-yellow-500', trigger: 'Cada região resolve seus problemas separadamente.', result: '4-5 "blocos energéticos" regionais.', consequence: 'Subotimização global, ainda há desperdício.' },
            { icon: <>🔴</>, title: 'Pessimista: "Guerra Comercial Verde" (2030)', color: 'border-red-500', trigger: 'Disputas sobre "dumping renovável".', result: 'Protecionismo energético, tarifas sobre eletricidade.', consequence: 'Desperdício de 40% da capacidade renovável.' },
        ] as Scenario[],
    },
    brazil: {
        id: 'brazil',
        title: 'Oportunidades para o Brasil',
        data: [
            { icon: <>🏞️</>, title: 'Vantagens Naturais', points: ['Abundância: Solar nordestina + eólica + hidrelétricas', 'Posição: Ponte entre América do Norte e do Sul', 'Diplomacia: Tradição em cooperação internacional'] },
            { icon: <>🏆</>, title: 'Estratégias Vencedoras', points: ['Liderar UNASUL Energética', 'Hub de Hidrogênio Verde para exportação', 'Propor "Brasília Consensus" sobre interconexão', 'Parcerias técnicas com China e Europa'] },
        ] as BrazilOpportunity[],
    },
    conclusion: {
      title: 'Conclusão: O Despertar é Inevitável',
      body: 'A governança solar global não é questão de "se", mas de "quando" e "como". Os fatos forçarão a cooperação: perdas de $500 bilhões/ano por curtailment e a crescente pressão climática. O Brasil pode ser protagonista se agir nos próximos 2 anos.',
      quote: 'Na transição energética, há apenas dois tipos de países: os que exportam elétrons e os que importam. Adivinhe qual você quer ser?',
    } as ConclusionData,
};