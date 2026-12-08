import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Application error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#f3f8f6] p-6">
          <div className="w-full max-w-md rounded-2xl border border-teal-100 bg-white p-8 text-center shadow-xl shadow-teal-950/5">
            <h1 className="mb-3 text-2xl font-bold text-red-600">
              Something went wrong
            </h1>
            <p className="mb-6 text-gray-600">
              We are sorry for the interruption. Please refresh the page or try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800"
            >
              Refresh page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
