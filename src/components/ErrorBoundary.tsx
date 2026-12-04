import React from 'react';

interface Props {
  title?: string;
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  errorMsg: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMsg: error?.message || 'Error inesperado en este módulo' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="card" style={{ borderColor: 'var(--red)', margin: '12px 0' }}>
          <h3 style={{ marginTop: 0 }}>⚠️ Algo falló en {this.props.title || 'esta sección'}</h3>
          <p className="muted" style={{ fontSize: '0.85rem' }}>{this.state.errorMsg}</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => this.setState({ hasError: false, errorMsg: '' })}
          >
            🔄 Reintentar bloque
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}