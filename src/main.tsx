// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).global = window;

import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <App />
);