# Umritz IT Solutions — marketing site

Single-page site built with **Vite + Preact + TypeScript**. No UI framework, no CSS
framework: the design system lives in `src/styles.css` as custom properties with a
light/dark theme on `[data-theme]`.

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + production bundle into dist/
npm run preview  # serve the built bundle
```

## Layout

```
index.html              entry; sets the theme before first paint (no flash)
public/                 static assets served at /
  favicon.svg           brand symbol, cropped square
  apple-touch-icon.png  180px home-screen icon
  brand/                logo kit — lockup (currentColor / light / dark / mono),
                        standalone symbol, wordmark-only
src/
  main.tsx              mount point
  App.tsx               page composition + dialog state
  data.ts               all site copy — edit here, not in components
  styles.css            tokens, components, responsive rules
  components/
    Header.tsx          sticky nav, mega-dropdowns, mobile drawer, theme toggle
    Hero.tsx            rotating headline + live ERP dashboard panel
    Sections.tsx        About / Services / Industries / FAQ / CTA / Footer
    Logo.tsx            brand symbol + wordmark as inline SVG (follows the theme)
    Card.tsx  Icon.tsx  Modal.tsx  ContactForm.tsx  SearchPanel.tsx
  lib/
    theme.ts            persisted light/dark
    reveal.ts           scroll-in animations (IntersectionObserver)
    useScrollSpy.ts     highlights the nav link for the visible section
```

## Editing content

Everything the page says — services, industries, FAQs, hero slides — is in
`src/data.ts`. Adding an entry to `OFFERINGS` makes it appear in the nav dropdown,
the grid, the footer and search automatically.

Set `CONTACT_EMAIL` in `src/data.ts` once contact details are confirmed; until then
the consultation form downloads a project brief instead of opening a mail client.

## Booking

`CALENDLY_URL` in `src/data.ts` turns the "Free consultation" modal into an inline
Calendly embed; leave it empty and the modal falls back to the email/brief form.
The reason the visitor picks is sent as `a1` (Calendly's first custom question) and
as `utm_content`, so add a custom question to that event type to capture it. The
modal stays mounted after the first open so reopening does not reload the embed.

`.legacy/` holds the previous hand-written HTML/CSS/JS for reference. It is
git-ignored, so delete it whenever you like.
