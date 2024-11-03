import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as path from "path";
import { defineConfig } from 'vite';

const _dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
    resolve: {
        alias: [
            { find: "@", replacement: path.join(_dirname, "/resources") },
        ],
    },
    plugins: [
        laravel({
            input: ['resources/js/admin/main.jsx'],
            refresh: true,
        }),
        react()
    ],
});
