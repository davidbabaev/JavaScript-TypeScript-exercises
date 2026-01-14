import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        // Add your projects here:
        // project1: resolve(__dirname, 'src/projects/project1/index.html')        // project2: resolve(__dirname, 'src/projects/project2/index.html'),
      }
    }
  }
});