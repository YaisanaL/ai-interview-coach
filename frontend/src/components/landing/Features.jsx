import { FileSearch, MessagesSquare, Gauge, TrendingUp, ShieldCheck, Cpu } from 'lucide-react';

const FEATURES = [
  {
    icon: FileSearch,
    title: 'Resume-aware questions',
    description: 'Your resume is parsed for skills, projects, and experience so every question is grounded in what you actually did.',
  },
  {
    icon: MessagesSquare,
    title: 'Adaptive follow-ups',
    description: 'Give a vague answer and the AI probes deeper — just like a real interviewer would.',
  },
  {
    icon: Gauge,
    title: 'Four-dimension scoring',
    description: 'Technical depth, communication, problem solving, and confidence — scored separately, not blended into one number.',
  },
  {
    icon: TrendingUp,
    title: 'Progress over time',
    description: 'Every session is saved. Watch your average score trend upward across roles and difficulty levels.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by default',
    description: 'Your resume and transcripts are yours. Delete your account and every associated record is permanently removed.',
  },
  {
    icon: Cpu,
    title: 'Provider-agnostic AI',
    description: 'Runs on Groq by default, with drop-in support for OpenAI, Claude, Gemini, or a local Ollama model.',
  },
];

const Features = () => {
  return (
    <section id="features" className="section py-20">
      <div className="max-w-2xl mb-14">
        <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ink-50 mb-4">
          Everything a real interview loop has, minus the stakes.
        </h2>
        <p className="text-ink-400 text-lg leading-relaxed">
          Built to feel like practice with a hiring manager, not a quiz app.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <div key={title} className="glass-card p-6 hover:border-violet-500/30 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-4">
              <Icon className="w-5 h-5 text-violet-400" />
            </div>
            <h3 className="font-display font-semibold text-ink-50 mb-2">{title}</h3>
            <p className="text-sm text-ink-400 leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
