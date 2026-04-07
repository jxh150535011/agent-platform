import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'host',
      remotes: {
        $qualityApp: '$qualityApp@http://localhost:9001/mf-manifest.json',
        $devopsApp: '$devopsApp@http://localhost:9002/mf-manifest.json',
      },
      // shared: ['react', 'react-dom', 'react-router-dom'],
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
  server: {
    port: 8000,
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