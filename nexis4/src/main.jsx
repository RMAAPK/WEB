import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource/dm-mono/latin-400.css';
import '@fontsource/playfair-display/latin-400-italic.css';
import App from './App.jsx';
import './site.css';

createRoot(document.getElementById('root')).render(<App />);
