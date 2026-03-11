# Direct Ya Architecture

## Summary
- Next.js App Router with localized routes under `/{locale}`.
- Domain-first organization under `src/modules`.
- Mock repositories and persisted Zustand stores to simulate a production flow without external services.

## Migration Path
- Replace Zustand-backed mock repositories with Supabase or API adapters.
- Keep UI components unchanged while services continue to call the same repository contracts.
- Move auth guard enforcement from client-side demo guards to server or middleware once backend exists.
