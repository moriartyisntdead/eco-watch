import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue'; // ПЕРЕВІРТЕ ЦЕЙ РЯДОК
import Components from 'unplugin-vue-components/vite';
import AutoImport from 'unplugin-auto-import/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [
    vue(),
    // Налаштування автоімпорту функцій (ref, computed тощо)
    AutoImport({
      imports: ['vue', 'vue-router'],
      dts: 'src/auto-imports.d.ts',
    }),
    // Налаштування автоімпорту компонентів
    Components({
      dirs: ['src/components', 'src/views'],
      extensions: ['vue'],
      dts: 'src/components.d.ts',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
