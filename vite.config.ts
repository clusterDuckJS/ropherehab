import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Relative './' base ensures seamless hosting on both GitHub Pages subpaths
// (https://<user>.github.io/<repo>/) and custom domains (https://ropherehab.ca/).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || './',
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react')) {
              return 'react';
            }
            if (id.includes('node_modules/@supabase')) {
              return 'supabase';
            }
          },
        },
      },
    },
  };
});
