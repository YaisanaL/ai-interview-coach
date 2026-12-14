import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import Hero from '../components/landing/Hero.jsx';
import Features from '../components/landing/Features.jsx';
import HowItWorks from '../components/landing/HowItWorks.jsx';
import Testimonials from '../components/landing/Testimonials.jsx';
import CTASection from '../components/landing/CTASection.jsx';

const LandingPage = () => {
  useDocumentTitle('AI-Powered Interview Practice');

  return (
    <div>
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CTASection />
    </div>
  );
};

export default LandingPage;
