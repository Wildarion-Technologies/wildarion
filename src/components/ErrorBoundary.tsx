import React from 'react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Intentionally suppressed in production to avoid leaking internal details.
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            minHeight: '100svh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            background: '#121414',
            color: '#ffffff',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '420px', display: 'grid', gap: '16px' }}>
            <p className="label" style={{ color: '#FC622A' }}>
              Wildarion Technologies
            </p>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>
              Something went wrong.
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.74)' }}>
              Please refresh the page or message us directly on WhatsApp at +91 94459 30434.
            </p>
            <div>
              <button
                type="button"
                className="btn btn--papaye btn--sm"
                onClick={() => window.location.reload()}
              >
                Reload Page
              </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
