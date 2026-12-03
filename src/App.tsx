import {useEffect, useState} from 'react';
import {TopNav} from './components/TopNav';
import {OverviewStage} from './components/OverviewStage';
import {DiscoverStage} from './components/DiscoverStage';
import {RoadmapStage} from './components/RoadmapStage';
import {LearnBuildStage} from './components/LearnBuildStage';
import {AgentCompanionRail} from './components/AgentCompanionRail';
import {ProfileModal} from './components/ProfileModal';
import {
  INITIAL_CHAT,
  INITIAL_DISCOVERY,
  INITIAL_OPPORTUNITIES,
  INITIAL_PROJECTS,
  INITIAL_ROADMAP,
  INITIAL_SKILL_GAPS,
  INITIAL_STUDENT_PROFILE,
  INITIAL_WEEKLY_PLAN,
} from './data/initialJourney';
import {
  adaptCareerRoadmap,
  compareStreams,
  generateOpportunityBrief,
  generateProjectBlueprint,
  generateWeeklyPlan,
  runCareerDiscovery,
  sendAgentChat,
  submitWeeklyCheckIn,
} from './lib/api';
import type {
  AgentSuggestedAction,
  CareerPathway,
  CareerRoadmap,
  ChatMessage,
  DiscoveryResult,
  MiniBuildProject,
  OpportunityBrief,
  SkillGapItem,
  StreamComparison,
  StudentOpportunity,
  StudentProfile,
  WeeklyPlan,
  WorkspaceTab,
} from './types/career';

const STORAGE_KEY = 'pathcraft_career_os_v1';

interface SavedState {
  profile: StudentProfile;
  discovery: DiscoveryResult;
  roadmap: CareerRoadmap;
  skillGaps: SkillGapItem[];
  projects: MiniBuildProject[];
  opportunities: StudentOpportunity[];
  weeklyPlan: WeeklyPlan;
  messages: ChatMessage[];
}

function loadSavedState(): SavedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedState;
  } catch {
    return null;
  }
}

export default function App() {
  const saved = loadSavedState();

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');
  const [profile, setProfile] = useState<StudentProfile>(
    saved?.profile ?? INITIAL_STUDENT_PROFILE,
  );
  const [discovery, setDiscovery] = useState<DiscoveryResult>(
    saved?.discovery ?? INITIAL_DISCOVERY,
  );
  const [streamComparison, setStreamComparison] =
    useState<StreamComparison | null>(null);
  const [roadmap, setRoadmap] = useState<CareerRoadmap>(
    saved?.roadmap ?? INITIAL_ROADMAP,
  );
  const [skillGaps, setSkillGaps] = useState<SkillGapItem[]>(
    saved?.skillGaps ?? INITIAL_SKILL_GAPS,
  );
  const [projects, setProjects] = useState<MiniBuildProject[]>(
    saved?.projects ?? INITIAL_PROJECTS,
  );
  const [opportunities, setOpportunities] = useState<StudentOpportunity[]>(
    saved?.opportunities ?? INITIAL_OPPORTUNITIES,
  );
  const [opportunityBriefs, setOpportunityBriefs] = useState<
    Record<string, OpportunityBrief>
  >({});
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>(
    saved?.weeklyPlan ?? INITIAL_WEEKLY_PLAN,
  );
  const [messages, setMessages] = useState<ChatMessage[]>(
    saved?.messages ?? INITIAL_CHAT,
  );

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Loading & Error states
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [discoveryError, setDiscoveryError] = useState<string | null>(null);

  const [isComparingStreams, setIsComparingStreams] = useState(false);
  const [compareError, setCompareError] = useState<string | null>(null);

  const [isAdaptingRoadmap, setIsAdaptingRoadmap] = useState(false);
  const [roadmapError, setRoadmapError] = useState<string | null>(null);

  const [isRebalancingWeek, setIsRebalancingWeek] = useState(false);
  const [weekError, setWeekError] = useState<string | null>(null);

  const [isSubmittingCheckIn, setIsSubmittingCheckIn] = useState(false);
  const [checkInError, setCheckInError] = useState<string | null>(null);

  const [isGeneratingProject, setIsGeneratingProject] = useState(false);
  const [projectError, setProjectError] = useState<string | null>(null);

  const [draftingOpportunityId, setDraftingOpportunityId] = useState<
    string | null
  >(null);
  const [opportunityError, setOpportunityError] = useState<string | null>(null);

  const [isAgentThinking, setIsAgentThinking] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: SavedState = {
        profile,
        discovery,
        roadmap,
        skillGaps,
        projects,
        opportunities,
        weeklyPlan,
        messages,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [
    profile,
    discovery,
    roadmap,
    skillGaps,
    projects,
    opportunities,
    weeklyPlan,
    messages,
  ]);

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProfile(INITIAL_STUDENT_PROFILE);
    setDiscovery(INITIAL_DISCOVERY);
    setStreamComparison(null);
    setRoadmap(INITIAL_ROADMAP);
    setSkillGaps(INITIAL_SKILL_GAPS);
    setProjects(INITIAL_PROJECTS);
    setOpportunities(INITIAL_OPPORTUNITIES);
    setOpportunityBriefs({});
    setWeeklyPlan(INITIAL_WEEKLY_PLAN);
    setMessages(INITIAL_CHAT);
    setDiscoveryError(null);
    setCompareError(null);
    setRoadmapError(null);
    setWeekError(null);
    setCheckInError(null);
    setProjectError(null);
    setOpportunityError(null);
    setChatError(null);
    setActiveTab('overview');
  };

  // Block 1 handler: AI Career Discovery
  const handleRunDiscovery = async (updatedProfile: StudentProfile) => {
    setProfile(updatedProfile);
    setIsDiscovering(true);
    setDiscoveryError(null);
    try {
      const result = await runCareerDiscovery(updatedProfile);
      setDiscovery(result);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          role: 'agent',
          timestamp: 'Just now',
          text: `I updated your stream analysis based on your latest inputs: ${result.recommendedStream} keeps your strongest options open. ${result.clarifyingQuestion}`,
        },
      ]);
    } catch (err) {
      setDiscoveryError(
        err instanceof Error ? err.message : 'Unable to run AI discovery.',
      );
    } finally {
      setIsDiscovering(false);
    }
  };

  const handleCompareStreams = async (streamA: string, streamB: string) => {
    setIsComparingStreams(true);
    setCompareError(null);
    try {
      const result = await compareStreams(profile, streamA, streamB);
      setStreamComparison(result);
    } catch (err) {
      setCompareError(
        err instanceof Error ? err.message : 'Unable to compare streams.',
      );
    } finally {
      setIsComparingStreams(false);
    }
  };

  // Connect Block 1 -> Block 2
  const handleSelectPathway = async (
    pathway: CareerPathway,
    recommendedStream: string,
  ) => {
    const updatedProfile: StudentProfile = {
      ...profile,
      careerGoalHeadline: pathway.title,
      boardOrStream: recommendedStream,
    };
    setProfile(updatedProfile);
    setActiveTab('roadmap');
    await handleAdaptRoadmap(
      `Switch active career goal to "${pathway.title}" (${pathway.streamRequired}). Align milestones from ${updatedProfile.stage} to first industry role.`,
      updatedProfile,
    );
  };

  // Block 2 handler: AI Roadmap Adaptation
  const handleAdaptRoadmap = async (
    instruction: string,
    overrideProfile?: StudentProfile,
  ) => {
    setIsAdaptingRoadmap(true);
    setRoadmapError(null);
    try {
      const updated = await adaptCareerRoadmap(
        overrideProfile ?? profile,
        roadmap,
        instruction,
      );
      setRoadmap(updated);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          role: 'agent',
          timestamp: 'Just now',
          text: `Roadmap updated for ${updated.pathwayTitle}: ${updated.agentNote}`,
        },
      ]);
    } catch (err) {
      setRoadmapError(
        err instanceof Error ? err.message : 'Unable to adapt roadmap.',
      );
    } finally {
      setIsAdaptingRoadmap(false);
    }
  };

  const handleToggleMilestone = (stageId: string, milestoneId: string) => {
    setRoadmap((prev) => ({
      ...prev,
      stages: prev.stages.map((stage) =>
        stage.id === stageId
          ? {
              ...stage,
              milestones: stage.milestones.map((m) =>
                m.id === milestoneId ? {...m, completed: !m.completed} : m,
              ),
            }
          : stage,
      ),
    }));
  };

  // Block 8 handler: Weekly Plan Rebalance & Reflection Check-In
  const handleRebalanceWeek = async (energyMode: string) => {
    setIsRebalancingWeek(true);
    setWeekError(null);
    try {
      const updatedPlan = await generateWeeklyPlan(
        profile,
        roadmap,
        skillGaps,
        energyMode,
      );
      setWeeklyPlan(updatedPlan);
    } catch (err) {
      setWeekError(
        err instanceof Error ? err.message : 'Unable to rebalance weekly plan.',
      );
    } finally {
      setIsRebalancingWeek(false);
    }
  };

  const handleSubmitCheckIn = async (
    feeling: string,
    reflectionNote: string,
  ) => {
    setIsSubmittingCheckIn(true);
    setCheckInError(null);
    try {
      const result = await submitWeeklyCheckIn(
        profile,
        roadmap,
        skillGaps,
        weeklyPlan,
        feeling,
        reflectionNote,
      );
      setWeeklyPlan(result.updatedPlan);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          role: 'student',
          timestamp: 'Just now',
          text: `Weekly check-in (${feeling}): ${reflectionNote}`,
        },
        {
          id: `msg-${Date.now() + 1}`,
          role: 'agent',
          timestamp: 'Just now',
          text: result.mentorFeedback,
        },
      ]);
    } catch (err) {
      setCheckInError(
        err instanceof Error ? err.message : 'Unable to submit weekly check-in.',
      );
    } finally {
      setIsSubmittingCheckIn(false);
    }
  };

  const handleToggleWeeklyTask = (taskId: string) => {
    setWeeklyPlan((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === taskId ? {...task, completed: !task.completed} : task,
      ),
    }));
  };

  const handleSelectCheckpoint = (option: 'A' | 'B') => {
    setWeeklyPlan((prev) => ({
      ...prev,
      decisionCheckpoint: {
        ...prev.decisionCheckpoint,
        selectedOption: option,
      },
    }));
    const chosenText =
      option === 'A'
        ? weeklyPlan.decisionCheckpoint.optionA
        : weeklyPlan.decisionCheckpoint.optionB;
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        role: 'agent',
        timestamp: 'Just now',
        text: `Locked your choice: "${chosenText}". I will respect this balance when scheduling your upcoming weeks.`,
      },
    ]);
  };

  // Block 3 & 4/5 handlers
  const handleLogSkillPractice = (skillId: string) => {
    setSkillGaps((prev) =>
      prev.map((s) =>
        s.id === skillId
          ? {...s, currentLevel: Math.min(100, s.currentLevel + 10)}
          : s,
      ),
    );
  };

  const handleAddSkillToWeek = (skill: SkillGapItem) => {
    const newTaskId = `wt-${Date.now()}`;
    setWeeklyPlan((prev) => ({
      ...prev,
      tasks: [
        ...prev.tasks,
        {
          id: newTaskId,
          day: 'Friday',
          block: 'Learning',
          title: `Practice ${skill.skill}: ${skill.nextResource}`,
          durationMinutes: skill.estimatedMinutes,
          concreteOutput: `Complete 1 focused sprint (${skill.resourceType})`,
          completed: false,
        },
      ],
    }));
    setActiveTab('overview');
  };

  const handleGenerateProject = async (ideaPrompt: string) => {
    setIsGeneratingProject(true);
    setProjectError(null);
    try {
      const project = await generateProjectBlueprint(
        profile,
        skillGaps,
        ideaPrompt,
      );
      setProjects((prev) => [{...project, id: `proj-${Date.now()}`}, ...prev]);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          role: 'agent',
          timestamp: 'Just now',
          text: `Created a weekend build blueprint for "${project.title}" linked to ${project.linkedSkill}. You can schedule its first step right into your weekly plan.`,
        },
      ]);
    } catch (err) {
      setProjectError(
        err instanceof Error
          ? err.message
          : 'Unable to generate project blueprint.',
      );
    } finally {
      setIsGeneratingProject(false);
    }
  };

  const handleAddProjectToWeek = (project: MiniBuildProject) => {
    const firstStep = project.steps[0] || `Start building ${project.title}`;
    setWeeklyPlan((prev) => ({
      ...prev,
      tasks: [
        ...prev.tasks,
        {
          id: `wt-${Date.now()}`,
          day: 'Saturday',
          block: 'Project Build',
          title: `${project.title}: ${firstStep}`,
          durationMinutes: 60,
          concreteOutput: project.githubDeliverable,
          completed: false,
        },
      ],
    }));
    setActiveTab('overview');
  };

  const handleToggleProjectComplete = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? {...p, completed: !p.completed} : p,
      ),
    );
  };

  const handleToggleOpportunitySaved = (oppId: string) => {
    setOpportunities((prev) =>
      prev.map((o) => (o.id === oppId ? {...o, saved: !o.saved} : o)),
    );
  };

  const handleDraftOpportunityBrief = async (opp: StudentOpportunity) => {
    setDraftingOpportunityId(opp.id);
    setOpportunityError(null);
    try {
      const brief = await generateOpportunityBrief(profile, opp, projects);
      setOpportunityBriefs((prev) => ({...prev, [opp.id]: brief}));
    } catch (err) {
      setOpportunityError(
        err instanceof Error
          ? err.message
          : 'Unable to draft opportunity brief.',
      );
    } finally {
      setDraftingOpportunityId(null);
    }
  };

  // Block 8 Agent Chat & Action Execution
  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'student',
      text,
      timestamp: 'Just now',
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setIsAgentThinking(true);
    setChatError(null);

    try {
      const studentState = {
        profile,
        activeGoal: roadmap.pathwayTitle,
        upcomingMilestones: roadmap.stages
          .flatMap((s) => s.milestones)
          .filter((m) => !m.completed)
          .slice(0, 4)
          .map((m) => m.title),
        skillGaps: skillGaps.map((s) => ({
          skill: s.skill,
          current: s.currentLevel,
          target: s.targetLevel,
        })),
        weeklyTasks: weeklyPlan.tasks.map((t) => ({
          title: t.title,
          completed: t.completed,
        })),
        savedOpportunities: opportunities
          .filter((o) => o.saved)
          .map((o) => o.title),
      };

      const res = await sendAgentChat(studentState, nextHistory, text);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now() + 1}`,
          role: 'agent',
          text: res.reply,
          timestamp: 'Just now',
          suggestedAction: res.suggestedAction,
        },
      ]);
    } catch (err) {
      setChatError(
        err instanceof Error ? err.message : 'Unable to reach Career Agent.',
      );
    } finally {
      setIsAgentThinking(false);
    }
  };

  const handleApplySuggestedAction = (
    messageId: string,
    action: AgentSuggestedAction,
  ) => {
    if (action.type === 'add_task') {
      setWeeklyPlan((prev) => ({
        ...prev,
        tasks: [
          ...prev.tasks,
          {
            id: `wt-${Date.now()}`,
            day: 'Tuesday',
            block: action.payloadBlock || 'Learning',
            title: action.payloadTitle,
            durationMinutes: 40,
            concreteOutput: action.payloadDetail,
            completed: false,
          },
        ],
      }));
    } else if (action.type === 'add_milestone') {
      setRoadmap((prev) => ({
        ...prev,
        stages: prev.stages.map((stage, idx) =>
          idx === 0
            ? {
                ...stage,
                milestones: [
                  ...stage.milestones,
                  {
                    id: `m-${Date.now()}`,
                    title: action.payloadTitle,
                    timeframe: 'Next 4 Weeks',
                    category: 'Skill',
                    whyItMatters: action.payloadDetail,
                    deliverable: action.payloadDetail,
                    completed: false,
                  },
                ],
              }
            : stage,
        ),
      }));
    } else if (action.type === 'focus_skill') {
      setSkillGaps((prev) => [
        {
          id: `sk-${Date.now()}`,
          skill: action.payloadTitle,
          currentLevel: 25,
          targetLevel: 75,
          whyNeeded: action.payloadDetail,
          nextResource: action.payloadDetail,
          resourceType: 'Agent Recommended Track',
          estimatedMinutes: 35,
        },
        ...prev,
      ]);
    }

    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId && m.suggestedAction
          ? {...m, suggestedAction: {...m.suggestedAction, applied: true}}
          : m,
      ),
    );
  };

  const handleSaveProfile = async (
    updated: StudentProfile,
    runAiDiscovery: boolean,
  ) => {
    setProfile(updated);
    if (runAiDiscovery) {
      setActiveTab('discover');
      await handleRunDiscovery(updated);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-slate-900">
      <TopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenProfile={() => setIsProfileModalOpen(true)}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Primary Career OS Stage */}
          <div className="w-full lg:flex-1 min-w-0">
            {activeTab === 'overview' && (
              <OverviewStage
                profile={profile}
                roadmap={roadmap}
                skillGaps={skillGaps}
                projects={projects}
                opportunities={opportunities}
                weeklyPlan={weeklyPlan}
                isRebalancingWeek={isRebalancingWeek}
                isSubmittingCheckIn={isSubmittingCheckIn}
                weekError={weekError}
                checkInError={checkInError}
                onToggleWeeklyTask={handleToggleWeeklyTask}
                onRebalanceWeek={handleRebalanceWeek}
                onSubmitCheckIn={handleSubmitCheckIn}
                onSelectCheckpoint={handleSelectCheckpoint}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'discover' && (
              <DiscoverStage
                profile={profile}
                discovery={discovery}
                streamComparison={streamComparison}
                isDiscovering={isDiscovering}
                isComparingStreams={isComparingStreams}
                discoveryError={discoveryError}
                compareError={compareError}
                onRunDiscovery={handleRunDiscovery}
                onCompareStreams={handleCompareStreams}
                onSelectPathway={handleSelectPathway}
              />
            )}

            {activeTab === 'roadmap' && (
              <RoadmapStage
                roadmap={roadmap}
                isAdapting={isAdaptingRoadmap}
                roadmapError={roadmapError}
                onToggleMilestone={handleToggleMilestone}
                onAdaptRoadmap={(instruction) =>
                  handleAdaptRoadmap(instruction)
                }
              />
            )}

            {activeTab === 'learn' && (
              <LearnBuildStage
                skillGaps={skillGaps}
                projects={projects}
                opportunities={opportunities}
                opportunityBriefs={opportunityBriefs}
                isGeneratingProject={isGeneratingProject}
                projectError={projectError}
                draftingOpportunityId={draftingOpportunityId}
                opportunityError={opportunityError}
                onLogSkillPractice={handleLogSkillPractice}
                onAddSkillToWeek={handleAddSkillToWeek}
                onGenerateProject={handleGenerateProject}
                onAddProjectToWeek={handleAddProjectToWeek}
                onToggleProjectComplete={handleToggleProjectComplete}
                onToggleOpportunitySaved={handleToggleOpportunitySaved}
                onDraftOpportunityBrief={handleDraftOpportunityBrief}
              />
            )}
          </div>

          {/* Persistent Block 8: Personal AI Career Agent */}
          <div className="w-full lg:w-[390px] xl:w-[420px] shrink-0">
            <AgentCompanionRail
              profile={profile}
              roadmap={roadmap}
              weeklyPlan={weeklyPlan}
              skillGaps={skillGaps}
              messages={messages}
              isThinking={isAgentThinking}
              chatError={chatError}
              onSendMessage={handleSendMessage}
              onApplyAction={handleApplySuggestedAction}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Pathcraft Personal Career Companion</span>
          <span>Post-Class 10 Discovery · Roadmaps · Weekly Action Plans</span>
        </div>
      </footer>

      {isProfileModalOpen && (
        <ProfileModal
          profile={profile}
          onClose={() => setIsProfileModalOpen(false)}
          onSaveProfile={handleSaveProfile}
          onResetDemo={handleResetDemo}
        />
      )}
    </div>
  );
}
