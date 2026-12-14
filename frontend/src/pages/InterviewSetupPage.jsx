import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Sparkles, FileWarning } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { getActiveResume } from '../services/resumeService.js';
import { startInterview } from '../services/interviewService.js';
import { JOB_ROLES, DIFFICULTY_LEVELS } from '../utils/constants.js';
import Button from '../components/ui/Button.jsx';
import { Link } from 'react-router-dom';

const InterviewSetupPage = () => {
  useDocumentTitle('New Interview');
  const navigate = useNavigate();

  const [hasResume, setHasResume] = useState(true);
  const [checkingResume, setCheckingResume] = useState(true);
  const [jobRole, setJobRole] = useState(JOB_ROLES[0]);
  const [customRole, setCustomRole] = useState('');
  const [difficulty, setDifficulty] = useState('intermediate');
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    const check = async () => {
      try {
        const resume = await getActiveResume();
        setHasResume(Boolean(resume));
      } catch (error) {
        setHasResume(false);
      } finally {
        setCheckingResume(false);
      }
    };
    check();
  }, []);

  const handleStart = async () => {
    const role = customRole.trim() || jobRole;
    if (!role) {
      toast.error('Please select or enter a job role');
      return;
    }

    setIsStarting(true);
    try {
      const { session } = await startInterview({ jobRole: role, difficulty });
      navigate(`/dashboard/interview/${session._id}`);
    } catch (error) {
      toast.error(error.message || 'Failed to start interview');
    } finally {
      setIsStarting(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl text-ink-50 mb-1">Start a new interview</h1>
      <p className="text-sm text-ink-400 mb-8">Pick a role and difficulty. The AI will ask one question at a time.</p>

      {!checkingResume && !hasResume && (
        <div className="glass-card p-5 flex items-center gap-4 mb-6 border-amber-400/20">
          <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0">
            <FileWarning className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-ink-50">No resume uploaded</p>
            <p className="text-xs text-ink-400 mt-0.5">You can still start, but questions will be more personalized with a resume on file.</p>
          </div>
          <Link to="/dashboard/resume">
            <Button variant="secondary">Upload</Button>
          </Link>
        </div>
      )}

      <div className="glass-card p-6 space-y-8">
        <div>
          <label className="label">Job role</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
            {JOB_ROLES.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  setJobRole(role);
                  setCustomRole('');
                }}
                className={`text-sm px-3 py-2.5 rounded-xl border text-left transition-colors ${
                  jobRole === role && !customRole
                    ? 'bg-violet-500/15 border-violet-500/40 text-violet-300'
                    : 'bg-white/[0.02] border-white/10 text-ink-300 hover:border-white/20'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Or type a custom role..."
            value={customRole}
            onChange={(e) => setCustomRole(e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label className="label">Difficulty</label>
          <div className="space-y-2">
            {DIFFICULTY_LEVELS.map(({ value, label, description }) => (
              <button
                key={value}
                type="button"
                onClick={() => setDifficulty(value)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-colors ${
                  difficulty === value
                    ? 'bg-violet-500/15 border-violet-500/40'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                }`}
              >
                <p className={`text-sm font-medium ${difficulty === value ? 'text-violet-300' : 'text-ink-100'}`}>{label}</p>
                <p className="text-xs text-ink-500 mt-0.5">{description}</p>
              </button>
            ))}
          </div>
        </div>

        <Button variant="primary" onClick={handleStart} isLoading={isStarting} className="w-full text-base py-3">
          <Sparkles className="w-4 h-4" />
          Begin interview
        </Button>
      </div>
    </div>
  );
};

export default InterviewSetupPage;
