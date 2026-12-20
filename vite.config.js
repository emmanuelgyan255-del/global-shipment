
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/global-shipment/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        tracking: 'tracking.html',
        admin: 'admin.html',
        contact: 'contact.html'
      }
    }
  }
});
