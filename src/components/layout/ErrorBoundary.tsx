import React, { Component, ReactNode } from 'react';
import { design } from '../../styles/design';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      
      return (
        <div style={{ padding: design.spacing.xl, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center' }}>
          <AlertTriangle size={48} color={design.colors.dangerSolid} style={{ marginBottom: design.spacing.lg }} />
          <h2 style={{ fontSize: '20px', color: design.colors.text, marginBottom: design.spacing.sm }}>Something went wrong</h2>
          <p style={{ color: design.colors.textMuted, maxWidth: '400px', marginBottom: design.spacing.lg }}>
            There was an error rendering this component. Try refreshing the page, or contact support if the issue persists.
          </p>
          <pre style={{ background: design.colors.surface, padding: design.spacing.md, borderRadius: design.borderRadius.md, fontSize: '12px', color: design.colors.dangerText, maxWidth: '800px', overflowX: 'auto', textAlign: 'left' }}>
            {this.state.error?.message}
          </pre>
          <button 
            onClick={() => window.location.reload()}
            style={{ marginTop: design.spacing.xl, padding: '10px 20px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer', fontFamily: design.fonts.ui }}
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
