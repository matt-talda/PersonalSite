# AGENTS.md

Guide for working effectively in this Personal Site codebase.

## Project Overview

This is a personal portfolio website built with **Astro 7** and **Tailwind CSS v4**. It's a static site generator optimized for content-focused sites with minimal JavaScript.

## Essential Commands

```bash
# Development
npm run dev              # Start dev server at localhost:4321
npm install              # Install dependencies

# Production
npm run build            # Build for production (output in ./dist/)
npm run preview          # Preview production build locally
```

## Code Organization

```
src/
├── assets/       # Static assets (SVG images)
├── components/   # Reusable Astro components (currently empty)
├── icons/        # SVG icon files used by astro-icon
├── layouts/      # Layout templates (Layout.astro)
├── pages/        # Route pages (index.astro)
├── scripts/      # Client-side JavaScript utilities
└── styles/       # Global styles (global.css)
```

## Key Architectural Patterns

### Astro Layout System
- Single `Layout.astro` serves as the base template for all pages
- Uses `<slot />` to render page content
- Layout contains header, navigation, and sidebar components
- JavaScript in Layout handles hamburger menu toggle with CSS transitions

### Client-Side JavaScript Strategy
- Minimal JS approach typical for Astro
- Inline `<script>` tags in Astro components for client-side interactions
- Uses `aria-*` attributes for accessibility-driven CSS transitions
- Responsive behavior handled via `window.matchMedia` event listeners

### Icon Management
- Uses `astro-icon` package for icon components
- Icons imported via `<Icon name="github" size={48} />`
- Custom SVG icons stored in `src/icons/` as fallback assets

## Styling Approach

### Tailwind CSS v4
- Uses Tailwind CSS v4 with the new `@import "tailwindcss"` syntax
- Configured via `@tailwindcss/vite` plugin in astro.config.mjs
- Utility-first approach with Tailwind classes throughout
- Custom fonts loaded from Google Fonts (Noto Sans, Pacifico, Titan One)

### Custom CSS
- `src/styles/global.css` only contains the Tailwind import
- All styling is done via Tailwind utility classes
- Custom animations/transitions applied inline via Tailwind

## Naming Conventions

- **Components**: PascalCase with `.astro` extension
- **Pages**: kebab-case filenames map to route paths
- **JavaScript functions**: camelCase
- **CSS classes**: kebab-case (Tailwind convention)
- **Icons**: kebab-case in Icon component names

## Testing Approach

**No formal testing infrastructure is configured.** The project relies on Astro's built-in type checking and linting.

To add tests:
- Astro supports Vitest with `@astrojs/test`
- Client-side JavaScript can be tested with Vitest or Playwright

## Important Gotchas

### 1. Throttle Function `this` Parameter in `src/scripts/utilities.ts`
The `throttle` function requires an explicit `this` type annotation to satisfy TypeScript's strict mode. The `this` parameter cannot be omitted and must be typed:

```typescript
// CORRECT - include 'this: any' for utility functions that use apply()
return function (this: any, ...args : Parameters<typeof fn>) { ... }
```

### 2. Astro Component Type Annotations
TypeScript types in Astro components use type assertions (`as`) for DOM elements:
```astro
<button as HTMLButtonElement>...</button>
// or in <script> tags:
const button = document.getElementById('x') as HTMLButtonElement;
```

### 3. CSS Transition Classes
The sidebar uses aria-driven transition classes that must be applied correctly:
- `aria-hidden:translate-x-full` - transforms when aria-hidden is true
- `aria-hidden:invisible` - sets visibility when aria-hidden is true
- These rely on CSS custom properties from Tailwind's aria plugin

### 4. Fragment Imports
Astro components that don't return a root element are fragments and must be imported with:
```astro
import Layout from '../layouts/Layout.astro';
// Not: import Layout from '../layouts/Layout'
```

### 5. Astro Icon Component Classes
When using `astro-icon`, the `class` prop receives a string that becomes a class selector:
```astro
<Icon name="x" size={48} class={"hidden group-aria-expanded:block"} />
```
This renders as `class="hidden group-aria-expanded:block"`

### 6. TypeScript Strict Mode
The `tsconfig.json` extends `astro/tsconfigs/strict`, which enables:
- Strict type checking
- No implicit any
- All CSS classes in JSX must be valid (or use `class="..."` strings)

## Development Workflow

1. **Start dev server**: `npm run dev`
2. **Make changes**: TypeScript checking happens on save
3. **Build for production**: `npm run build`
4. **Preview build**: `npm run preview`

## Adding New Pages

1. Create `src/pages/[slug].astro`
2. Import and use the Layout:
```astro
---
import Layout from '../layouts/Layout.astro';
---
<Layout>
  <main>
    <h1>Page Title</h1>
    <!-- Content -->
  </main>
</Layout>
```

## Adding New Components

1. Create `src/components/ComponentName.astro`
2. Export as default:
```astro
export default function Component() {
  return <div>Content</div>;
}
```
3. Import in pages/layouts

## Environment Variables

No environment variables are currently configured. Astro supports `.env` files for both client (`VITE_` prefixed) and server-side variables.

## Build Output

Production builds are output to `dist/` directory. This is a static site ready for deployment to any static hosting platform (Vercel, Netlify, GitHub Pages, etc.).
