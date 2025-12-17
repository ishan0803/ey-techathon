import { defineConfig, searchForWorkspaceRoot } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
  server: {
    port: 8080, // Matches your current port
    host: "0.0.0.0",
    fs: {
      allow: [
        // CRITICAL FIX: Allow serving files from the project root
        searchForWorkspaceRoot(process.cwd()),
      ],
    },
  },
})