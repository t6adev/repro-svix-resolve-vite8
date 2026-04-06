# vite7

## Purpose

Verify that the same test **passes** when Vite is pinned to v7 (enhanced-resolve based resolver), proving the issue is a Vite 7 → 8 regression.

The only difference from `baseline/` is `pnpm.overrides` pinning `vite` to `~7.3.1`.

## Steps to Reproduce

```bash
pnpm install
pnpm test
```

## Expected Behavior

The test passes.

## Actual Behavior

The test passes. Vite 7's enhanced-resolve correctly honors the `isRequire` flag from `@cloudflare/vitest-pool-workers` and resolves `uuid` to its CJS build (`dist/index.js`).
