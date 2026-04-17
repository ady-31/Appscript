# Appscrip PLP (Next.js App Router)

Production-style Product Listing Page engineered with SSR, SEO, and performance-first architecture.

## Tech Stack

- Next.js 16 (App Router)
- React 19 (functional components)
- TypeScript
- CSS Modules + global design tokens

## Setup

1. Install dependencies:
   npm install
2. Run development server:
   npm run dev
3. Open:
   http://localhost:3000

## Scripts

- npm run dev: start local dev server
- npm run build: create production build
- npm run start: run production server
- npm run lint: run lint checks

## SSR Implementation

- Main route in src/app/page.tsx is a server component and fetches product data server-side.
- SSR is enforced using dynamic = "force-dynamic" to ensure pre-rendered HTML per request.
- Filtering/sorting state comes from URL search params and is applied on the server before rendering.
- Route-level loading.tsx and error.tsx provide robust loading/error UX.

## SEO Strategy

- Metadata is configured in src/app/layout.tsx with title template, description, canonical, Open Graph, Twitter, and robots.
- Structured heading hierarchy is used (single H1, section H2).
- JSON-LD ItemList schema is generated from real product data in src/utils/seo.ts and injected in src/app/page.tsx.
- Product images include explicit alt text from normalized product data.

## Performance Optimizations

- Next.js Image component with responsive sizes and lazy loading behavior.
- API responses are normalized once in src/utils/product.ts.
- DOM size is kept compact by composable UI primitives.
- Expensive client-side option generation is memoized in FiltersSidebar.
- CSS Modules scope styles tightly and avoid runtime style overhead.

## Accessibility

- Semantic structure: header, nav, main, sections, article, form controls.
- Labeled form controls and aria-label support where needed.
- Keyboard-friendly filtering interactions through native select and button elements.
- Live result count updates via aria-live.

## Bonus Features Included

- Skeleton loading UI (src/components/SkeletonGrid.tsx)
- Filter + sorting controls with URL-driven state

## Deployment Notes

This project is deployment-ready for Vercel or Netlify.

- Build command: npm run build
- Start command: npm run start
- No environment variables are required for the public FakeStore API.

If deploying behind a strict CSP, allow images from https://fakestoreapi.com.
