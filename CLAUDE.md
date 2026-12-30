# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.

## Commands

```bash
npm run dev               # dev server on http://localhost:3000
npm run build             # production build
npm run start             # serve the production build
npx tsc --noEmit          # type check
```

There is no test framework or test script.

Linting is currently broken, so don't treat a lint failure as caused by your change:

- `npm run lint` / `lint:fix` call `next lint`, which Next 16 removed.
- Running ESLint 9 directly on the legacy `.eslintrc.json` (`ESLINT_USE_FLAT_CONFIG=false npx eslint app components lib`) crashes with a circular-structure config error. `eslint-plugin-tailwindcss`, referenced there, is also not installed.
- `.prettierrc` lists `prettier-plugin-tailwindcss`, which is not installed.

The intended style, to follow by hand: single quotes (double quotes in JSX), trailing commas, 2-space indent, 100-column width.

## Architecture

**Routing and page chrome.** `app/layout.tsx` holds the font, metadata and `ToastContainer`. `Header`, `HeaderMobile` and `Footer` are not in it: `app/(root)/layout.tsx` adds them for `/contact` and `/projects/*`, while the home page (`app/page.tsx`) sits outside the group and renders them itself. A change to the chrome's composition has to be made in both places.

**Content lives in code.** Home page copy and the featured project cards come from `components/landing/option-data.ts`, rendered by `LandingPage`. Each project also has a hand-written case study page under `app/(root)/projects/<slug>/`, with its own inline data. Adding a project means adding both. Navigation links are defined separately for desktop (`components/layout/Header.tsx`) and the mobile menu (`components/navigation/Navigation.tsx`).

**Contact form.** `app/(root)/contact/page.tsx` (client, react-hook-form) → `lib/actions/send-mail.ts` (server action) → Resend, with `components/EmailTemplate.tsx` as the body. The Zod schema in `lib/validation.ts` validates on both client and server. The action returns `{ ok, status, message }`, and the page shows it as a toast. It needs `NEXT_RESEND_API_KEY` in `.env.local` (typed in `env.type.ts`).

Form fields use `components/RHFInputs/*`, which wrap the shadcn primitives in `components/ui/` and read `control` from the surrounding `<Form>` context.

## Styling

- Tailwind v4 is configured in CSS: `app/globals.css` holds the color tokens (`@theme`) and shared classes such as `chip`, `fade-up*`, `page-wrapper` and the typography helpers.
- `tailwind.config.ts` is a v3 leftover that is **not loaded** (there is no `@config` directive). Its `xxl` breakpoint, `spotlight`/`shimmer` animations, font families and color-variable plugin have no effect. Add theme values in `globals.css`.
- The design is dark-only, mostly using arbitrary values inline (`#050506` background, cyan-300 accent).
- Use `cn` from `@/lib/utils`. `utils/cn.ts` is a duplicate.

Several animated components in `components/ui/` (3D card, beams, vortex, spotlight, tracing beam, text generate) are not imported by any page, so check for usages before assuming that editing one changes the site.
