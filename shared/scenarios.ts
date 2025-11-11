export interface DynamicQuestion {
  id: string;
  prompt: string;
  type: "choice";
  options: string[];
}

export interface ScenarioOption {
  id: string;
  text: string;
  health: number;
  legal: number;
  social: number;
  branchTags: string[];
  consequenceText: string;
}

export interface Scenario {
  id: string;
  title: string;
  text: string;
  image?: string;
  dynamicQuestions?: DynamicQuestion[];
  options: ScenarioOption[];
  conditionalTags?: string[];
}

export interface UserChoice {
  scenarioId: string;
  scenarioTitle: string;
  selectedOptionId: string;
  selectedOptionText: string;
  selectedAnswers?: Record<string, string>;
  health: number;
  legal: number;
  social: number;
}

export interface UserProfile {
  name: string;
  tags: string[];
  totalHealth: number;
  totalLegal: number;
  totalSocial: number;
  choices: UserChoice[];
}
