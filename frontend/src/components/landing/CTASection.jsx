import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button.jsx';

const CTASection = () => {
  return (
    <section className="section py-20">
      <div className="glass-card relative overflow-hidden text-center py-16 px-6">
        <div className="absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-500/15 rounded-full blur-[120px]" />
        <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ink-50 mb-4">
          Your next interview shouldn&rsquo;t be the first time you say your answer out loud.
        </h2>
        <p className="text-ink-400 text-lg mb-8 max-w-xl mx-auto">
          Free to start. No credit card. Upload a resume and get your first question in under a minute.
        </p>
        <Link to="/register">
          <Button variant="primary" className="text-base px-6 py-3">
            Start practicing free
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
