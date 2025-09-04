
export enum Domain {
  UNOC = "UNOC",
  IPNOC = "IPNOC",
}

export interface UseCaseInput {
  name: string;
  description: string;
  domain: Domain;
}

interface CapabilityLink {
  capability: string;
  justification: string;
}

interface QuestionLink {
  question: string;
  justification: string;
}

interface ScoreDetails {
  score: number;
  justification: string;
}

export interface AOMMAnalysisResult {
  use_case_name: string;
  domain: string;
  l1_linked_capabilities: CapabilityLink[];
  l2_linked_capabilities: CapabilityLink[];
  linked_questions: QuestionLink[];
  maturity_score: ScoreDetails;
}
