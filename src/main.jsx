import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.scss';
// App-level, before React: audit hooks (window.__activAudit) and the winter theme
// (snow and snow caps; own wallpaper and colours are kept, winter wallpaper is opt-in). Both cover the login page too.
import './utils/activAudit.js';
import './components/general/winter.js';
import { startGateCookie } from './api/gateCookie.js';

startGateCookie();


ReactDOM.createRoot(document.getElementById('root')).render(
    <App/>
);
