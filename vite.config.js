import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH lets the same source ship at a domain root (/) or under a
// repository subpath such as GitHub Pages' /net-toolkit/.
export default defineConfig({
    plugins: [react()],
    base: process.env.BASE_PATH || '/',
    build: {
        outDir: process.env.OUT_DIR || 'dist',
        assetsDir: process.env.ASSETS_DIR === undefined ? 'assets' : process.env.ASSETS_DIR,
        // A stable name plus the content hash: a fresh deploy never lands on a
        // filename the CDN already has an entry for.
        rollupOptions: {
            output: {
                entryFileNames: 'assets/app-[hash].js',
                chunkFileNames: 'assets/chunk-[hash].js',
                assetFileNames: 'assets/[name]-[hash][extname]',
            },
        },
    },
});
