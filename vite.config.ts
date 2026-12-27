import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        // Vercel names downloads after the file on disk, so the resume PDFs keep clean, unhashed names.
        assetFileNames: (asset) =>
          asset.names.some((name) => name.endsWith('.pdf')) ? 'assets/[name][extname]' : 'assets/[name]-[hash][extname]',
      },
    },
  },
});
