# V&G Overseas Education and UK Tourist Visa — Preview Website

A static HTML, CSS, and vanilla JavaScript website built for **V&G Overseas Education and UK Tourist Visa** (Meerut Cantt, Uttar Pradesh) with zero build steps or external package dependencies.

## Project Structure

- `index.html` — Semantic page markup, LocalBusiness (`EducationalOrganization`) JSON-LD, Open Graph tags, and `noindex, nofollow` preview protection.
- `styles.css` — Responsive, mobile-first layout, sampled palette tokens, typography, and scroll-reveal animations.
- `content.js` — Single source of truth for all business copy, wordmark, phone/WhatsApp links, hours, countries, services, steps, and public ratings.
- `script.js` — Hydrates `index.html` from `content.js`, handles the WhatsApp enquiry form, mobile drawer, theme toggle, and scroll reveals.
- `robots.txt` — Blocks search engine indexing during preview (`Disallow: /`).
- `TODO.md` — Missing business details and pre-launch checklist.
- `reference/` — Original design reference recording, extracted frames, and `design-notes.md`.

## Editing Business Content

Edit `content.js` directly to update any text, phone number, WhatsApp link, office hours, ratings, services, or country notes.

## Local Preview

Serve the root folder with any static HTTP server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploying to Vercel

This site requires **no build step** and deploys as-is:

1. **Via Vercel Dashboard (Git):**
   - Push this folder to a Git repository (GitHub, GitLab, or Bitbucket).
   - Import the project in [Vercel](https://vercel.com/new).
   - Set **Framework Preset** to `Other`.
   - Leave **Build Command** empty and **Output Directory** as `.` (or blank).
   - Click **Deploy**.
2. **Via Vercel CLI:**
   ```bash
   npx vercel
   ```
   Follow the prompts, keeping default root output settings.

> **Before going live:** Remove the preview banner in `index.html` / `content.js`, remove `<meta name="robots" content="noindex, nofollow">`, and update `robots.txt` to allow indexing once the business approves the final site.
