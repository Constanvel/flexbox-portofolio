import React, { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import 'lenis/dist/lenis.css';
import './styles.css';
import './pages.css';
import './motion.css';
import App, { pathname } from './App';
const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
if (root.dataset.path === pathname) hydrateRoot(root, app);
else createRoot(root).render(app);
