import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initContactForm } from './contact-form.js';
import { initProjectVideos } from './project-videos.js';
import { ThemeButton } from './theme-button.jsx';

createRoot(document.getElementById('button')).render(
  <StrictMode>
    <ThemeButton />
  </StrictMode>,
);

initProjectVideos();
initContactForm();
