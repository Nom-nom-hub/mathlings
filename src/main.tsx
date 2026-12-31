import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './styles-screens.css';
import './styles-round2.css';
import './styles-round2-b.css';
import './styles-round3.css';
import './styles-round3-play.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
