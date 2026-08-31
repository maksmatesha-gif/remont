import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base is set to './' so the build works when dropped into any
// subdirectory on a PHP shared host (e.g. public_html/).
export default defineConfig({
  plugins: [react()],
  base: './',
})
