import { Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/[0.06] mt-24">
      <div className="section py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 font-display font-semibold text-ink-50">
          <span className="w-7 h-7 rounded-lg bg-violet-500/15 border border-violet-500/25 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          </span>
          AI Interview Coach
        </div>
        <p className="text-sm text-ink-400 text-center">
          Practice with purpose. Built for students and job seekers preparing for real interviews.
        </p>
        <p className="text-xs text-ink-600">© {new Date().getFullYear()} AI Interview Coach</p>
      </div>
    </footer>
  );
};

export default Footer;
