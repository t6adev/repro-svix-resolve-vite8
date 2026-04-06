# repro-svix-resolve-vite8

Minimal reproduction for a module resolution issue in `@cloudflare/vitest-pool-workers` when used with **Vite 8**.

## Problem

When a CJS package calls `require()` on a dependency that has `browser` exports with both `import` and `require` conditions, Vite 8's Rolldown-based resolver incorrectly picks the `import` (ESM) entry instead of the `require` (CJS) entry. This causes `SyntaxError: Unexpected token 'export'` at runtime in the workerd environment.

The issue does **not** occur with Vite 7, which uses enhanced-resolve and correctly honors the `isRequire` flag from `@cloudflare/vitest-pool-workers`.

### Dependency chain triggering the issue

```
test code → resend (ESM) → svix (CJS) → require("uuid")
                                          ↓
                              uuid exports:
                                node:    { require: CJS ✅, import: ESM }
                                browser: { require: CJS ✅, import: ESM ❌ }
```

`@cloudflare/vitest-pool-workers` removes the `node` condition and adds `browser`, so the `browser` branch is matched. Within that branch, Vite 8 selects `import` instead of `require`, loading the ESM build into a CJS context.

### Root cause

`@cloudflare/vitest-pool-workers` passes `isRequire` via `custom: { "node-resolve": { isRequire: true } }` — an API that Vite 7's enhanced-resolve understood. Vite 8's Rolldown-based resolver uses `resolveOpts.kind === "require-call"` instead and does not read the `custom` field.

## Patterns

| Pattern | Vite | Workaround | Result |
|---------|:----:|:----------:|:------:|
| [baseline](./baseline/) | 8 | None | ❌ Fails |
| [vite7](./vite7/) | 7 | None | ✅ Passes |
| [with-plugin](./with-plugin/) | 8 | svixResolvePlugin | ✅ Passes |

## Reproduce

```bash
# Fails — Vite 8, no workaround
cd baseline && pnpm install && pnpm test

# Passes — Vite 7
cd vite7 && pnpm install && pnpm test

# Passes — Vite 8 with workaround plugin
cd with-plugin && pnpm install && pnpm test
```

## Workaround

Add a Vite plugin that force-resolves the affected packages to their CJS entry points. See [`with-plugin/vitest.config.ts`](./with-plugin/vitest.config.ts) for the full implementation.

## Versions

- Node.js: v24
- pnpm: 8.11.0
- vitest: 4.1.2
- @cloudflare/vitest-pool-workers: 0.14.0
- vite: 8.0.5 (broken) / 7.3.x (works)
- resend: 6.10.0, svix: 1.88.0, uuid: 10.0.0
