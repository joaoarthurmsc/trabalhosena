import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Esta configuração abaixo resolve o erro "global is not defined" definitivamente
  define: {
    global: 'window',
  },
})