# TypeScript

## TypeScript style

- Keep logic in one function unless a helper is genuinely composable or reused.
- Avoid `any`. Rely on type inference and omit redundant annotations except on exports or where clarity requires them.
- Always use `const` over `let` or `var`. Use ternaries or early returns instead of reassignment.
- Avoid `else` branches; prefer early returns.
- Avoid unnecessary destructuring; use dot notation (`obj.a`) to preserve context.
- Prefer functional array methods (`map`, `filter`, `flatMap`) with type guards over `for` loops.
- Avoid `try`/`catch` where possible.
- Prefer short, clear 1-2 word names for locals, parameters, and helpers (`timeout`, `state`, `buildTx`, `fetchItem`). Avoid cryptic 1-3 letter abbreviations outside a tiny local scope, and inline single-use variables when readable.
