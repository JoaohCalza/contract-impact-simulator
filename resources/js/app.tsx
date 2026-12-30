import { createInertiaApp } from '@inertiajs/react';

createInertiaApp({
    pages: { path: './pages', extension: '.tsx' },
    strictMode: true,
    title: (titulo) =>
        titulo
            ? `${titulo} | Contract Impact Simulator`
            : 'Contract Impact Simulator',
});
