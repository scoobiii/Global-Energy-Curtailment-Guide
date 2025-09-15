export interface GlossaryItem {
  term: string;
  simple: string;
  technical: string;
}

export interface CurtailmentType {
  icon: JSX.Element;
  title: string;
  subtitle: string;
  description: string;
  example: string;
  winner: string;
  loser: string;
}

export interface SurplusData {
    title: string;
    points: string[];
    table: {
        headers: string[];
        rows: string[][];
    };
    chartData?: SurplusChartData[];
    translation: {
        title: string;
        points: string[];
    };
    cases: {
        title: string;
        points: string[];
        chartData?: CurtailmentCaseChartData[];
    }
}

export interface CurtailmentCaseChartData {
  name: string;
  value: number;
  unit: string;
}

export interface SurplusChartData {
  year: string;
  demanda: number;
  capacidade: number;
  excedente: number;
}

export interface InterconnectionChartData {
  name: string;
  value: number;
}

export interface PotentialChartData {
  name: string;
  value: number;
}

export interface InterconnectionData {
    status: {
        title: string;
        points: string[];
        chartData?: InterconnectionChartData[];
    },
    limitations: {
        title: string;
        points: string[];
    },
    potential: {
        title: string;
        points: string[];
        chartData?: PotentialChartData[];
    }
}

export interface QuestionCategory {
    icon: JSX.Element;
    title: string;
    questions: string[];
}

export interface SolutionCategory {
    icon: JSX.Element;
    title: string;
    points: string[];
}

export interface SummaryCategory {
    icon: JSX.Element;
    title: string;
    points: string[];
}

export interface ConclusionData {
    title: string;
    body: string;
    quote: string;
    source?: string;
}

export interface TimelineEvent {
    period: string;
    title: string;
    points: string[];
}

export interface Stakeholder {
    category: string;
    organizations: string[];
    countries: string[];
    privateSector: string[];
}

export interface StakeholderCategory {
    icon: JSX.Element;
    title: string;
    color: string;
    data: Stakeholder[];
}

export interface NuisanceTier {
    icon: JSX.Element;
    title: string;
    items: {
        title: string;
        problem?: string;
        tactic: string;
        example: string;
        solution: string;
    }[];
}

export interface StrategyPhase {
    icon: JSX.Element;
    title: string;
    points: string[];
}

export interface Scenario {
    icon: JSX.Element;
    title: string;
    color: string;
    trigger: string;
    result: string;
    consequence: string;
}

export interface BrazilOpportunity {
    icon: JSX.Element;
    title: string;
    points: string[];
}

export interface SectionLink {
    id: string;
    title: string;
}

export interface CountryDeepDive {
    name: string;
    flag: string;
    curtailmentLevel: string;
    mainCauses: {
        icon: JSX.Element;
        title: string;
        points: string[];
    };
    mitigationStrategies: {
        icon: JSX.Element;
        title: string;
        points: string[];
    };
}

export interface ContinentCurtailment {
  continent: string;
  curtailment2025: number;
  curtailment2030: number;
  demand2025: number;
  demand2030: number;
}

export interface CurtailmentByContinentData {
  id: string;
  title: string;
  description: string;
  chartData: ContinentCurtailment[];
}