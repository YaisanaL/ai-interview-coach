import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button.jsx';

const TRANSCRIPT = [
  { role: 'ai', text: 'Tell me about a time you optimized a slow database query.' },
  {
    role: 'candidate',
    text: 'I profiled a query joining five tables, added a composite index on the filter columns, and cut response time from 2.1s to 180ms.',
  },
  { role: 'score', label: 'Technical', value: 9.1 },
  { role: 'ai', text: 'What tradeoff did adding that index introduce?' },
];

const Hero = () => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [typedChars, setTypedChars] = useState(0);

  useEffect(() => {
    if (visibleCount >= TRANSCRIPT.length) return;
    const current = TRANSCRIPT[visibleCount];

    if (current.role === 'score') {
      const timeout = setTimeout(() => {
        setVisibleCount((c) => c + 1);
        setTypedChars(0);
      }, 900);
      return () => clearTimeout(timeout);
    }

    if (typedChars < current.text.length) {
      const timeout = setTimeout(() => setTypedChars((c) => c + 1), 18);
      return () => clearTimeout(timeout);
    }

    const pause = setTimeout(() => {
      setVisibleCount((c) => c + 1);
      setTypedChars(0);
    }, 700);
    return () => clearTimeout(pause);
  }, [typedChars, visibleCount]);

  useEffect(() => {
    if (visibleCount >= TRANSCRIPT.length) {
      const reset = setTimeout(() => {
        setVisibleCount(0);
        setTypedChars(0);
      }, 2500);
      return () => clearTimeout(reset);
    }
  }, [visibleCount]);

  return (
    <section className="relative overflow-hidden bg-grid bg-grid-fade pt-20 pb-24 lg:pt-28 lg:pb-32">
      <div className="section grid lg:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-up">
          <span className="badge bg-violet-500/10 text-violet-400 border border-violet-500/20 mb-6">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Practice with an AI that reads your resume first
          </span>

          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-ink-50 mb-6">
            Walk into your next interview
            <span className="text-violet-400"> already having done it.</span>
          </h1>

          <p className="text-lg text-ink-300 max-w-lg mb-9 leading-relaxed">
            Upload your resume, pick a role, and get asked real interview questions by an AI that
            adapts to your answers — then get scored feedback you can actually act on.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link to="/register">
              <Button variant="primary" className="text-base px-6 py-3">
                Start practicing free
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button variant="secondary" className="text-base px-6 py-3">
                See how it works
              </Button>
            </a>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <div className="glass-card p-5 sm:p-6 max-w-md mx-auto">
            <div className="flex items-center gap-2 mb-5 pb-4 border-b border-white/[0.06]">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400/70" />
              <span className="ml-3 text-xs font-mono text-ink-500">interview_session.live</span>
            </div>

            <div className="space-y-4 min-h-[260px] font-mono text-sm">
              {TRANSCRIPT.slice(0, visibleCount + 1).map((item, i) => {
                const isLast = i === visibleCount;
                const displayText = item.role === 'score' ? '' : isLast ? item.text.slice(0, typedChars) : item.text;

                if (item.role === 'score') {
                  return (
                    <div key={i} className="flex items-center gap-2 pl-1">
                      <span className="badge bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">
                        {item.label} · {item.value}/10
                      </span>
                    </div>
                  );
                }

                return (
                  <div key={i} className={`flex ${item.role === 'candidate' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`rounded-xl px-3.5 py-2.5 max-w-[85%] leading-relaxed ${
                        item.role === 'ai'
                          ? 'bg-violet-500/10 border border-violet-500/20 text-ink-100'
                          : 'bg-white/[0.06] border border-white/10 text-ink-100'
                      }`}
                    >
                      {displayText}
                      {isLast && item.role !== 'score' && typedChars < item.text.length && (
                        <span className="inline-block w-1.5 h-3.5 bg-violet-400 ml-0.5 animate-blink align-middle" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute -z-10 -top-10 -right-10 w-64 h-64 bg-violet-500/20 rounded-full blur-[100px]" />
          <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-cyan-400/10 rounded-full blur-[100px]" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
