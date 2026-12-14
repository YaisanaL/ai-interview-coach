const TESTIMONIALS = [
  {
    quote:
      'I ran four mock interviews the week before my actual on-site and the technical scoring caught exactly where I was hand-waving through system design.',
    name: 'Priya M.',
    role: 'New grad, Backend Engineer',
  },
  {
    quote:
      'The follow-up questions genuinely surprised me. It asked me to defend a decision from my resume I hadn\u2019t thought about in months.',
    name: 'Daniel O.',
    role: 'Bootcamp graduate, Frontend',
  },
  {
    quote:
      'Seeing my confidence score separated from my technical score changed how I prepared. I was already strong technically \u2014 I needed to slow down and structure my answers.',
    name: 'Wei C.',
    role: 'Career switcher, Data Analyst',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section py-20">
      <div className="max-w-2xl mb-14">
        <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ink-50 mb-4">
          Used by people who had a real interview on the calendar.
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {TESTIMONIALS.map(({ quote, name, role }) => (
          <div key={name} className="glass-card p-6 flex flex-col">
            <p className="text-sm text-ink-200 leading-relaxed mb-6 flex-1">&ldquo;{quote}&rdquo;</p>
            <div>
              <p className="text-sm font-semibold text-ink-50">{name}</p>
              <p className="text-xs text-ink-500">{role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
