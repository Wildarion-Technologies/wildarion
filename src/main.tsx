import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/anton/400.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './styles/editorial.css';
import { applyTheme, getInitialTheme } from './utils/scroll';
import App from './App';

applyTheme(getInitialTheme(), false);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
