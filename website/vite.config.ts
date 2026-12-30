import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { dmgSHA256 } from './src/release';

if (!/^[0-9a-f]{64}$/.test(dmgSHA256)) {
  throw new Error('Set the release DMG SHA-256 in src/release.ts before building.');
}

export default defineConfig({
  base: '/StatusPerch/',
  plugins: [react()],
});
