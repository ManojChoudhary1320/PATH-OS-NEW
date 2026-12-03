import {useState} from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Compass,
  RefreshCw,
} from 'lucide-react';
import type {
  CareerRoadmap,
  MiniBuildProject,
  SkillGapItem,
  StudentOpportunity,
  StudentProfile,
  WeeklyPlan,
  WorkspaceTab,
} from '../types/career';
import {HERO_BANNER_URL} from '../data/initialJourney';

interface OverviewStageProps {
  profile: StudentProfile;
  roadmap: CareerRoadmap;
  skillGaps: SkillGapItem[];
  projects: MiniBuildProject[];
  opportunities: StudentOpportunity[];
  weeklyPlan: WeeklyPlan;
  isRebalancingWeek: boolean;
  isSubmittingCheckIn: boolean;
  weekError: string | null;
  checkInError: string | null;
  onToggleWeeklyTask: (taskId: string) => void;
  onRebalanceWeek: (energyMode: string) => void;
  onSubmitCheckIn: (feeling: string, reflectionNote: string) => void;
  onSelectCheckpoint: (option: 'A' | 'B') => void;
  onNavigateTab: (tab: WorkspaceTab) => void;
}

const ENERGY_MODES = ['Balanced Week', 'Exam Prep Crunch', 'Weekend Project Sprint'];
const CHECKIN_FEELINGS = ['Energized', 'Steady Pace', 'Heavy School Load'];

export function OverviewStage({
  profile,
  roadmap,
  skillGaps,
  projects,
  opportunities,
  weeklyPlan,
  isRebalancingWeek,
  isSubmittingCheckIn,
  weekError,
  checkInError,
  onToggleWeeklyTask,
  onRebalanceWeek,
  onSubmitCheckIn,
  onSelectCheckpoint,
  onNavigateTab,
}: OverviewStageProps) {
  const [energyMode, setEnergyMode] = useState<string>('Balanced Week');
  const [checkInFeeling, setCheckInFeeling] = useState<string>('Steady Pace');
  const [reflectionNote, setReflectionNote] = useState<string>('');
  const [briefCopied, setBriefCopied] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [avatarImgError, setAvatarImgError] = useState(false);

  const allMilestones = roadmap.stages.flatMap((s) => s.milestones);
  const completedMilestones = allMilestones.filter((m) => m.completed).length;
  const completedWeeklyTasks = weeklyPlan.tasks.filter((t) => t.completed).length;
  const totalPlannedMinutes = weeklyPlan.tasks.reduce(
    (sum, t) => sum + t.durationMinutes,
    0,
  );
  const avgSkillMastery =
    skillGaps.length > 0
      ? Math.round(
          skillGaps.reduce((sum, s) => sum + s.currentLevel, 0) / skillGaps.length,
        )
      : 0;
  const activeBuildsCount = projects.filter((p) => !p.completed).length;

  const handleCopyBrief = async () => {
    const doneMilestonesList = allMilestones
      .filter((m) => m.completed)
      .map((m) => `- ${m.title} (${m.timeframe})`)
      .join('\n');
    const savedOpps = opportunities
      .filter((o) => o.saved)
      .map((o) => `- ${o.title} (${o.deadlineLabel})`)
      .join('\n');
    const skillsSummary = skillGaps
      .map((s) => `- ${s.skill}: ${s.currentLevel}% / ${s.targetLevel}%`)
      .join('\n');

    const markdown = [
      `# ${profile.name} — Career Readiness Brief`,
      `Stage: ${profile.stage} | City: ${profile.city}`,
      `Stream: ${profile.boardOrStream}`,
      `Active Career Goal: ${profile.careerGoalHeadline}`,
      '',
      '## Completed Milestones',
      doneMilestonesList || '- Starting Class 11 foundations',
      '',
      '## Skill Readiness',
      skillsSummary,
      '',
      '## Active Portfolio Projects',
      projects.map((p) => `- ${p.title} (${p.completed ? 'Completed' : 'In Progress'})`).join('\n'),
      '',
      '## Opportunities on Radar',
      savedOpps || '- None saved yet',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(markdown);
      setBriefCopied(true);
      setTimeout(() => setBriefCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionNote.trim() || isSubmittingCheckIn) return;
    onSubmitCheckIn(checkInFeeling, reflectionNote.trim());
    setReflectionNote('');
  };

  return (
    <div className="space-y-8">
      {/* Hero Split: Student Identity & Journey Anchor */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center">
                  {!avatarImgError ? (
                    <img
                      src={profile.avatarUrl}
                      alt={`${profile.name} portrait`}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-base font-semibold text-slate-700">
                      {profile.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    {profile.stage} · {profile.city}
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                    {profile.name}
                  </h1>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {profile.personalNote}
              </p>

              <div className="text-xs sm:text-sm text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-medium text-slate-800">Active Target:</span>
                <span>{profile.careerGoalHeadline}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.boardOrStream}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigateTab('discover')}
                className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                Refine Career Discovery
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('roadmap')}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                View 4-Stage Roadmap
              </button>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {briefCopied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    Brief Copied
                  </>
                ) : (
                  <>
                    <ClipboardCheck className="w-4 h-4 text-slate-500" />
                    Copy Career Brief
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200">
            {!heroImgError ? (
              <img
                src={HERO_BANNER_URL}
                alt="Architectural study desk and ascending career steps illustration"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-500 bg-gradient-to-br from-slate-100 to-slate-200">
                <Compass className="w-8 h-8 mb-2 text-blue-700" />
                <span className="text-sm font-medium">Career Compass Stage</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Journey Metrics Strip */}
      <section
        aria-label="Student progress metrics"
        className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
      >
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Roadmap Milestones</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {completedMilestones}/{allMilestones.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Class 11 to First Role</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">This Week&apos;s Plan</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {completedWeeklyTasks}/{weeklyPlan.tasks.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
            {(totalPlannedMinutes / 60).toFixed(1)}h of {profile.weeklyHoursAvailable}h budget
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Core Skill Readiness</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {avgSkillMastery}%
          </p>
          <p className="mt-1 text-xs text-slate-500">Across {skillGaps.length} foundational tracks</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Active Portfolio Builds</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {activeBuildsCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Linked to Class 11 skills</p>
        </div>
      </section>

      {/* Personalized Weekly Career Action Plan */}
      <section className="bg-white border border-slate-200 rounded-xl">
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-slate-900">
              Weekly Career Action Plan
            </h2>
            <p className="text-sm text-slate-600">{weeklyPlan.weekFocus}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Weekly workload mode"
              className="flex items-center p-1 bg-slate-100 rounded-lg"
            >
              {ENERGY_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setEnergyMode(mode)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    energyMode === mode
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={isRebalancingWeek}
              onClick={() => onRebalanceWeek(energyMode)}
              className="px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isRebalancingWeek ? 'animate-spin' : ''}`}
              />
              {isRebalancingWeek ? 'Rebalancing...' : 'Rebalance Week with AI'}
            </button>
          </div>
        </div>

        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 text-xs sm:text-sm text-slate-600">
          {weeklyPlan.rationale}
        </div>

        {weekError && (
          <div className="px-6 py-3 bg-red-50 border-b border-red-200 text-sm text-red-700">
            {weekError}
          </div>
        )}

        <div className="divide-y divide-slate-200">
          {weeklyPlan.tasks.map((task) => (
            <div
              key={task.id}
              className="px-6 py-4 flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors"
            >
              <button
                type="button"
                onClick={() => onToggleWeeklyTask(task.id)}
                className="flex items-start gap-3.5 text-left min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                <span className="mt-0.5 shrink-0 text-slate-400">
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 hover:text-blue-600" />
                  )}
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2">
                    <span className="font-medium text-slate-700">{task.day}</span>
                    <span aria-hidden="true">·</span>
                    <span>{task.block}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {task.durationMinutes} min
                    </span>
                  </div>
                  <p
                    className={`text-sm font-medium ${
                      task.completed ? 'line-through text-slate-400' : 'text-slate-900'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    Output: {task.concreteOutput}
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Decision Checkpoint inside Weekly Plan */}
        <div className="p-6 bg-slate-50/80 border-t border-slate-200 rounded-b-xl">
          <div className="space-y-3">
            <div className="text-xs font-semibold text-amber-700">
              Decision Checkpoint · You stay in control
            </div>
            <p className="text-sm font-medium text-slate-900">
              {weeklyPlan.decisionCheckpoint.prompt}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(['A', 'B'] as const).map((choice) => {
                const label =
                  choice === 'A'
                    ? weeklyPlan.decisionCheckpoint.optionA
                    : weeklyPlan.decisionCheckpoint.optionB;
                const isSelected =
                  weeklyPlan.decisionCheckpoint.selectedOption === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => onSelectCheckpoint(choice)}
                    className={`p-3.5 text-left rounded-lg border text-sm transition-colors ${
                      isSelected
                        ? 'bg-blue-50 border-blue-600 text-slate-900 font-medium'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span className="block text-xs font-mono text-slate-500 mb-1">
                      Option {choice} {isSelected ? '· Selected' : ''}
                    </span>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Adaptive Weekly Reflection & Check-In */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-900">
            Weekly Reflection &amp; Adaptive Check-In
          </h2>
          <p className="text-sm text-slate-500">
            Tell your Career Agent what clicked or felt heavy this week so next week&apos;s plan
            adapts around real life.
          </p>
        </div>

        <form onSubmit={handleCheckInSubmit} className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-600 mr-1">
              How did this week feel?
            </span>
            {CHECKIN_FEELINGS.map((feeling) => (
              <button
                key={feeling}
                type="button"
                onClick={() => setCheckInFeeling(feeling)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  checkInFeeling === feeling
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {feeling}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={reflectionNote}
              onChange={(e) => setReflectionNote(e.target.value)}
              placeholder="e.g., Vectors clicked, but I got stuck on Python loops and have a physics quiz Tuesday..."
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSubmittingCheckIn || !reflectionNote.trim()}
              className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {isSubmittingCheckIn
                ? 'Adapting Next Week...'
                : 'Submit Check-In'}
            </button>
          </div>

          {checkInError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {checkInError}
            </div>
          )}
        </form>
      </section>
    </div>
  );
}
