// Import Vite's defineConfig function to type-safe configuration
import { defineConfig } from 'vite' 
import react from '@vitejs/plugin-react' // Import React plugin for Vite to handle React-specific features
import tailwindcss from '@tailwindcss/vite' // Import Tailwind CSS plugin for Vite integration
import path from 'path'; // handle file system paths

// https://vite.dev/config/
export default defineConfig({
  // Configure Vite plugins
  plugins: [
      react(),
      tailwindcss(),
  ],
  // Configure module resolution
  resolve: {
    // Set up path aliases for easier imports
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@comp': path.resolve(__dirname,'src/components'),
    },
  },
})
