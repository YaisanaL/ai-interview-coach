import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import Button from '../components/ui/Button.jsx';

const NotFoundPage = () => {
  useDocumentTitle('Page not found');

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-6 text-center bg-grid bg-grid-fade">
      <div>
        <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-6">
          <Compass className="w-7 h-7 text-violet-400" />
        </div>
        <p className="font-mono text-sm text-violet-400 mb-2">404</p>
        <h1 className="font-display font-semibold text-3xl text-ink-50 mb-3">This page didn&rsquo;t make the cut.</h1>
        <p className="text-sm text-ink-400 max-w-sm mx-auto mb-8">
          The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
        </p>
        <Link to="/">
          <Button variant="primary">Back to home</Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
