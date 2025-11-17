# React Query Demo — Bookmarks

This demo shows React Query usage: fetching, caching, mutations, optimistic updates, and query invalidation — inspired by "Why you want React Query" by TkDodo.

Endpoints required (already created by you):
- GET http://localhost:3001/categories
- GET http://localhost:3001/bookmarks/:category
- POST http://localhost:3001/bookmarks/:category
- DELETE http://localhost:3001/bookmarks/:category/:id

How to run:

1. Install dependencies

```bash
cd /path/to/react-fetching
npm install
```

2. Start your backend (make sure it's running at http://localhost:3001)

3. Start the app

```bash
npm run dev
```


Alternative API helper
 - `src/apiFetch.js` mirrors `src/api.js` but uses the native Fetch API (no axios). You can swap imports to demo differences between fetch and axios in your examples.
Style: minimal and clean — the UI prioritizes learning concepts over cosmetics. You can style it further in `src/App.css`.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
