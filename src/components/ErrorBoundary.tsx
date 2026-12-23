import React from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0C0A0B] text-[#F2EDE9] flex flex-col items-center justify-center px-6 text-center">
          <h1 className="font-heading font-bold text-3xl mb-3">Something went wrong</h1>
          <p className="font-body text-[#D8D3D0] max-w-md mb-8">
            An unexpected error occurred while rendering this page. You can reload or head back home.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] px-6 rounded-full bg-[#5C1A24] hover:bg-[#7A2B37] text-[#F2EDE9] font-heading font-semibold text-sm transition-colors"
            >
              Reload page
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="min-h-[44px] px-6 rounded-full border border-[#3A2A2D] hover:border-[#FFB2B8] text-[#F2EDE9] font-heading font-semibold text-sm inline-flex items-center transition-colors"
            >
              Go home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
