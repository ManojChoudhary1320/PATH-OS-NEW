export type WorkspaceTab = 'overview' | 'discover' | 'roadmap' | 'learn';

export type AcademicStage =
  | 'Just Completed Class 10'
  | 'Class 11 / Intermediate Year 1'
  | 'Class 12 / Intermediate Year 2'
  | 'First-Year Undergraduate';

export interface InterestProfile {
  analyticalMath: number; // 0-100
  handsOnBuilding: number; // 0-100
  creativeDesign: number; // 0-100
  peopleAndImpact: number; // 0-100
}

export interface StudentProfile {
  id: string;
  name: string;
  age: number;
  city: string;
  avatarUrl: string;
  stage: AcademicStage;
  boardOrStream: string;
  favoriteSubjects: string[];
  weeklyHoursAvailable: number;
  careerGoalHeadline: string;
  personalNote: string;
  interests: InterestProfile;
  constraints: string;
}

export interface CareerPathway {
  id: string;
  title: string;
  streamRequired: string;
  fitReason: string;
  dayInLife: string;
  emergingDemand: string;
  subjectBridge: string;
  pivotSafety: string;
}

export interface DiscoveryResult {
  synthesis: string;
  recommendedStream: string;
  streamRationale: string;
  clarifyingQuestion: string;
  pathways: CareerPathway[];
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  timeframe: string;
  category: 'Academics' | 'Skill' | 'Project' | 'Opportunity';
  whyItMatters: string;
  deliverable: string;
  completed: boolean;
}

export interface RoadmapStage {
  id: string;
  stageTitle: string;
  horizon: string;
  summary: string;
  milestones: RoadmapMilestone[];
}

export interface AlternativePathway {
  title: string;
  description: string;
  entryRoute: string;
}

export interface CareerRoadmap {
  pathwayTitle: string;
  agentNote: string;
  stages: RoadmapStage[];
  alternativePathway: AlternativePathway;
}

export interface SkillGapItem {
  id: string;
  skill: string;
  currentLevel: number; // 0-100
  targetLevel: number; // 0-100
  whyNeeded: string;
  nextResource: string;
  resourceType: string;
  estimatedMinutes: number;
}

export interface MiniBuildProject {
  id: string;
  title: string;
  difficulty: string;
  linkedSkill: string;
  problemSolved: string;
  steps: string[];
  githubDeliverable: string;
  readmeOutline?: string;
  completed: boolean;
}

export interface OpportunityBrief {
  opportunityId: string;
  pitchTitle: string;
  problemStatement: string;
  proposedSolution: string;
  whyItFitsStudent: string;
  threeDayPrepPlan: string[];
}

export interface StreamComparison {
  streamA: string;
  streamB: string;
  comparisonSummary: string;
  streamAPros: string[];
  streamATradeoffs: string[];
  streamBPros: string[];
  streamBTradeoffs: string[];
  verdictForStudent: string;
}

export interface StudentOpportunity {
  id: string;
  title: string;
  kind: string;
  eligibility: string;
  deadlineLabel: string;
  whyGoodFit: string;
  prepChecklist: string;
  saved: boolean;
}

export interface WeeklyTask {
  id: string;
  day: string;
  block: 'Learning' | 'Project Build' | 'School Bridge' | 'Opportunity';
  title: string;
  durationMinutes: number;
  concreteOutput: string;
  completed: boolean;
}

export interface DecisionCheckpoint {
  id: string;
  prompt: string;
  optionA: string;
  optionB: string;
  selectedOption?: 'A' | 'B';
}

export interface WeeklyPlan {
  weekFocus: string;
  rationale: string;
  tasks: WeeklyTask[];
  decisionCheckpoint: DecisionCheckpoint;
}

export interface AgentSuggestedAction {
  type: 'none' | 'add_task' | 'add_milestone' | 'focus_skill';
  label: string;
  payloadTitle: string;
  payloadDetail: string;
  payloadBlock: 'Learning' | 'Project Build' | 'School Bridge' | 'Opportunity';
  applied?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'student' | 'agent';
  text: string;
  timestamp: string;
  suggestedAction?: AgentSuggestedAction;
}

export interface WeeklyCheckInResult {
  mentorFeedback: string;
  updatedPlan: WeeklyPlan;
}
