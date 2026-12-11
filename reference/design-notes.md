# Design Reference Notes

**Source Recording:** `reference/Screen Recording 2026-12-05 211936.mp4`  
**Video Metadata:** 1918 × 868 px, 30.0 fps, 2,819 frames, 93.97 seconds.  
**Note on Recorded Brand:** Although the brief referred to a demo named "Oakbridge", the screen recording actually captures a Framer demo site branded **"Openbrief"** (`ovo-openbrief.framer.website`). All observations below are taken strictly from the extracted frames in `reference/frames/`.

---

## 1. Site Structure & Sections in Order

The recording scrolls through the **Home** page (0:00–0:33), then navigates through **Services** (0:34–0:57), **Approach** (0:58–1:12), **Insights** & article view (1:13–1:24), and **Contact** (1:25–1:33).

### Home Page (0:00–0:33)
1. **Top Floating Header (`frame_t000_00_1fps.png` – `frame_t032_00_1fps.png`)**
   - Full-width rounded pill bar inset from the top/sides (`border-radius: 999px` / ~40px).
   - Left: circular dark-green mark with lime-green inner dot + brand wordmark (`Openbrief`).
   - Center: 5 horizontal text links (`Services`, `About`, `Approach`, `Insights`, `Contact`).
   - Right: circular bordered icon button (crescent moon) + dark pill CTA (`Book a call` with a lime-green circular arrow icon on the right).
2. **Hero Banner (`frame_t003_46_scene.png`)**
   - Large rounded container (`border-radius: ~24px`), inset ~16–20px from left/right viewport edges, full atmospheric dark-green nature landscape photo with subtle dark overlay for contrast.
   - Left column (~60%):
     - Frosted pill badge with small lime dot + short category label.
     - Large display headline mixing geometric sans-serif with an italic serif emphasis word (`Clarity for the decisions that *shape* what's next.`).
     - 2-line muted white/cream lead paragraph.
     - 2 side-by-side pill buttons: solid lime-green primary button with dark circular arrow icon + translucent dark frosted secondary button.
   - Bottom-right overlay card (~340px wide):
     - Frosted dark-green glass card (`backdrop-filter: blur`), thin subtle border, `border-radius: ~20px`.
     - Top row: overlapping circular avatars on left + green-tinted `• OPEN` pill badge on right.
     - Heading, 3-line availability note, thin horizontal hairline divider, bottom action row (`Start a conversation` + white circular icon).
3. **Trust / Logo Strip (`frame_t005_00_1fps.png`)**
   - Two-part horizontal band on the warm cream page background:
     - Left: 2-line muted caption (`Trusted by leadership teams at ambitious companies`).
     - Right: horizontal row of monochrome muted grey marks.
   - Thin horizontal divider line underneath.
4. **Section `(01)` Intro Statement & Key Numbers (`frame_t007_00_1fps.png` – `frame_t009_00_1fps.png`)**
   - 2-column asymmetric split (`~28%` left / `~72%` right).
   - Left: small uppercase tracked eyebrow `(01) WHO WE ARE`.
   - Right: large multi-line editorial statement where the opening sentence is dark ink (`#101E15`) and the second sentence is softer muted grey (`#9CA29B`).
   - Below the statement (aligned with the right column): 3-column stat row with thin vertical left borders (`1px solid`), large tabular numerals, and 2-line caption underneath each.
5. **Section `(02)` Services / Focus Cards (`frame_t010_00_1fps.png` – `frame_t016_63_scene.png`)**
   - Header row: left `(02) SERVICES` eyebrow + large two-line headline with italic serif accent word (`Advisory built for the *pivotal* moments.`); right 3-line intro paragraph aligned at the bottom/middle.
   - 3-column equal-width tall card grid (`gap: ~20px`, `border-radius: ~24px`, generous vertical height ~380–420px):
     - **Card 01:** Light sage-grey (`#E6E9DF`), white circular icon top-left, muted `01.` top-right, bottom-anchored title, 2-line description, and 3 small pill tags.
     - **Card 02:** Deep forest green (`#20402C`), frosted green circular icon with lime stroke, `02.`, white title, light muted description, 3 dark bordered pill tags.
     - **Card 03:** Deep charcoal-green (`#101E15`), frosted dark circular icon with white stroke, `03.`, white title, light muted description, 3 dark bordered pill tags.
6. **Section `(03)` Dark Photo Impact Band (`frame_t017_00_1fps.png` – `frame_t019_00_1fps.png`)**
   - Full-width rounded card (`border-radius: ~24px`) with dark moss-green landscape backdrop.
   - Top-left: `(03) IMPACT` eyebrow + large split-tone headline (white first half, muted light-grey second half).
   - Bottom-left: small footnote caption.
   - Bottom-right: 3-column interactive/selectable metric strip separated by thin vertical hairlines, first item highlighted in bright white with a lime-green circle arrow button, remaining items muted with dark frosted circle arrow buttons.
7. **Section `(04)` Approach — 4-Step Staggered Staircase (`frame_t020_00_1fps.png` – `frame_t021_00_1fps.png`)**
   - Full-width rounded dark forest green container (`#20402C`) with a subtle soft green radial glow in the upper right.
   - Top split: `(04) APPROACH` + `The first *ninety* days.` on left; 3-line light paragraph on right.
   - Bottom: **4-column ascending staircase grid** — Step 01 sits lowest at bottom-left, Step 02 steps upward, Step 03 steps upward, Step 04 sits highest at top-right. Each column has a thin vertical left border, a small lime dot + uppercase step label, bold title, and concise 2–3 line description.
8. **Section `(05)` Principles / Accordion Showcase (`frame_t022_00_1fps.png` – `frame_t024_00_1fps.png`)**
   - Top 2-column header: `(05) PRINCIPLES` + `How we work` on left; large two-tone statement on right.
   - Below: stacked numbered rows (`01`, `02`, `03`) separated by subtle hairlines.
   - Closed rows show circular `01` badge on left, small muted label + single-line bold statement on right.
   - Expanded row (`02`) sits inside a soft sage rounded card (`#E6E9DF`, `border-radius: ~24px`) containing a white floating inner card on the left (large `4.9` numeral, label, sub-caption, small dark circular arrow button) and large metric/text + dark pill CTA on the right.
9. **Section `(06)` Insights / Editorial Cards (`frame_t025_00_1fps.png` – `frame_t027_00_1fps.png`)**
   - Header: `(06) INSIGHTS` + `Thinking from the *field*.` on left; pill outline button `All insights` with dark circular arrow on right.
   - 3-column white card grid (`#FFFFFF`, `border-radius: ~20px`, subtle border): rounded top media area with frosted category pill in top-left, small date/read-time meta line, bold title, 2-line excerpt.
10. **Pre-Footer CTA Banner (`frame_t030_00_1fps.png`)**
    - Rounded full-width dark green landscape card (`border-radius: ~24px`) with centered content:
      - Frosted pill badge (`• Now booking...`)
      - Centered large headline with italic serif accent word
      - Centered 2-line subtitle
      - Centered button pair: lime-green primary pill CTA with dark circular arrow + translucent dark frosted pill secondary button.
11. **Footer (`frame_t031_00_1fps.png` – `frame_t032_00_1fps.png`)**
    - Sits inside / overlapping the bottom of the dark green landscape band as a dark frosted glass card (`#293429`–`#424E3A` translucent with subtle 1px light border, `border-radius: ~24px`).
    - Top meta bar: copyright on left, `All rights reserved` on right, separated by thin horizontal hairline.
    - Middle grid: left column (2-line tagline + location line); right 3 link columns (`COMPANY`, `SERVICES`, `CONNECT` with uppercase muted headings).
    - Bottom: giant oversized wordmark clipped slightly at the bottom edge (`Openbrief`, bold geometric sans in warm off-white).

### Sub-page Patterns Observed (0:34–1:33)
- **Services Page (`frame_t035_00` – `frame_t057_00`):**
  - 50/50 split sections alternating light cream surface and dark forest-green rounded block (`Operations & Transformation`).
  - Interactive numbered accordion items (`01`..`04`) with circular `+` button that expands a concise description.
  - Checkmark pill badges (`TYPICAL OUTCOMES`) and rounded media card with bottom frosted glass stat overlay (`+18%`, `37%`, `92%`).
  - 3-column engagement model / comparison cards (`frame_t052_00_1fps.png` & `frame_t093_00_1fps.png`): center card highlighted in dark `#101E15` with lime `MOST CHOSEN` badge and lime full-width CTA pill.
  - 2-column FAQ section (`frame_t053_89_scene.png`): sticky/left heading `Questions, *answered*.` + pill CTA on left, `+`/`−` accordion list on right.
- **Approach Page (`frame_t058_70` – `frame_t073_70`):**
  - Centered hero with 4-step pill flow (`1 Diagnose → 2 Decide → 3 Mobilise → 4 Embed`).
  - 4-card values row (`01.` dark `#20402C`, `02.`–`04.` white cards).
  - Full-width dark-green numbered breakdown rows (`01`..`04` with lime pill tags and `YOU GET` checklist).
- **Contact Page (`frame_t086_00_1fps.png` – `frame_t091_33_scene.png`):**
  - 2-column split:
    - Left: Breadcrumb `Home / Contact`, large `Let's talk about what's *next*.` heading, short intro copy, 3 stacked contact rows separated by horizontal borders (circular soft-sage icon + uppercase label + value), and a soft sage rounded bottom callout bar.
    - Right: White rounded form card (`#FDFDFD`, `border-radius: ~24px`, subtle border) with heading, subtext, 2-column input pairs, full-width select dropdown, textarea, privacy note on bottom-left, and lime-green pill submit button with dark circle arrow on bottom-right.
  - Below Contact split: rounded dark green `"What happens *next*."` 3-column card (`01`..`03` with circular icons, lime-highlighted first icon, vertical left dividers).

---

## 2. Layout, Spacing, Borders, Radii & Shadows

- **Page Container:** Centered max-width container (~1320px–1380px) with ~20–24px outer side margins on desktop (`1918px` viewport shows generous framing around rounded section blocks).
- **Section Rhythm:** ~72–96px vertical gap between major sections; ~48–64px internal padding inside rounded feature containers.
- **Border Radii:**
  - Floating header & buttons & badges: `9999px` (full pill)
  - Major hero / dark feature containers / footer glass card: `24px`–`28px`
  - Content cards (Insights, Contact form, Pricing cards): `20px`–`24px`
  - Form inputs / selects / textareas: `12px`
- **Borders & Shadows:**
  - Very restrained shadows — relies primarily on tonal surface contrast (`#F4F2EE` vs `#FFFFFF` vs `#E6E9DF` vs `#20402C` vs `#101E15`) and crisp `1px` hairlines (`rgba(16, 30, 21, 0.08)` on light, `rgba(255, 255, 255, 0.14)` on dark).
  - Floating header has a light 1px border + soft drop shadow so it stays legible over scrolled dark and light sections.

---

## 3. Colours (Sampled Directly from Frames)

| Role | Hex | Where Observed |
|---|---|---|
| Page background (warm stone/cream) | `#F4F2EE` | `frame_t015_00_1fps.png`, `frame_t086_00_1fps.png` |
| Header pill & white card surface | `#FFFFFF` / `#FDFDFD` | `frame_t015_00_1fps.png`, `frame_t086_00_1fps.png` |
| Sage light card / expanded surface | `#E6E9DF` | Card 01 (`frame_t015_00_1fps.png`), Principles (`frame_t024_00_1fps.png`) |
| Form input fill | `#F4F2EE` | Contact inputs (`frame_t086_00_1fps.png`) |
| Forest green surface | `#20402C` | Card 02 (`frame_t015_00_1fps.png`), Approach section (`frame_t021_00_1fps.png`) |
| Deep charcoal-green (primary dark) | `#101E15` | Card 03, Nav CTA pill, primary headings |
| Lime / chartreuse accent | `#CAFC6E` | Hero CTA button, arrow circle badges, status dots, `01` accent |
| Footer glass surface | `#293429` – `#424E3A` | Footer overlay (`frame_t032_00_1fps.png`) |
| Muted split-heading / secondary text | `#9CA29B` / `#5C645D` | `(01)` split paragraph, captions, eyebrows |

---

## 4. Typography

- **Primary Sans-Serif:** Geometric grotesque with tight heading tracking (`-0.025em` to `-0.03em`), single-story `g`, closed `4`, crisp tabular numerals. Nearest Google Fonts match: **DM Sans** (or **Plus Jakarta Sans**) at weights `400`, `500`, `600`, `700`.
- **Editorial Accent Serif (Italic):** High-contrast editorial serif used exclusively in italic for single emphasis words in major headings (*shape*, *pivotal*, *ninety*, *field*, *conviction*, *next*). Nearest Google Fonts match: **Instrument Serif** (italic `400`).
- **Estimated Scale (at 1918px desktop):**
  - Hero `h1`: ~`68px`–`76px`, line-height `1.05`, weight `500` (sans) + `400 italic` (serif).
  - Section `h2`: ~`44px`–`52px`, line-height `1.1`, weight `500`.
  - Statement text (`01`, `05`): ~`34px`–`40px`, line-height `1.22`.
  - Card titles: ~`22px`–`26px`, line-height `1.25`, weight `500`.
  - Body / descriptions: `15px`–`17px`, line-height `1.55`.
  - Eyebrows (`(01) WHO WE ARE`): `11px`–`12px`, uppercase, `letter-spacing: 0.08em`, weight `500`.
  - Footer oversized wordmark: `clamp(4.5rem, 15vw, 13.5rem)`, weight `600`, tight tracking (`-0.04em`), clipped slightly at bottom.

---

## 5. Components

- **Dual-tone Arrow Pill Button:** Rounded pill (`padding: 6px 6px 6px 20px`) containing text label + a `36px`–`40px` circular icon badge (`↗` or `→`) on the right. Dark buttons (`#101E15`) use a `#CAFC6E` circle with dark icon; lime buttons (`#CAFC6E`) use a `#101E15` circle with lime icon.
- **Frosted Pill Badge:** Semi-transparent background (`rgba(255,255,255,0.12)` on dark, `#F4F2EE` / border on light), `6px` lime dot, `13px` text.
- **Section Eyebrow:** `(01) SECTION NAME` in muted tracked uppercase.
- **Accordion Row (`+` / `−`):** Full-width row with `1px` bottom border, numbered prefix (`01`), question/item title, circular toggle button (`#E6E9DF` with `+` when closed, `#101E15` with `−` when open).
- **Contact Form Card:** Rounded white card with 2-column paired inputs, rounded select dropdown, textarea, disclaimer note, and lime submit button.

---

## 6. Visible Interactions & Animations

- **Sticky Floating Pill Nav:** Remains fixed near the top of the viewport (`top: 16px`) while scrolling over both dark photo sections and light cream sections.
- **Scroll Reveal (Blur + Fade-Up):** Headings, eyebrows, logos, and section cards transition from blurred/translucent (`filter: blur(8px); opacity: 0; transform: translateY(16px)`) to sharp and settled as they enter the viewport (`frame_t003_46`, `frame_t016_63`, `frame_t019_00`, `frame_t061_89`).
- **Card Hover Lift:** Service cards visibly translate upward slightly on hover (`frame_t013_50_scene.png`).
- **Interactive Accordions:** Clicking a row expands its answer smoothly and toggles the `+` / `−` circular button (`frame_t042_60_scene.png`, `frame_t053_89_scene.png`).
- **Interactive Metric / Principle Selection:** Section `(03)` metrics and Section `(05)` principles show active vs muted/collapsed states, indicating click/hover switching.

---

## 7. Unclear / Not Shown in Recording (Sensible Standard Choices Applied)

- **Mobile & Tablet Layouts (`360px`–`768px`):** The recording only shows a `1918 × 868` desktop viewport. Sensible mobile behaviour: collapse nav links into a clean accessible mobile menu drawer triggered by a hamburger button inside the floating pill header; stack multi-column grids (`2-col`, `3-col`, `4-step staircase`) into single-column cards with comfortable padding; show the required sticky mobile bottom bar (`Call | WhatsApp | Directions`) on small viewports (`<= 768px`).
- **Dark Mode Toggle (Moon Icon):** The header includes a crescent-moon circular button, which is never clicked in the recording, so the dark-theme palette is unseen. Choice: keep the header clean and focused on the primary light theme (or omit an unverified toggle if unnecessary — actually, keeping the moon button functional with a clean forest-dark palette or omitting if not needed for the single-page preview? Let's keep the moon button as a clean working light/dark theme toggle using the site's `#101E15` / `#18291E` / `#E6E9DF` palette, OR note it cleanly — having it work with accessible contrast is great!).
- **Exact Font Families:** Framer rendered fonts cannot be read from pixels alone; **DM Sans** + **Instrument Serif** are selected as the closest Google Fonts equivalents.
- **Interactive Behaviour of `(03)` & `(05)`:** Clicking rows `01`/`02`/`03` in Principles or the 3 metric columns in Impact was not demonstrated in full; we will make Principles rows interactive accordions (row 01 or 02 open by default) and Impact/Highlights cleanly interactive.
- **Image Assets:** The recording uses photographic nature/architecture/portrait assets with Framer's "Made in Framer" badge. For V&G Overseas Education, per project constraints (no Google Maps images, no invented team photos or unverified university logos), we will use custom inline/static SVG architectural/editorial illustrations and atmospheric gradient/SVG landscape artwork matching the exact deep-forest/sage-green mood and rounded-card framing.
