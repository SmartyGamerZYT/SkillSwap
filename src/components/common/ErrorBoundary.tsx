import React, { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Catches unexpected rendering errors in child views and presents a recovery action.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught error:', error, info);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="max-w-xl mx-auto my-12 p-8 bg-white border-2 border-[#111111] text-center space-y-4"
        >
          <h2 className="font-display text-3xl uppercase text-[#111111]">
            SOMETHING WENT WRONG
          </h2>
          <p className="text-xs text-[#4b4b4d]">{this.state.errorMessage}</p>
          <button
            type="button"
            onClick={this.handleReset}
            className="btn-primary text-xs font-bold uppercase"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
