import {useState} from 'react';
import {CheckCircle2, Circle, GitBranch, RefreshCw} from 'lucide-react';
import type {CareerRoadmap} from '../types/career';

interface RoadmapStageProps {
  roadmap: CareerRoadmap;
  isAdapting: boolean;
  roadmapError: string | null;
  onToggleMilestone: (stageId: string, milestoneId: string) => void;
  onAdaptRoadmap: (instruction: string) => void;
}

const QUICK_ADAPT_PROMPTS = [
  'Protect Class 11–12 board exam time with lighter coding sprints',
  'Add a low-cost Arduino & robotics competition track without expensive coaching',
  'Include an interdisciplinary AI + Design alternative pathway',
];

export function RoadmapStage({
  roadmap,
  isAdapting,
  roadmapError,
  onToggleMilestone,
  onAdaptRoadmap,
}: RoadmapStageProps) {
  const [customInstruction, setCustomInstruction] = useState('');

  const handleAdapt = (promptText: string) => {
    if (!promptText.trim()) return;
    onAdaptRoadmap(promptText.trim());
    setCustomInstruction('');
  };

  return (
    <div className="space-y-8">
      {/* Header & AI Adaptation Bar */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Block 2 · What&apos;s Next?
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
            {roadmap.pathwayTitle} Roadmap
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {roadmap.agentNote}
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-3">
          <label
            htmlFor="roadmap-adapt-input"
            className="block text-xs font-semibold text-slate-700"
          >
            Ask your Career Agent to adapt milestones to your pace or constraints
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="roadmap-adapt-input"
              type="text"
              value={customInstruction}
              onChange={(e) => setCustomInstruction(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAdapt(customInstruction);
              }}
              placeholder="e.g., Make Class 12 lighter during pre-boards and add a Python mini-project..."
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
            />
            <button
              type="button"
              disabled={isAdapting || !customInstruction.trim()}
              onClick={() => handleAdapt(customInstruction)}
              className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2"
            >
              <RefreshCw
                className={`w-4 h-4 ${isAdapting ? 'animate-spin' : ''}`}
              />
              {isAdapting ? 'Adapting...' : 'Adapt Roadmap'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {QUICK_ADAPT_PROMPTS.map((preset) => (
              <button
                key={preset}
                type="button"
                disabled={isAdapting}
                onClick={() => handleAdapt(preset)}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 hover:text-slate-900 rounded-md transition-colors text-left"
              >
                {preset}
              </button>
            ))}
          </div>

          {roadmapError && (
            <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {roadmapError}
            </div>
          )}
        </div>
      </section>

      {/* Multi-Stage Timeline */}
      <section className="space-y-4">
        {roadmap.stages.map((stage) => {
          const doneCount = stage.milestones.filter((m) => m.completed).length;
          return (
            <div
              key={stage.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-slate-500">
                    {stage.horizon}
                  </p>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {stage.stageTitle}
                  </h2>
                  <p className="text-sm text-slate-600">{stage.summary}</p>
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
                  {doneCount}/{stage.milestones.length} completed
                </div>
              </div>

              <div className="divide-y divide-slate-200">
                {stage.milestones.map((milestone) => (
                  <div
                    key={milestone.id}
                    className="p-5 sm:px-6 flex items-start gap-3.5 hover:bg-slate-50/70 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onToggleMilestone(stage.id, milestone.id)}
                      aria-label={`Mark ${milestone.title} as ${
                        milestone.completed ? 'incomplete' : 'complete'
                      }`}
                      className="mt-0.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                    >
                      {milestone.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 hover:text-blue-600" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2">
                        <span className="font-mono">{milestone.timeframe}</span>
                        <span aria-hidden="true">·</span>
                        <span>{milestone.category}</span>
                      </div>
                      <h3
                        className={`text-sm sm:text-base font-medium ${
                          milestone.completed
                            ? 'line-through text-slate-400'
                            : 'text-slate-900'
                        }`}
                      >
                        {milestone.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {milestone.whyItMatters}
                      </p>
                      <p className="text-xs text-slate-500">
                        Concrete Deliverable: {milestone.deliverable}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Alternative Pathway Safety Net */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <GitBranch className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <div className="space-y-2">
            <p className="text-xs font-medium text-amber-700">
              Alternative Pathway · Backup &amp; Low-Stress Route
            </p>
            <h2 className="text-lg font-semibold text-slate-900">
              {roadmap.alternativePathway.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {roadmap.alternativePathway.description}
            </p>
            <p className="text-xs text-slate-500 pt-1">
              Entry Route: {roadmap.alternativePathway.entryRoute}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
