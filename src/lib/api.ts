import type {
  CareerRoadmap,
  ChatMessage,
  DiscoveryResult,
  MiniBuildProject,
  OpportunityBrief,
  SkillGapItem,
  StreamComparison,
  StudentOpportunity,
  StudentProfile,
  WeeklyCheckInResult,
  WeeklyPlan,
} from '../types/career';

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body),
  });
  const data = (await response.json()) as T & {error?: string};
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function runCareerDiscovery(profile: StudentProfile): Promise<DiscoveryResult> {
  return postJson<DiscoveryResult>('/api/discover-careers', {profile});
}

export async function compareStreams(
  profile: StudentProfile,
  streamA: string,
  streamB: string,
): Promise<StreamComparison> {
  return postJson<StreamComparison>('/api/compare-streams', {
    profile,
    streamA,
    streamB,
  });
}

export async function adaptCareerRoadmap(
  profile: StudentProfile,
  currentRoadmap: CareerRoadmap,
  adaptationPrompt: string,
): Promise<CareerRoadmap> {
  return postJson<CareerRoadmap>('/api/roadmap-adapt', {
    profile,
    currentRoadmap,
    adaptationPrompt,
  });
}

export async function generateWeeklyPlan(
  profile: StudentProfile,
  roadmap: CareerRoadmap,
  skillGaps: SkillGapItem[],
  energyMode: string,
): Promise<WeeklyPlan> {
  return postJson<WeeklyPlan>('/api/weekly-plan', {
    profile,
    roadmap,
    skillGaps,
    energyMode,
  });
}

export async function submitWeeklyCheckIn(
  profile: StudentProfile,
  roadmap: CareerRoadmap,
  skillGaps: SkillGapItem[],
  weeklyPlan: WeeklyPlan,
  feeling: string,
  reflectionNote: string,
): Promise<WeeklyCheckInResult> {
  return postJson<WeeklyCheckInResult>('/api/weekly-checkin', {
    profile,
    roadmap,
    skillGaps,
    weeklyPlan,
    feeling,
    reflectionNote,
  });
}

export async function generateProjectBlueprint(
  profile: StudentProfile,
  skillGaps: SkillGapItem[],
  ideaPrompt: string,
): Promise<MiniBuildProject> {
  return postJson<MiniBuildProject>('/api/project-plan', {
    profile,
    skillGaps,
    ideaPrompt,
  });
}

export async function generateOpportunityBrief(
  profile: StudentProfile,
  opportunity: StudentOpportunity,
  projects: MiniBuildProject[],
): Promise<OpportunityBrief> {
  return postJson<OpportunityBrief>('/api/opportunity-brief', {
    profile,
    opportunity,
    projects,
  });
}

export async function sendAgentChat(
  studentState: Record<string, unknown>,
  history: ChatMessage[],
  message: string,
): Promise<{reply: string; suggestedAction: ChatMessage['suggestedAction']}> {
  return postJson('/api/agent-chat', {
    studentState,
    history: history.slice(-8).map((m) => ({role: m.role, text: m.text})),
    message,
  });
}
