@AGENTS.md

# PropertyHub - Project Notes for Claude

> Read this file first in every session. Update it whenever you change branding,
> the theme, or any decision listed below.

## 1. What this project is
Real-estate website + admin dashboard (formerly "Aristo Real Estate Consultants",
**rebranded to PropertyHub**). Next.js 16 (App Router), React 19, Prisma 7 + PostgreSQL,
better-auth, Bootstrap 5 + SCSS (Realton template), Cloudflare R2 uploads, Leaflet maps.

Route groups: `app/(frontend)` public site, `app/(admin)/dashboard` admin, `app/(auth)` login/signup.

## 2. Golden rule of the rebrand
**Only branding changed: name, logo, colours, copy. NO functional change.**
No logic, routes, API, Prisma schema, services or data-fetching were touched.
Do not "improve" behaviour while doing visual work.

## 3. Brand palette (single source of truth)
| Purpose    | Name           | Hex       | CSS variable (legacy alias)                    |
|------------|----------------|-----------|------------------------------------------------|
| Primary    | Midnight Navy  | `#142438` | `--ph-navy`, `--primary-color`, `--headings-color`, `--main-color` |
| Secondary  | Slate Blue     | `#304B68` | `--ph-slate`, `--secondary-color`              |
| Accent     | Champagne Gold | `#C5A46D` | `--ph-gold`, `--accent-color`                  |
| Background | Warm White     | `#F7F6F2` | `--ph-bg`, `--bg-warm` (body background)       |
| Surface    | White          | `#FFFFFF` | `--ph-surface` (cards, header)                 |
| Text       | Charcoal       | `#252B33` | `--ph-text`, `--text-color` (body text)        |

Rules of use:
- Navy = buttons, tags, active tabs, footer, headings, dark sections.
- Gold = accents: highlight words, icons, hover sweep, active indicators, text on navy.
- Never put navy text/icons on a navy background (use gold or white).
- Gold on white fails contrast for small text - use it for icons/large headings only.

## 4. Theme system (where colours live)
1. `:root` tokens: top of `_styles/scss/_style.scss` (change palette here first).
2. `_styles/scss/_propertyhub-theme.scss` - brand overrides, imported LAST in
   `_styles/scss/main.scss` (gold accents, dark-section fixes, hover states). Put new
   brand tweaks here instead of editing the 10k-line `_style.scss`.
3. Component CSS modules / inline styles still hold some hex values
   (`components/auth/*.module.css`, `EMICalculator.module.css`, `ContactPageForm.tsx`,
   `lib/react-select-styles.ts`, `app/(admin)/dashboard/dashboard.css`) - already mapped to the palette.
4. Not rebranded on purpose: semantic colours (star-rating yellow `#FBBC04`, review
   colours, green status `#5bbb7b`) and neutral greys.

Fonts were NOT changed (Poppins + DM Sans via `next/font` in `app/(frontend)/layout.tsx`).

## 5. Logo & icon assets
`public/assets/images/logo/`
- `propertyhub-logo.png` - full logo, transparent bg (light backgrounds: header, mobile menu, about, cards)
- `propertyhub-logo-white.png` - navy parts turned white, gold kept (dark backgrounds: footer, dashboard sidebar, auth page)
- Source file given by client: `Elegant_PropertyHub_Real_Estate_Logo.png`
- `app/favicon.ico`, `app/apple-icon.png` - building mark on a navy tile
- Old `aristo-logo*.png` files were deleted (unused).

## 6. Content changes made
- All visible "Aristo Real Estate Consultants / Aristo" -> "PropertyHub" (header, footer, copyright,
  sidebar card, mobile menu, about, team, contact map title, gallery alt, page titles, headings).
- `lib/legal-info.ts` company name -> "PropertyHub".
- About page "Our Logo" paragraph rewritten to describe the NEW logo (old text explained the A/E house mark).
- `app/layout.tsx` now has default metadata (title "PropertyHub") + `themeColor`.
- `package.json` / lockfile name -> `propertyhub`.

## 7. Deliberately left unchanged - NEEDS OWNER DECISION
These are real-world identifiers, not branding, so they were not invented/replaced:
- Email/domain `info@aristouniversal.com`, `https://aristouniversal.com`
  (`lib/legal-info.ts`, `components/frontend/common/footer/ContactMeta.tsx`)
- Social links (Facebook, Instagram, LinkedIn, YouTube, X, Threads) are generic placeholder URLs (no Aristo handles) - add real PropertyHub handles
  (`components/frontend/common/header/HeaderIcons.tsx`, `.../footer/Social.tsx`)
- Phone, address, MahaRERA no. `A51700036861`, "grievance officer: TODO" (`lib/legal-info.ts`)
- Team page founders' story, "established 1999", "forty years" (Aristo names removed from `team/page2.tsx`).
- Hero tagline "Turning Dreams Into Address" (`components/frontend/home/hero/Hero.tsx`)
- `birla-taranya.webp` banner (third-party project)
- Existing database content (blogs, agents) may still mention Aristo - check in dashboard.
- `prisma/migrations/20260713161921_aristo_projects_schema` folder name kept: renaming breaks Prisma migration history.
- Google Maps embed on contact page still points to the old office location (same address).

## 10. Demo mode (read-only admin for recruiters) - added 2026-12-04
This is the ONE intentional functional addition after the rebrand (owner asked for it).
Goal: portfolio visitors/recruiters can see the admin dashboard but cannot change anything.
- "View Admin Dashboard Demo" button on `/login` (`components/auth/LoginForm.tsx`) + gold "Admin Demo" pill in footer (`Copyright.tsx`) + floating "View Admin Demo" badge on all public pages (`components/frontend/common/AdminDemoBadge.tsx`, mounted in `app/(frontend)/layout.tsx`) log in as the public demo user.
- Demo user = email in `NEXT_PUBLIC_DEMO_EMAIL` (default `demo@propertyhub.com`), password `NEXT_PUBLIC_DEMO_PASSWORD`. Public on purpose. Created once with `npx tsx scripts/create-demo-user.ts`.
- `lib/demo.ts`: `DEMO_EMAIL`, `isDemoEmail()`. `lib/session.ts`: `requireAdminWrite()` = must be logged in AND not demo.
- EVERY write server action (`app/(admin)/dashboard/*/actions.ts`: create/update/delete) calls `await requireAdminWrite()` first. Any NEW write action must do the same.
- `app/api/upload/route.ts` also calls `requireAdminWrite()` (the old `x-internal-api-key` is public in the browser bundle, so it is not real protection).
- `lib/auth.ts`: public sign-up is disabled (`disableSignUp` unless `ALLOW_SIGNUP=true`); a before-hook stops the demo user from change-password / update-user / delete-user etc. `/signup` redirects to `/login`.
- `components/dashboard/DemoBanner.tsx` is shown on all dashboard pages for the demo user only.
- To create another real admin: set `ALLOW_SIGNUP=true` temporarily (or run a script like `create-demo-user.ts`), then remove it.
- Never commit `.env`. Use `.env.example` as the template.

## 8. Working agreements
- Windows line endings (CRLF) are used in many files - preserve them when editing.
- Next.js here is a newer version than most training data: check `node_modules/next/dist/docs/` first (see AGENTS.md).
- Verify after changes: `npm run lint`, `npx tsc --noEmit`, `npx next build` (needs `DATABASE_URL`).
- After any visual change, check: header, hero search tabs, listing cards/tags, footer (dark), login page, dashboard sidebar.

## 9. Changelog
- 2026-11-26: Rebrand Aristo -> PropertyHub (name, logo, palette, copy, favicon, this file).
- 2026-12-04: Reviews are now STATIC (`data/testimonials.json` -> `services/testimonial-service.ts` `getTestimonials()`); Google Places code, rating header and "View all Google reviews" button removed. Reels badge moved from card top to above the title (was covering thumbnail headline). Aristo leftovers cleaned (image renamed `propertyhub-why-choose.jpeg`, old logos deleted, team text, contact map comment).
- 2026-12-04: Added read-only DEMO MODE for recruiters (section 10): demo login button, `requireAdminWrite()` guard on all write actions + upload route, public sign-up disabled, demo banner, `scripts/create-demo-user.ts`, `.env.example`.
