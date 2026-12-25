import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site under the repository name, with the same capitals.
  // With a custom domain, change this to '/'.
  base: '/Wedding-Decor/',
})
