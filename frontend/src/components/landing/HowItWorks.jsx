const STEPS = [
  {
    step: '01',
    title: 'Upload your resume',
    description: 'Drop in a PDF. We extract your skills, projects, education, and experience automatically.',
  },
  {
    step: '02',
    title: 'Pick a role and difficulty',
    description: 'Choose the job you\u2019re targeting and how hard the interview should push you.',
  },
  {
    step: '03',
    title: 'Answer, one question at a time',
    description: 'The AI asks a question, listens to your answer, and decides whether to dig deeper before moving on.',
  },
  {
    step: '04',
    title: 'Get your report',
    description: 'Walk away with per-question feedback, four-dimension scores, and concrete next steps.',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section py-20">
      <div className="max-w-2xl mb-14">
        <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ink-50 mb-4">
          Four steps. One real interview cycle.
        </h2>
        <p className="text-ink-400 text-lg leading-relaxed">
          The same sequence a real screening call follows, compressed into something you can repeat as often as you need.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {STEPS.map(({ step, title, description }) => (
          <div key={step} className="relative glass-card p-6 pl-8">
            <span className="absolute left-6 top-6 font-mono text-xs text-violet-400/60">{step}</span>
            <h3 className="font-display font-semibold text-ink-50 mb-2 ml-8">{title}</h3>
            <p className="text-sm text-ink-400 leading-relaxed ml-8">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
