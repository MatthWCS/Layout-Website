import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@apiSlice": "/src/store/apiSlice",
      "@constants": "/src/constants",
      "@context": "/src/context",
      "@hooks": "/src/hooks",
      "@layout": "/src/components/layout",
      "@pages": "/src/pages",
      "@shared": "/src/components/shared",
      "@slice": "/src/store/slice",
      "@ui": "/src/components/ui",
      "@utils": "/src/utils",
    }
  }
})
