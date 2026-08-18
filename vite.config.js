import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // The project path contains a colon, which trips Vite's fs allow-list
    // prefix check and results in "403 Restricted" errors.
    fs: {
      strict: false,
    },
  },
});
