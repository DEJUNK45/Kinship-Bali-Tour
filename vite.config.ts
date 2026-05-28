import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000
  },
  define: {
    'process.env.API_KEY': JSON.stringify(process.env.VITE_API_KEY || 'dummy_api_key')
  }
})
