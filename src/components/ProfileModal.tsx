import {useState} from 'react';
import {RotateCcw, X} from 'lucide-react';
import type {AcademicStage, StudentProfile} from '../types/career';
import {
  INITIAL_STUDENT_PROFILE,
  SECONDARY_PRESET_PROFILE,
} from '../data/initialJourney';

interface ProfileModalProps {
  profile: StudentProfile;
  onClose: () => void;
  onSaveProfile: (updated: StudentProfile, runAiDiscovery: boolean) => void;
  onResetDemo: () => void;
}

const STAGES: AcademicStage[] = [
  'Just Completed Class 10',
  'Class 11 / Intermediate Year 1',
  'Class 12 / Intermediate Year 2',
  'First-Year Undergraduate',
];

export function ProfileModal({
  profile,
  onClose,
  onSaveProfile,
  onResetDemo,
}: ProfileModalProps) {
  const [form, setForm] = useState<StudentProfile>(profile);
  const [runDiscoveryAfterSave, setRunDiscoveryAfterSave] = useState(true);

  const loadPreset = (preset: StudentProfile) => {
    setForm(preset);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-lg">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2
            id="profile-modal-title"
            className="text-lg font-semibold text-slate-900"
          >
            Student Profile &amp; Journey Stage
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close student profile dialog"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Quick Student Presets */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Load Demo Journey Preset
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => loadPreset(INITIAL_STUDENT_PROFILE)}
                className="p-3 text-left rounded-lg border border-slate-200 hover:border-blue-600 transition-colors"
              >
                <span className="block text-sm font-medium text-slate-900">
                  Aarav Nair · Class 10 Done
                </span>
                <span className="block text-xs text-slate-500 mt-0.5">
                  Robotics &amp; Embedded AI Explorer
                </span>
              </button>
              <button
                type="button"
                onClick={() => loadPreset(SECONDARY_PRESET_PROFILE)}
                className="p-3 text-left rounded-lg border border-slate-200 hover:border-blue-600 transition-colors"
              >
                <span className="block text-sm font-medium text-slate-900">
                  Diya Menon · Class 12 PCMB
                </span>
                <span className="block text-xs text-slate-500 mt-0.5">
                  Computational Biology &amp; Health Tech
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div className="space-y-1.5">
              <label
                htmlFor="student-name"
                className="block text-xs font-medium text-slate-700"
              >
                Student Name
              </label>
              <input
                id="student-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="student-city"
                className="block text-xs font-medium text-slate-700"
              >
                City
              </label>
              <input
                id="student-city"
                type="text"
                value={form.city}
                onChange={(e) => setForm({...form, city: e.target.value})}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="student-stage"
                className="block text-xs font-medium text-slate-700"
              >
                Academic Stage
              </label>
              <select
                id="student-stage"
                value={form.stage}
                onChange={(e) =>
                  setForm({...form, stage: e.target.value as AcademicStage})
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 bg-white focus:border-blue-600 focus:outline-none"
              >
                {STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="student-hours"
                className="block text-xs font-medium text-slate-700"
              >
                Weekly Career Hours Budget ({form.weeklyHoursAvailable} hrs/wk)
              </label>
              <input
                id="student-hours"
                type="range"
                min={3}
                max={20}
                step={1}
                value={form.weeklyHoursAvailable}
                onChange={(e) =>
                  setForm({
                    ...form,
                    weeklyHoursAvailable: Number(e.target.value),
                  })
                }
                className="w-full accent-blue-700 mt-2"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="student-goal"
              className="block text-xs font-medium text-slate-700"
            >
              Current Career Goal Headline
            </label>
            <input
              id="student-goal"
              type="text"
              value={form.careerGoalHeadline}
              onChange={(e) =>
                setForm({...form, careerGoalHeadline: e.target.value})
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="student-bio"
              className="block text-xs font-medium text-slate-700"
            >
              Student Context &amp; Constraints
            </label>
            <textarea
              id="student-bio"
              rows={3}
              value={form.personalNote}
              onChange={(e) => setForm({...form, personalNote: e.target.value})}
              className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={runDiscoveryAfterSave}
              onChange={(e) => setRunDiscoveryAfterSave(e.target.checked)}
              className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
            />
            Recalculate AI stream &amp; career recommendations on save
          </label>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onResetDemo();
              onClose();
            }}
            className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Aarav&apos;s Baseline
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onSaveProfile(form, runDiscoveryAfterSave);
                onClose();
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
            >
              Save Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
