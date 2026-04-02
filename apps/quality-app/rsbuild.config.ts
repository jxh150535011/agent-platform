import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'qualityApp',
      filename: 'remoteEntry.js',
      exposes: {
        '.': './src/app.tsx',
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
      },
    }),
  ],
  source: {
    entry: {
      index: './src/main.tsx',
    },
  },
  server: {
    port: 8001,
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