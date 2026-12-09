import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  base: './',
  resolve: { alias: [{ find: /^react-native$/, replacement: 'react-native-web' }] },
  build: {
    outDir: mode === 'demo' ? '.demo-build' : 'dist',
    assetsInlineLimit: mode === 'demo' ? Number.MAX_SAFE_INTEGER : 4096,
    cssCodeSplit: false,
    modulePreload: false,
  },
}));
