import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.scss';
// App-level, before React: audit hooks (window.__activAudit) and the winter theme
// (snow, snow caps, winter background; users can switch it off). Both cover the login page too.
import './utils/activAudit.js';
import './components/general/winter.js';


ReactDOM.createRoot(document.getElementById('root')).render(
    <App/>
);
