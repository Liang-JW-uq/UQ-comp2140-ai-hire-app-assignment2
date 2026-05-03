import React from 'react';

import { RouterProvider } from 'react-router-dom';

import routes from './routing/routes.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';

import { getTranscriber } from './utilities/ai.js';
console.log("getting");
getTranscriber();
console.log("got");

export default function App() {
    return (
        <ThemeProvider>
            <RouterProvider router={routes} />
        </ThemeProvider>
    );
}
