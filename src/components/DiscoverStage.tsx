import {useState} from 'react';
import {Check, Compass, Scale, Sparkles} from 'lucide-react';
import type {
  CareerPathway,
  DiscoveryResult,
  InterestProfile,
  StreamComparison,
  StudentProfile,
} from '../types/career';

interface DiscoverStageProps {
  profile: StudentProfile;
  discovery: DiscoveryResult;
  streamComparison: StreamComparison | null;
  isDiscovering: boolean;
  isComparingStreams: boolean;
  discoveryError: string | null;
  compareError: string | null;
  onRunDiscovery: (updatedProfile: StudentProfile) => void;
  onCompareStreams: (streamA: string, streamB: string) => void;
  onSelectPathway: (pathway: CareerPathway, stream: string) => void;
}

const SUBJECT_OPTIONS = [
  'Physics',
  'Mathematics',
  'Computer Applications',
  'Chemistry',
  'Biology',
  'Economics',
  'Visual Arts',
  'Social Studies',
];

const STREAM_OPTIONS = [
  'MPC (Math, Physics, Chemistry) + Computer Science',
  'MPC + Engineering Graphics / Robotics',
  'PCMB (Physics, Chemistry, Math, Biology)',
  'MEC / Commerce + Applied Mathematics',
  'Humanities + Design / Psychology + Math',
];

const CURIOSITY_SLIDERS: Array<{
  key: keyof InterestProfile;
  label: string;
  hint: string;
}> = [
  {
    key: 'analyticalMath',
    label: 'Analytical & Mathematical Problem Solving',
    hint: 'Enjoying proofs, logic puzzles, patterns, and quantitative reasoning',
  },
  {
    key: 'handsOnBuilding',
    label: 'Hands-On Building & Prototyping',
    hint: 'Tinkering with circuits, hardware, software tools, or physical models',
  },
  {
    key: 'creativeDesign',
    label: 'Visual & Structural Design',
    hint: 'Sketching interfaces, spatial thinking, and explaining ideas visually',
  },
  {
    key: 'peopleAndImpact',
    label: 'Human Empathy & Real-World Impact',
    hint: 'Solving everyday community, health, education, or sustainability needs',
  },
];

export function DiscoverStage({
  profile,
  discovery,
  streamComparison,
  isDiscovering,
  isComparingStreams,
  discoveryError,
  compareError,
  onRunDiscovery,
  onCompareStreams,
  onSelectPathway,
}: DiscoverStageProps) {
  const [interests, setInterests] = useState<InterestProfile>(profile.interests);
  const [favoriteSubjects, setFavoriteSubjects] = useState<string[]>(
    profile.favoriteSubjects,
  );
  const [personalNote, setPersonalNote] = useState<string>(profile.personalNote);
  const [streamA, setStreamA] = useState<string>(STREAM_OPTIONS[0]);
  const [streamB, setStreamB] = useState<string>(STREAM_OPTIONS[1]);

  const toggleSubject = (subject: string) => {
    setFavoriteSubjects((prev) =>
      prev.includes(subject)
        ? prev.length > 1
          ? prev.filter((s) => s !== subject)
          : prev
        : [...prev, subject],
    );
  };

  const handleAnalyze = () => {
    onRunDiscovery({
      ...profile,
      interests,
      favoriteSubjects,
      personalNote,
    });
  };

  return (
    <div className="space-y-8">
      {/* Header & Interactive Assessment Studio */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Block 1 · Where Should I Start?
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
            Post-Class 10 Stream &amp; Career Discovery
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Adjust your curiosity balance and favourite subjects below. Pathcraft maps how
            your Class 10 strengths bridge into Class 11–12 streams and emerging careers without
            trapping you in a single narrow track.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2 border-t border-slate-100">
          {/* Sliders with explicit numeric labels */}
          <div className="space-y-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Curiosity &amp; Aptitude Balance
            </h2>
            {CURIOSITY_SLIDERS.map((item) => {
              const value = interests[item.key];
              return (
                <div key={item.key} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor={`slider-${item.key}`}
                      className="text-sm font-medium text-slate-800"
                    >
                      {item.label}
                    </label>
                    <span className="text-xs font-mono tabular-nums font-medium text-blue-700 shrink-0">
                      {value}%
                    </span>
                  </div>
                  <input
                    id={`slider-${item.key}`}
                    type="range"
                    min={10}
                    max={100}
                    step={2}
                    value={value}
                    onChange={(e) =>
                      setInterests((prev) => ({
                        ...prev,
                        [item.key]: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                  <p className="text-xs text-slate-500">{item.hint}</p>
                </div>
              );
            })}
          </div>

          {/* Subjects & Reflection */}
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold text-slate-900">
                Subjects You Enjoyed Most in Class 10
              </h2>
              <div className="flex flex-wrap gap-2">
                {SUBJECT_OPTIONS.map((subject) => {
                  const selected = favoriteSubjects.includes(subject);
                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => toggleSubject(subject)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? 'bg-blue-700 border-blue-700 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {subject}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="student-reflection"
                className="block text-sm font-semibold text-slate-900"
              >
                What excites or confuses you right now?
              </label>
              <textarea
                id="student-reflection"
                rows={4}
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none"
                placeholder="Share projects you enjoyed, worries about streams, or daily constraints..."
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <span className="text-xs text-slate-500">
                Updates recommendations &amp; agent memory
              </span>
              <button
                type="button"
                disabled={isDiscovering}
                onClick={handleAnalyze}
                className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Sparkles className="w-4 h-4" />
                {isDiscovering ? 'Analyzing Profile...' : 'Run AI Career Discovery'}
              </button>
            </div>
          </div>
        </div>

        {discoveryError && (
          <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {discoveryError}
          </div>
        )}
      </section>

      {/* Recommended Stream Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <Compass className="w-5 h-5 text-blue-700 mt-0.5 shrink-0" />
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Recommended Class 11–12 Stream
            </p>
            <h2 className="text-xl font-bold text-slate-900">
              {discovery.recommendedStream}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {discovery.synthesis}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {discovery.streamRationale}
            </p>
            <p className="text-xs text-amber-700 font-medium pt-1">
              Agent Question to Reflect On: {discovery.clarifyingQuestion}
            </p>
          </div>
        </div>
      </section>

      {/* Side-by-Side Stream Comparator */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Scale className="w-5 h-5 text-slate-700 mt-0.5 shrink-0" />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Compare Two Class 11–12 Streams Side-by-Side
              </h2>
              <p className="text-sm text-slate-500">
                Weigh workload, college flexibility, and subject fit before locking your subjects.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-5 space-y-1.5">
            <label
              htmlFor="stream-a-select"
              className="block text-xs font-medium text-slate-700"
            >
              First Stream Option
            </label>
            <select
              id="stream-a-select"
              value={streamA}
              onChange={(e) => setStreamA(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {STREAM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-5 space-y-1.5">
            <label
              htmlFor="stream-b-select"
              className="block text-xs font-medium text-slate-700"
            >
              Second Stream Option
            </label>
            <select
              id="stream-b-select"
              value={streamB}
              onChange={(e) => setStreamB(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {STREAM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <button
              type="button"
              disabled={isComparingStreams || streamA === streamB}
              onClick={() => onCompareStreams(streamA, streamB)}
              className="w-full px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {isComparingStreams ? 'Comparing...' : 'Compare'}
            </button>
          </div>
        </div>

        {streamA === streamB && (
          <p className="text-xs text-amber-700">
            Select two different streams to generate a comparison.
          </p>
        )}

        {compareError && (
          <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {compareError}
          </div>
        )}

        {streamComparison && (
          <div className="pt-5 border-t border-slate-200 space-y-5">
            <p className="text-sm text-slate-700 leading-relaxed">
              {streamComparison.comparisonSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3 p-4 rounded-lg bg-slate-50 border border-slate-200">
                <h3 className="text-sm font-semibold text-slate-900">
                  {streamComparison.streamA}
                </h3>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-emerald-700">Strengths</p>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc list-inside">
                    {streamComparison.streamAPros.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1 pt-2 border-t border-slate-200">
                  <p className="text-xs font-medium text-amber-700">Trade-offs</p>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-600 list-disc list-inside">
                    {streamComparison.streamATradeoffs.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-3 p-4 rounded-lg bg-slate-50 border border-slate-200">
                <h3 className="text-sm font-semibold text-slate-900">
                  {streamComparison.streamB}
                </h3>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-emerald-700">Strengths</p>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc list-inside">
                    {streamComparison.streamBPros.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1 pt-2 border-t border-slate-200">
                  <p className="text-xs font-medium text-amber-700">Trade-offs</p>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-600 list-disc list-inside">
                    {streamComparison.streamBTradeoffs.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <p className="text-sm font-medium text-blue-800 bg-blue-50 border border-blue-200 rounded-lg p-3.5">
              Mentor Verdict: {streamComparison.verdictForStudent}
            </p>
          </div>
        )}
      </section>

      {/* 3 Emerging Career Pathways */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Tailored Emerging Career Pathways
          </h2>
          <p className="text-sm text-slate-500">
            Select a direction below to synchronize your 4-stage roadmap and weekly skill plan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {discovery.pathways.map((pathway) => {
            const isActiveGoal =
              profile.careerGoalHeadline.toLowerCase() ===
              pathway.title.toLowerCase();
            return (
              <article
                key={pathway.id}
                className={`bg-white border rounded-xl p-6 transition-colors ${
                  isActiveGoal ? 'border-blue-600' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">
                      {pathway.streamRequired} · {pathway.emergingDemand}
                    </p>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {pathway.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectPathway(pathway, discovery.recommendedStream)
                    }
                    className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                      isActiveGoal
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {isActiveGoal ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Active Career Goal
                      </>
                    ) : (
                      'Set as Active Goal & Adapt Roadmap'
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 text-sm">
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">
                      Why It Fits You
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      {pathway.fitReason}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">
                      Day in the Life
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      {pathway.dayInLife}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">
                      Class 10 Bridge &amp; Pivot Safety
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      {pathway.subjectBridge} {pathway.pivotSafety}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
