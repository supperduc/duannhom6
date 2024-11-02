import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as path from "path";

const _dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
    resolve: {
        alias: [{ find: "@", replacement: path.join(_dirname, "/resources") }],
    },
    plugins: [
        laravel({
            input: ['resources/js/admin/main.jsx'],
            refresh: true,
        }),
        react()
    ],
});
