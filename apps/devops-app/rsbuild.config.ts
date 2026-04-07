import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

// 检测启动模式：start 模式表示单独运行
const isStartMode = process.env.NODE_ENV === 'start';
const port = isStartMode ? 8002 : 9002;

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: '$devopsApp',
      filename: 'remoteEntry.js',
      exposes: {
        '.': './src/app.tsx',
      },
      // shared: ['react', 'react-dom', 'react-router-dom'],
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
      }
    }),
  ],
  server: {
    port,
    cors: { origin: '*' },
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