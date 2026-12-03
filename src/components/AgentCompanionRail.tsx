import {useState} from 'react';
import {Check, Plus, Send} from 'lucide-react';
import type {
  AgentSuggestedAction,
  CareerRoadmap,
  ChatMessage,
  SkillGapItem,
  StudentProfile,
  WeeklyPlan,
} from '../types/career';

interface AgentCompanionRailProps {
  profile: StudentProfile;
  roadmap: CareerRoadmap;
  weeklyPlan: WeeklyPlan;
  skillGaps: SkillGapItem[];
  messages: ChatMessage[];
  isThinking: boolean;
  chatError: string | null;
  onSendMessage: (message: string) => void;
  onApplyAction: (messageId: string, action: AgentSuggestedAction) => void;
}

const STARTER_PROMPTS = [
  'Should I join intense JEE coaching or keep time for Robotics builds?',
  'What should I focus on tonight if I only have 40 minutes?',
  'How does Class 11 Physics connect to my Embedded AI goal?',
];

export function AgentCompanionRail({
  profile,
  roadmap,
  weeklyPlan,
  skillGaps,
  messages,
  isThinking,
  chatError,
  onSendMessage,
  onApplyAction,
}: AgentCompanionRailProps) {
  const [draft, setDraft] = useState('');

  const nextMilestone = roadmap.stages
    .flatMap((s) => s.milestones)
    .find((m) => !m.completed);

  const prioritySkill = [...skillGaps].sort(
    (a, b) => (b.targetLevel - b.currentLevel) - (a.targetLevel - a.currentLevel),
  )[0];

  const completedTasks = weeklyPlan.tasks.filter((t) => t.completed).length;

  const handleSubmit = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  return (
    <aside
      aria-label="Personal AI Career Agent"
      className="bg-white border border-slate-200 rounded-xl flex flex-col lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] overflow-hidden"
    >
      {/* Agent Header */}
      <div className="p-5 border-b border-slate-200 space-y-1">
        <p className="text-xs font-medium text-blue-700">
          Block 8 · Connected Career Agent
        </p>
        <h2 className="text-base font-semibold text-slate-900">
          Your Personal Mentor
        </h2>
        <p className="text-xs text-slate-500">
          Reads your live roadmap, skill gaps, and weekly hours to guide next steps.
        </p>
      </div>

      {/* Live Context Memory Snapshot */}
      <div className="px-5 py-4 bg-slate-50/70 border-b border-slate-200 space-y-2 text-xs">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-slate-500 shrink-0">Goal</span>
          <span className="font-medium text-slate-900 text-right truncate">
            {profile.careerGoalHeadline}
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-slate-500 shrink-0">Next Milestone</span>
          <span className="font-medium text-slate-800 text-right truncate">
            {nextMilestone ? nextMilestone.title : 'All milestones complete'}
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-slate-500 shrink-0">Priority Skill Gap</span>
          <span className="font-medium text-slate-800 text-right truncate">
            {prioritySkill ? prioritySkill.skill : 'Balanced'}
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-slate-500 shrink-0">Weekly Execution</span>
          <span className="font-mono tabular-nums font-medium text-slate-900">
            {completedTasks}/{weeklyPlan.tasks.length} tasks done
          </span>
        </div>
      </div>

      {/* Conversation Stream */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 min-h-[260px] max-h-[420px] lg:max-h-none">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`space-y-2 ${
              msg.role === 'student' ? 'pl-6 text-right' : 'pr-2'
            }`}
          >
            <div
              className={`inline-block text-left rounded-xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'student'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-50 border border-slate-200 text-slate-800'
              }`}
            >
              {msg.text}
            </div>

            {msg.role === 'agent' &&
              msg.suggestedAction &&
              msg.suggestedAction.type !== 'none' && (
                <div>
                  <button
                    type="button"
                    disabled={msg.suggestedAction.applied}
                    onClick={() =>
                      msg.suggestedAction &&
                      onApplyAction(msg.id, msg.suggestedAction)
                    }
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors inline-flex items-center gap-1.5 text-left ${
                      msg.suggestedAction.applied
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
                    }`}
                  >
                    {msg.suggestedAction.applied ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        Applied: {msg.suggestedAction.label}
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        {msg.suggestedAction.label}
                      </>
                    )}
                  </button>
                </div>
              )}
          </div>
        ))}

        {isThinking && (
          <div className="text-xs text-slate-500">
            Reviewing your roadmap and weekly hours...
          </div>
        )}

        {chatError && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
            {chatError}
          </div>
        )}
      </div>

      {/* Quick Prompts & Input */}
      <div className="p-4 border-t border-slate-200 bg-white space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isThinking}
              onClick={() => handleSubmit(prompt)}
              className="px-2.5 py-1 text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors text-left"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(draft);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask about streams, study trade-offs, or next steps..."
            className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isThinking || !draft.trim()}
            aria-label="Send message to Career Agent"
            className="p-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </aside>
  );
}
