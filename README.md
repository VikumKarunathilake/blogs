# Vikum's Blog

A React, TypeScript, and Tailwind blog published as a prerendered static site to
GitHub Pages at <https://vikumkarunathilake.github.io/blogs>.

## Development

Use Node.js 24 or later. Install dependencies and start the Vite development server:

```sh
npm ci
npm run dev
```

## Production build

The build reads the Markdown files in `about.md`, `index.md`, and `_posts/`,
then generates static, prerendered pages in `dist/`:

```sh
npm run build
```

Use `npm run preview` to serve the production build locally.
