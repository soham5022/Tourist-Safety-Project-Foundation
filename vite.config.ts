import { defineConfig } from 'vite';
import { receiver } from './server/receipts'
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), {
    name: 'event-receipts',
    configureServer(server) { server.middlewares.use('/api/event-receipts', receiver()) },
    configurePreviewServer(server) { server.middlewares.use('/api/event-receipts', receiver()) }
  }],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: '127.0.0.1',
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/*.sqlite*'] },
  },
});
