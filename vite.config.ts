import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    // Define env variables to be used in the app
    define: {
      'process.env.SHOPIFY_WEBHOOK_URL': JSON.stringify(env.VITE_SHOPIFY_WEBHOOK_URL),
      'process.env.GOOGLE_SHEETS_URL': JSON.stringify(env.VITE_GOOGLE_SHEETS_URL),
      'process.env.DEFAULT_LANGUAGE': JSON.stringify(env.VITE_DEFAULT_LANGUAGE)
    }
  }
})