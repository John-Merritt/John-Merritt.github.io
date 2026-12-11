# John Merritt — personal website

React + Vite, JavaScript, CSS and React Router. No backend or API keys required.

## Run locally

Requires Node.js 20+ (Node 22 recommended).

```sh
npm install
npm run dev
```

Production: `npm run build` then `npm run preview`. Deploy `dist` to Cloudflare Pages (build command `npm run build`, output `dist`). The included `_redirects` supports direct URLs and refreshes. On another host configure an SPA fallback to index.html.

## Edit content

- `src/data/site.json`: about text, contact details, photo and feature flags.
- `src/data/resume.json`: resume content.
- `public/John-Merritt-Resume.pdf`: original downloadable resume. Replace it whenever updating the resume JSON.
- `src/data/projects.json`: project list. Each entry needs a unique `id`, `name`, `description`; optional `image`, `fallbackImage`, `url`, `tags`. Omit `url` for a non-clickable card.
- `src/styles.css`: styling and responsive layout.

## Enable Projects

Change `"projectsEnabled": false` to `"projectsEnabled": true` in `src/data/site.json`. This enables both navigation and the route. When disabled, the route displays the not-found page. This is a UI flag, not a confidentiality mechanism.

## Images and content checks

The supplied childhood photograph is bundled at `public/images/profile.webp`. Change `aboutPhoto` in `src/data/site.json` to replace it. The landscape image is displayed in full beside the introduction on large screens and below it on smaller screens.

RoadSkill uses Google's public favicon lookup, with an original local road icon as fallback. The actual site's favicon could not be retrieved directly. For no external image request, download the desired favicon into `public/images/` and update the project image path accordingly.

The replacement resume lists phone `883-9740` without an area code; this was retained exactly. Verify it before publishing. The original PDF is included unchanged. About wording avoids claiming a current location that may be outdated.

Build was not executed because dependency downloads are unavailable in the creation environment. Run the commands above to verify locally.

## Navigation scroll fix

Route changes now focus the main content with `preventScroll: true`, then explicitly reset the window scroll position before paint using `useLayoutEffect`. This prevents focus from moving the header out of view on long pages while preserving keyboard navigation.
