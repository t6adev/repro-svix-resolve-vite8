# with-plugin

## Purpose

Verify that `svixResolvePlugin` — a Vite plugin that force-redirects `svix` and `uuid` to their compiled CJS entry points — works around the Vite 8 resolution issue.

The only difference from `baseline/` is the addition of `svixResolvePlugin()` in `vitest.config.ts`.

## Steps to Reproduce

```bash
pnpm install
pnpm test
```

## Expected Behavior

The test passes.

## Actual Behavior

The test passes. The plugin bypasses Vite's default resolver for `svix` and `uuid`, ensuring the CJS builds are always used regardless of the `import`/`require` condition resolution.
