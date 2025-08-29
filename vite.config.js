import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  server: {
    allowedHosts: ['5129-146-196-34-132.ngrok-free.app'],
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
})
