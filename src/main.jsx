import React from 'react';
import { createRoot } from 'react-dom/client';
import AppRouter from './components/router';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);
