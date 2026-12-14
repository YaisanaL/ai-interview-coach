import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import Button from '../components/ui/Button.jsx';

const ErrorPage = ({ message }) => {
  useDocumentTitle('Something went wrong');

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-6 text-center bg-grid bg-grid-fade">
      <div>
        <div className="w-16 h-16 rounded-2xl bg-rose-400/10 border border-rose-400/20 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-7 h-7 text-rose-400" />
        </div>
        <h1 className="font-display font-semibold text-3xl text-ink-50 mb-3">Something went wrong.</h1>
        <p className="text-sm text-ink-400 max-w-sm mx-auto mb-8">
          {message || 'An unexpected error occurred. Please try refreshing the page.'}
        </p>
        <Link to="/">
          <Button variant="primary">Back to home</Button>
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
