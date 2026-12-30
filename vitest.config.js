import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Separado do vite.config.js porque o plugin do Laravel não é usado nos testes.
export default defineConfig({
    plugins: [react()],
    resolve: { tsconfigPaths: true },
    test: { environment: 'jsdom', include: ['resources/js/**/*.test.tsx'] },
});
