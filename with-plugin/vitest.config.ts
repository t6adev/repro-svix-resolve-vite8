import { createRequire } from 'node:module';
import { resolve } from 'node:path';

import { cloudflareTest } from '@cloudflare/vitest-pool-workers';
import { defineConfig } from 'vitest/config';

const require = createRequire(import.meta.url);

const resendDir = resolve(require.resolve('resend'), '..');
const svixReq = createRequire(resolve(resendDir, '_'));
const svixDistPath = svixReq.resolve('svix');
const svixDir = resolve(svixDistPath, '..');
const uuidDistPath = createRequire(resolve(svixDir, '_')).resolve('uuid');

function svixResolvePlugin() {
  return {
    enforce: 'pre' as const,
    name: 'svix-resolve',
    resolveId(source: string) {
      if (source === 'svix') {
        return { id: svixDistPath, moduleSideEffects: false };
      }
      if (source === 'uuid') {
        return { id: uuidDistPath, moduleSideEffects: false };
      }
    },
  };
}

export default defineConfig({
  plugins: [
    svixResolvePlugin(),
    cloudflareTest({
      wrangler: { configPath: './wrangler.jsonc' },
    }),
  ],
  test: {
    include: ['*.test.ts'],
  },
});
