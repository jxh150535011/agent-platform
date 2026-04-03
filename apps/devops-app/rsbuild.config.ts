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
      name: '$devopsApp',
      filename: 'remoteEntry.js',
      exposes: {
        '.': './src/app.tsx',
        './materials-list': './src/pages/materials-list/index.tsx',
      },
      shared: {
        react: {
          singleton: true,
          eager: true,
        },
        'react-dom': {
          singleton: true,
          eager: true,
        },
        'react-router-dom': {
          singleton: true,
          eager: true,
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