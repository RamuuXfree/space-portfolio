import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import '@fontsource/spectral/latin-500.css';
import '@fontsource/spectral/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './index.css';
import App from './App';

const root = createRoot(document.getElementById('root')!);
// Mount anchor targets before the browser performs its initial fragment navigation.
flushSync(() =>
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  ),
);
import './voyage.css';
