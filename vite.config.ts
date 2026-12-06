import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://<user>.github.io/Nova/ on GitHub Pages
export default defineConfig({ base: '/Nova/', plugins: [tailwindcss(), react()] })
