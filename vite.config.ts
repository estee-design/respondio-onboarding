import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** Two pages: the prototype at `/` and the component gallery at `/gallery`. */
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: ['index.html', 'gallery/index.html'] } },
});
