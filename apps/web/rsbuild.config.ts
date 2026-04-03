import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'host',
      remotes: {
        $qualityApp: '$qualityApp@http://localhost:9001/remoteEntry.js',
        $devopsApp: '$devopsApp@http://localhost:9002/remoteEntry.js',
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
    port: 8000,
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