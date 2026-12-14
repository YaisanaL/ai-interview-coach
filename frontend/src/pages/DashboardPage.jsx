import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Trophy, Target, TrendingUp, Plus, FileWarning } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { getDashboardData } from '../services/userService.js';
import StatsCard from '../components/dashboard/StatsCard.jsx';
import RecentInterviews from '../components/dashboard/RecentInterviews.jsx';
import Button from '../components/ui/Button.jsx';
import { SkeletonCard, SkeletonList } from '../components/ui/Skeleton.jsx';

const DashboardPage = () => {
  useDocumentTitle('Dashboard');
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const dashboardData = await getDashboardData();
        setData(dashboardData);
      } catch (error) {
        toast.error(error.message || 'Failed to load dashboard');
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="font-display font-semibold text-2xl text-ink-50">Welcome back, {user?.name?.split(' ')[0]}</h1>
          <p className="text-sm text-ink-400 mt-1">Here&rsquo;s where your interview practice stands.</p>
        </div>
        <Link to="/dashboard/interview/new">
          <Button variant="primary">
            <Plus className="w-4 h-4" />
            New interview
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-8">
          <div className="grid sm:grid-cols-3 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
          <SkeletonList rows={3} />
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid sm:grid-cols-3 gap-4">
            <StatsCard icon={Target} label="Interviews completed" value={data?.stats?.totalInterviews ?? 0} tone="violet" />
            <StatsCard icon={TrendingUp} label="Average score" value={(data?.stats?.averageScore ?? 0).toFixed(1)} tone="cyan" />
            <StatsCard icon={Trophy} label="Best score" value={(data?.stats?.bestScore ?? 0).toFixed(1)} tone="amber" />
          </div>

          {!data?.hasResume && (
            <div className="glass-card p-5 flex items-center gap-4 border-amber-400/20">
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0">
                <FileWarning className="w-5 h-5 text-amber-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink-50">No resume on file yet</p>
                <p className="text-xs text-ink-400 mt-0.5">Upload one so interview questions can be personalized to you.</p>
              </div>
              <Link to="/dashboard/resume">
                <Button variant="secondary">Upload resume</Button>
              </Link>
            </div>
          )}

          <div>
            <h2 className="font-display font-semibold text-lg text-ink-50 mb-4">Recent interviews</h2>
            <RecentInterviews reports={data?.recentReports} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
