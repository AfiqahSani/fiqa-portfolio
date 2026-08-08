import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/fiqa-portfolio/',
  plugins: [vue(), tailwindcss()],
  server: {
    port: 8000,
  },
})