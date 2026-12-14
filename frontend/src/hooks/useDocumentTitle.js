import { useEffect } from 'react';

export const useDocumentTitle = (title) => {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} · AI Interview Coach` : 'AI Interview Coach';
    return () => {
      document.title = previous;
    };
  }, [title]);
};
