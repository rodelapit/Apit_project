require('./bootstrap');

import React from 'react';
import { createRoot } from 'react-dom/client';
import Routers from './components/Routers';

const rootElement = document.getElementById('app');

if (rootElement) {
    const root = createRoot(rootElement);
    root.render(<Routers />);
}
