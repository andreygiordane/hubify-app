import React from 'react';

// Manda o erro para o log do video-server (docker compose logs video-server)
export const reportError = (message, stack) => {
  fetch('/push/client-error', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: String(message).slice(0, 500), stack: String(stack || '').slice(0, 3000) }),
  }).catch(() => {});
};

window.addEventListener('error', (e) => reportError(e.message, e.error?.stack));
window.addEventListener('unhandledrejection', (e) => reportError(e.reason?.message || e.reason, e.reason?.stack));

// Se a tela quebrar, mostra o erro e um botão para recarregar em vez de ficar branca
export default class ErrorScreen extends React.Component {
  state = { error: null };

  static getDerivedStateFromError(error) { return { error }; }

  componentDidCatch(error, info) { reportError(error.message, `${error.stack}\n${info.componentStack}`); }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8 text-center bg-app text-ink">
        <p className="text-lg font-semibold">Algo deu errado nesta tela</p>
        <p className="text-sm text-ink-2 break-words max-w-full">{String(this.state.error.message)}</p>
        <button className="btn-primary h-10 px-5" onClick={() => window.location.assign('/')}>Recarregar</button>
      </div>
    );
  }
}
