import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

// 检测启动模式：start 模式表示单独运行
const isStartMode = process.env.NODE_ENV === 'start';
const port = isStartMode ? 8001 : 9001;

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: '$qualityApp',
      filename: 'remoteEntry.js',
      exposes: {
        '.': './src/app.tsx',
        './data-dashboard': './src/pages/data-dashboard/index.tsx',
        './js-errors': './src/pages/js-errors/index.tsx',
        './automated-tests': './src/pages/automated-tests/index.tsx',
      },
      shared: {
        react: {
          singleton: true,
          eager: false,
        },
        'react-dom': {
          singleton: true,
          eager: false,
        },
        'react-router-dom': {
          singleton: true,
          eager: false,
        },
      },
    }),
  ],
  source: {
    entry: {
      index: './src/main.tsx',
    },
  },
  server: {
    port,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  output: {
    target: 'web',
  },
  resolve: {
    alias: {
      '@': './src',
    },
  },
});