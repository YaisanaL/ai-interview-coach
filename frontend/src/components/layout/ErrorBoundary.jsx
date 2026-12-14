import { Component } from 'react';
import ErrorPage from '../../pages/ErrorPage.jsx';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('[ErrorBoundary]', error, info);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorPage message="The app hit an unexpected error. Try going back home." />;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
