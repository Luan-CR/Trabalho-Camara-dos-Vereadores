// Configuração do bundler Vite integrando React e Tailwind CSS v4 ao pipeline de build.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Plugins oficiais que habilitam JSX/HMR do React e utilitários do Tailwind CSS.
  plugins: [react(), tailwindcss()],
});
