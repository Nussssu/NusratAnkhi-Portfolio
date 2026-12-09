import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
            fonts: [
                bunny('Instrument Serif', { optimizedFallbacks: false, weights: [400], styles: ['normal', 'italic'] }),
                bunny('DM Sans', { optimizedFallbacks: false, weights: [400, 500, 700] }),
                bunny('JetBrains Mono', { optimizedFallbacks: false, weights: [400, 500] }),
            ],
        }),
        react(),
        tailwindcss(),
    ],
    css: {
        // Inline config stops Vite searching parent folders for a postcss.config.js.
        postcss: {},
    },
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
