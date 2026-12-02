import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages 배포 시 리포지토리 이름으로 변경하세요
  // 예: https://username.github.io/repo-name/ → base: '/repo-name/'
  base: process.env.VITE_TARGET === 'artifact' ? './' : process.env.NODE_ENV === 'production' ? '/AIEdu/' : '/',
  plugins: [
    react(),
    {
      // 아티팩트 빌드: 외부 글꼴·GitHub Pages 리다이렉트 스크립트를 빼고 제목을 가이드북 이름으로
      name: 'artifact-html',
      transformIndexHtml(html) {
        if (process.env.VITE_TARGET !== 'artifact') return html;
        return html
          .replace(/<link[^>]*pretendard[^>]*\/>/s, '')
          .replace(/<script>[\s\S]*?<\/script>/, '')
          .replace(/<title>.*?<\/title>/, '<title>클로드 입문 가이드북</title>')
          .replace('<link rel="icon" type="image/svg+xml" href="/vite.svg" />', '');
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/styles': path.resolve(__dirname, './src/styles'),
      '@/utils': path.resolve(__dirname, './src/utils'),
      '@/types': path.resolve(__dirname, './src/types'),
      '@/contexts': path.resolve(__dirname, './src/contexts'),
      '@/hooks': path.resolve(__dirname, './src/hooks'),
      '@/data': path.resolve(__dirname, './src/data'),
      '@/pages': path.resolve(__dirname, './src/pages'),
    },
  },
  define: {
    global: 'globalThis',
    'process.env': {},
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: process.env.VITE_TARGET === 'artifact' ? 'dist-artifact' : 'dist',
    sourcemap: process.env.VITE_TARGET !== 'artifact',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          cloudscape: [
            '@cloudscape-design/components',
            '@cloudscape-design/global-styles',
          ],
        },
      },
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis',
      },
    },
    include: ['buffer'],
  },
});
