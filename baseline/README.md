# baseline

## Purpose

Reproduce the `SyntaxError: Unexpected token 'export'` that occurs when importing `resend` in a Vitest test running under `@cloudflare/vitest-pool-workers` with **Vite 8**.

This is the default setup — no workarounds applied.

## Steps to Reproduce

```bash
pnpm install
pnpm test
```

## Expected Behavior

The test should pass: `Resend` class is defined and importable.

## Actual Behavior

Test fails with:

```
SyntaxError: Unexpected token 'export'
 ❯ node_modules/.pnpm/svix@1.88.0/node_modules/svix/dist/request.js?mf_vitest_no_cjs_esm_shim:14:16
 ❯ node_modules/.pnpm/svix@1.88.0/node_modules/svix/dist/api/application.js?mf_vitest_no_cjs_esm_shim:8:19

Module SyntaxError: Unexpected token 'export' seems to be an ES Module
but shipped in a CommonJS package.
```

Vite 8's Rolldown-based resolver picks `uuid/dist/esm-browser/index.js` (ESM) instead of the CJS build, causing a syntax error when loaded via `require()` inside svix.
