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
  // Cross-domain proxy configuration (solves CORS issues)
  server: {
    proxy: {
      // 1. Matches all frontend requests starting with "/api" (customizable prefix, e.g., "/backend")
      "/api": {
        // 2. Base address of the backend API (your backend address)
        target: "https://task-backend-925111840449.australia-southeast2.run.app",
        // 3. Enable proxy: Change "Origin" in request headers to backend domain (critical for bypassing CORS checks)
        changeOrigin: true,
        // 4. Path rewriting (adjust according to actual backend API paths; core is to ensure correct forwarded path)
        rewrite: (path) => path, // Your backend API includes "/api" prefix, so no need to remove it - keep path as is
      },
    },
  },

  // Configure module resolution
  resolve: {
    // Set up path aliases for easier imports
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@comp': path.resolve(__dirname,'src/components'),
    },
  },
})
