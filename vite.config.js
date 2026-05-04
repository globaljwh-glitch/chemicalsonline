import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
     allowedHosts: ['chemicalsonline.com'],
    host: '0.0.0.0',
    port: 5905, // or whatever you're using
    hmr: {
    protocol: 'wss',
    host: 'chemicalsonline.com',
    port: 443, // or your SSL port
  }

  }
})


