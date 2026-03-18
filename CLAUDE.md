# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start dev server with HMR
pnpm build        # Type-check + build for production (tsc -b && vite build)
pnpm lint         # Run ESLint
pnpm preview      # Preview production build
```

## Architecture

This is an early-stage React admin application built with:

- **React 19** with **React Compiler** enabled (via `babel-plugin-react-compiler`) — automatic memoization, avoid manual `useMemo`/`useCallback` optimizations
- **Mantine v8** as the component and styling library — use Mantine components and hooks rather than building from scratch
- **Vite 8** as the build tool with `@rolldown/plugin-babel` for React Compiler transforms

### Feature-Based Architecture

Code is organized by feature under `src/features/<feature-name>/`, not by type. Each feature directory is self-contained and may include its own components, hooks, API calls, and types. Shared utilities live in `src/lib/` and shared UI in `src/components/`.

### Key files

- `src/main.tsx` — app entry point; wraps with `MantineProvider` and `Notifications`
- `src/lib/api-client.ts` — axios instance configured with `VITE_API_URL` base URL, cookie-based auth (`withCredentials: true`), auto-shows Mantine error notifications on failure, and handles 401 redirects

### Environment variables

- `VITE_API_URL` — backend API base URL (required for API calls)

### Styling

Uses PostCSS with `postcss-preset-mantine` and `postcss-simple-vars`. Mantine CSS is imported globally in `main.tsx`.
