import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative asset links work on both project GitHub Pages sites and custom domains.
  // The hash-based router also avoids GitHub Pages refresh/404 issues.
  base: './',
  plugins: [tailwindcss()],
});
