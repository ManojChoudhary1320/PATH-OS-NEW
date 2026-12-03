import {useState} from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  FileText,
  Hammer,
  Plus,
} from 'lucide-react';
import type {
  MiniBuildProject,
  OpportunityBrief,
  SkillGapItem,
  StudentOpportunity,
} from '../types/career';

interface LearnBuildStageProps {
  skillGaps: SkillGapItem[];
  projects: MiniBuildProject[];
  opportunities: StudentOpportunity[];
  opportunityBriefs: Record<string, OpportunityBrief>;
  isGeneratingProject: boolean;
  projectError: string | null;
  draftingOpportunityId: string | null;
  opportunityError: string | null;
  onLogSkillPractice: (skillId: string) => void;
  onAddSkillToWeek: (skill: SkillGapItem) => void;
  onGenerateProject: (ideaPrompt: string) => void;
  onAddProjectToWeek: (project: MiniBuildProject) => void;
  onToggleProjectComplete: (projectId: string) => void;
  onToggleOpportunitySaved: (oppId: string) => void;
  onDraftOpportunityBrief: (opp: StudentOpportunity) => void;
}

const IDEA_PRESETS = [
  'Monsoon water-level sensor alert for local streets',
  'Physics projectile simulator in Python with clean graphs',
  'Low-cost automated plant moisture tracker for home balcony',
];

export function LearnBuildStage({
  skillGaps,
  projects,
  opportunities,
  opportunityBriefs,
  isGeneratingProject,
  projectError,
  draftingOpportunityId,
  opportunityError,
  onLogSkillPractice,
  onAddSkillToWeek,
  onGenerateProject,
  onAddProjectToWeek,
  onToggleProjectComplete,
  onToggleOpportunitySaved,
  onDraftOpportunityBrief,
}: LearnBuildStageProps) {
  const [projectPrompt, setProjectPrompt] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCreateProject = () => {
    if (!projectPrompt.trim() || isGeneratingProject) return;
    onGenerateProject(projectPrompt.trim());
    setProjectPrompt('');
  };

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-2">
        <p className="text-xs font-medium text-slate-500">
          Blocks 3, 4 &amp; 5 · What Should I Learn, Build &amp; Join?
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
          Skill Gaps, AI Project Planner &amp; Student Opportunities
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          Every 30-minute practice sprint here feeds a tangible portfolio build and prepares you
          for real Class 10–12 national competitions.
        </p>
      </section>

      {/* Skill-Gap Tracker Table/List */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">
            Core Skill-Gap Tracker
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Log completed study sessions to update your Career Agent&apos;s readiness context.
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {skillGaps.map((item) => {
            const gapRemaining = Math.max(0, item.targetLevel - item.currentLevel);
            const statusText =
              gapRemaining === 0
                ? 'Target Met'
                : gapRemaining <= 20
                  ? 'On Track'
                  : 'Priority Focus';

            return (
              <div
                key={item.id}
                className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2">
                    <span
                      className={`font-medium ${
                        gapRemaining === 0
                          ? 'text-emerald-700'
                          : gapRemaining <= 20
                            ? 'text-blue-700'
                            : 'text-amber-700'
                      }`}
                    >
                      {statusText}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.resourceType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {item.estimatedMinutes} min next step
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-slate-900">
                    {item.skill}
                  </h3>
                  <p className="text-sm text-slate-600">{item.whyNeeded}</p>
                  <p className="text-xs text-slate-500">
                    Recommended Next Resource: {item.nextResource}
                  </p>

                  {/* Mastery Bar */}
                  <div className="pt-1 max-w-md space-y-1">
                    <div className="flex justify-between text-xs font-mono tabular-nums text-slate-600">
                      <span>Current: {item.currentLevel}%</span>
                      <span>Target: {item.targetLevel}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden relative">
                      <div
                        className="h-full bg-slate-300 absolute top-0 left-0 rounded-full"
                        style={{width: `${item.targetLevel}%`}}
                      />
                      <div
                        className="h-full bg-blue-700 relative rounded-full transition-all duration-200"
                        style={{width: `${item.currentLevel}%`}}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onLogSkillPractice(item.id)}
                    disabled={item.currentLevel >= 100}
                    className="px-3.5 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    +10% Log Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddSkillToWeek(item)}
                    className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Week
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI-Assisted Project Blueprints */}
      <section className="space-y-4">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-start gap-3">
            <Hammer className="w-5 h-5 text-blue-700 mt-0.5 shrink-0" />
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-slate-900">
                AI-Assisted Project Planner
              </h2>
              <p className="text-sm text-slate-500">
                Describe any everyday problem or curiosity. Pathcraft turns it into a realistic
                weekend build with GitHub deliverables.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={projectPrompt}
              onChange={(e) => setProjectPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreateProject();
              }}
              placeholder="e.g., Build a solar study lamp timer using Python or Arduino..."
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
            />
            <button
              type="button"
              disabled={isGeneratingProject || !projectPrompt.trim()}
              onClick={handleCreateProject}
              className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {isGeneratingProject ? 'Designing Blueprint...' : 'Generate Project Blueprint'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {IDEA_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                disabled={isGeneratingProject}
                onClick={() => onGenerateProject(preset)}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 hover:text-slate-900 rounded-md transition-colors text-left"
              >
                {preset}
              </button>
            ))}
          </div>

          {projectError && (
            <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {projectError}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {projects.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">
                      {project.difficulty} · {project.linkedSkill}
                    </p>
                    <h3 className="text-base font-semibold text-slate-900">
                      {project.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleProjectComplete(project.id)}
                    aria-label={`Mark ${project.title} as ${
                      project.completed ? 'in progress' : 'completed'
                    }`}
                    className="shrink-0 text-slate-400 hover:text-blue-700"
                  >
                    {project.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {project.problemSolved}
                </p>

                <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-decimal list-inside pt-1">
                  {project.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>

                {project.readmeOutline && (
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-600">
                        GitHub README Starter
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyText(`readme-${project.id}`, project.readmeOutline ?? '')
                        }
                        className="text-xs text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
                      >
                        {copiedId === `readme-${project.id}` ? (
                          <>
                            <Check className="w-3 h-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs font-mono text-slate-700 whitespace-pre-wrap leading-relaxed">
                      {project.readmeOutline}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-500 truncate max-w-[260px]">
                  Deliverable: {project.githubDeliverable}
                </span>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onAddProjectToWeek(project)}
                    className="text-blue-700 hover:text-blue-800 font-medium inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Schedule Step
                  </button>
                  <span
                    className={`font-medium ${
                      project.completed ? 'text-emerald-700' : 'text-slate-600'
                    }`}
                  >
                    {project.completed ? 'Completed' : 'In Progress'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Curated Student Opportunities + AI Pitch Brief Drafter */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">
            Student Buildathons, Grants &amp; Exhibitions
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Matched to Class 10–12 eligibility. Draft a grounded competition abstract from your
            actual builds in one click.
          </p>
        </div>

        {opportunityError && (
          <div className="px-6 py-3 bg-red-50 border-b border-red-200 text-sm text-red-700">
            {opportunityError}
          </div>
        )}

        <div className="divide-y divide-slate-200">
          {opportunities.map((opp) => {
            const brief = opportunityBriefs[opp.id];
            const isDrafting = draftingOpportunityId === opp.id;

            return (
              <div key={opp.id} className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <p className="text-xs text-slate-500">
                      {opp.kind} · {opp.deadlineLabel}
                    </p>
                    <h3 className="text-base font-semibold text-slate-900">
                      {opp.title}
                    </h3>
                    <p className="text-xs text-slate-600">
                      Eligibility: {opp.eligibility}
                    </p>
                    <p className="text-sm text-slate-700 pt-1">{opp.whyGoodFit}</p>
                    <p className="text-xs text-slate-500">
                      Prep Checklist: {opp.prepChecklist}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-stretch sm:items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleOpportunitySaved(opp.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 ${
                        opp.saved
                          ? 'bg-blue-50 border-blue-200 text-blue-700'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {opp.saved ? 'On Radar' : 'Save to Radar'}
                    </button>

                    <button
                      type="button"
                      disabled={isDrafting}
                      onClick={() => onDraftOpportunityBrief(opp)}
                      className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {isDrafting ? 'Drafting Brief...' : 'Draft Pitch Brief'}
                    </button>
                  </div>
                </div>

                {brief && (
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-blue-700">
                          Generated Submission Draft
                        </p>
                        <h4 className="text-base font-semibold text-slate-900">
                          {brief.pitchTitle}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyText(
                            `brief-${opp.id}`,
                            `${brief.pitchTitle}\n\nProblem: ${brief.problemStatement}\n\nSolution: ${brief.proposedSolution}\n\nWhy It Fits: ${brief.whyItFitsStudent}`,
                          )
                        }
                        className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md inline-flex items-center gap-1 shrink-0"
                      >
                        {copiedId === `brief-${opp.id}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Abstract
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-slate-700">
                      <span className="font-medium text-slate-900">Problem: </span>
                      {brief.problemStatement}
                    </p>
                    <p className="text-slate-700">
                      <span className="font-medium text-slate-900">Proposed Build: </span>
                      {brief.proposedSolution}
                    </p>
                    <p className="text-slate-600 text-xs">{brief.whyItFitsStudent}</p>

                    <div className="pt-2 border-t border-slate-200">
                      <p className="text-xs font-medium text-slate-700 mb-1">
                        3-Day Prep Sequence
                      </p>
                      <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600">
                        {brief.threeDayPrepPlan.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
