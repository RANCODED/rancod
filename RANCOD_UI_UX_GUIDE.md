# Rancod UI / UX Design System Guide

> Extracted from the exported Framer HTML pages in this project (Dec 2026 export).
> Use this file as the single source of truth when editing pages, adding sections, or rebuilding the site in another stack.
> The goal is to preserve the current visual language and UX while updating the copy and offers to match Rancod's real positioning.

---

## 1. Brand Positioning (use this to judge every content change)

Rancod helps companies use AI **without** depending on expensive infrastructure, high-end GPUs, or recurring AI subscriptions.

Core offer:

- Custom **small language models (SLMs)** built for a company, platform, website, or bot.
- **Agentic software** and custom platform builders.
- Intelligent automation and scalable, AI-driven digital systems.
- The value is **cost reduction and ownership**: no giant AI subscription bills, no need for expensive server/GPU setups to run the systems.

Rancod should sound like a **practical AI engineering partner**, not a generic marketing/design agency.

Use this message hierarchy:

1. Own your AI instead of renting it.
2. Small, focused models that run efficiently on modest infrastructure.
3. Custom systems built around the company's real workflow.
4. Automation that scales without adding headcount or subscription costs.

---

## 2. Source Pages Inspected

| Page | Purpose |
|---|---|
| `index.html` | Home / primary marketing page |
| `about.html` | Story, team, awards, FAQ |
| `service.html` | Services listing |
| `service/*.html` | 7 service detail pages |
| `project.html` | Case studies listing |
| `project/*.html` | 7 project detail pages |
| `blog.html` | Blog listing |
| `blog/*.html` | 7 blog detail pages |
| `pricing.html` | Pricing plans + FAQ |
| `contact.html` | Contact info + form + FAQ |
| `404.html` | Error page |

> Note: these are static Framer exports. Framer class names (`framer-8N8dI`, `framer-1dfwjp5`, etc.) are build artifacts and should not be treated as stable design tokens. Recreate the look using the tokens below.

### 2.1 Local Brand & Favicon Assets

All brand assets live in `assets/` and are referenced with relative paths: `assets/...` from root pages, `../assets/...` from `service/`, `project/`, and `blog/` detail pages.

| Asset | Use |
|---|---|
| `assets/rancod-logo-white.png` | Transparent white full wordmark for dark footer and dark headers |
| `assets/rancod-logo-white-header.png` | Transparent white full wordmark for desktop headers on dark/gradient heroes |
| `assets/rancod-logo-dark.png` | Transparent dark full wordmark for light headers (mobile/tablet and detail pages) |
| `assets/rancod-logo-icon-white.png` | Transparent white R mark for menu overlays and icon-only contexts |
| `assets/favicon-light.svg` | Favicon for light color schemes: white R mark on black rounded square |
| `assets/favicon-dark.svg` | Favicon for dark color schemes: black R mark on white rounded square |
| `assets/favicon.ico` | Multi-size fallback favicon (16/32/48px) |
| `favicon.ico` (root) | Root fallback for browsers requesting `/favicon.ico` directly |
| `assets/apple-touch-icon.png` | 180×180 full-bleed black app icon with white R mark |
| `assets/rancod-navigation.js` | Loaded synchronously in every page `<head>`; forces internal menu/footer/card links to perform full local `.html` navigation instead of Framer's client-side remote router |
| `assets/rancod-content.js` | Loaded synchronously in every page `<head>`; applies Rancod copy, FAQ, service/project/blog content, navigation cleanup, animated-stat overlays, and enforced page titles after Framer hydration |

Do not place the white transparent wordmarks on light backgrounds; use `rancod-logo-dark.png` instead.

Internal links must use relative `.html` paths (`about.html` from root pages, `../about.html` from detail pages). Framer regenerates some mobile menu and card links at runtime with extensionless paths such as `./project`; `rancod-navigation.js` maps those to the corresponding local `.html` page and prevents the Framer SPA router from loading remote content.

Framer's React runtime overwrites edited static body copy and resets `document.title` during hydration, so Rancod content is maintained in `assets/rancod-content.js` and re-applied after hydration. Static `<title>` and meta/OG/Twitter descriptions in each HTML page are also updated directly for crawlers and no-JS fallback.

---

## 3. Visual Direction

**Vibe:** editorial, minimal, high-contrast, confident, tech-forward.

- Light neutral canvas (`#f5f5f5`) with alternating white (`#fff`) and black (`#000`) bands.
- Large, airy spacing and oversized typography.
- **Sora** for almost all display/headline text; **Inter** for body, labels, nav, and buttons.
- Very tight letter spacing (`0em`) and tight display line-height (`90%–118%`).
- Cards are flat with `12px` radius, generous padding, and subtle borders instead of drop shadows.
- Primary buttons are full pills (`51px` radius).
- The signature color moment is a **purple-to-black radial aurora gradient** in the hero and bottom CTA. Treat it as an accent, not a background used everywhere.
- Motion is smooth and minimal: per-character fade/blur/translate reveals on big headings, and a slide-up label transition on buttons.

---

## 4. Color Tokens

These are the exact Framer tokens used across the pages.

| Token | Hex / Value | Role |
|---|---|---|
| `--token-cf0b3c31-eadc-4080-99d8-e9f039f69336` | `#171717` | Primary dark text, dark UI text, button text on white |
| `--token-80d57d10-9407-4b81-9ebf-039a22d1b1f3` | `#ffffff` | White text, card background, button background |
| `--token-a510900e-9a0e-44b4-af51-7ccb422fc9ac` | `#575757` | Secondary/body text on light backgrounds |
| `--token-8db83d13-2b7b-4824-8adb-b350c1f880b7` | `#f5f5f5` | Global page background |
| `--token-97b3e3a2-f22f-443b-a81b-9baf00fcb0de` | `#ffffff1a` | Subtle white surface overlay (10% white) |
| `--token-3c4c5266-d978-4f76-87a8-23a90c663fe8` | `#e4e4e4` | Light borders/dividers |
| `--token-15bc3a12-6d62-4dc7-a926-329a654a4f4c` | `#323232` | Borders and dividers on dark sections |
| `--token-ccdcc334-55d0-4d19-aa6c-499cc8bbe732` | `#000000` | Black sections, primary dark surface, black text |
| `--token-d7b83a52-2181-4bf6-b700-cf74f18e3c93` | `#ffffff33` | White 20% border on dark surfaces |
| `--token-2108f2cf-b9dc-472f-a0ad-c04e9660ca61` | `#17171780` | 50% dark overlay |
| `--token-0acc4d05-beb8-41d7-84e0-688c9fc75bca` | `#00000026` | Soft black overlay (15%) |
| `--token-61df8cbb-89cd-4d1f-9110-484b763515f4` | `#ffffffb3` | 70% white overlay |
| — | `#d7d7d7` | Divider on light cards |

Practical CSS variables for new work:

```css
:root {
  --color-bg: #f5f5f5;
  --color-surface: #ffffff;
  --color-surface-dark: #000000;
  --color-text: #171717;
  --color-text-strong: #000000;
  --color-text-muted: #575757;
  --color-text-inverse: #ffffff;
  --color-border: #e4e4e4;
  --color-border-strong: #d7d7d7;
  --color-border-dark: #323232;
  --color-border-on-dark: rgba(255, 255, 255, 0.2);
  --color-overlay-dark: rgba(0, 0, 0, 0.15);
  --color-overlay-light: rgba(255, 255, 255, 0.7);
}
```

### Purple accent ramp

Used inside the hero/CTA gradient artwork:

| Step | Hex |
|---|---|
| Lightest | `#eeecff` |
| Light | `#dad6ff` |
| Soft violet | `#aea6fb` |
| Primary violet | `#7e72e7` |
| Deep violet | `#574abc` |
| Indigo | `#2d2285` |
| Deep indigo | `#190f65` |
| Night | `#07003e` |
| Black | `#000000` |

Signature radial gradient (desktop/tablet):

```css
background: radial-gradient(
  153.944% 89.968% at 50.5333% 0.853789%,
  #ffffff 22.9436%,
  #eeecff 28.3643%,
  #dad6ff 33.2604%,
  #aea6fb 40.2947%,
  #7e72e7 46.6164%,
  #574abc 52.9953%,
  #2d2285 60.6561%,
  #190f65 66.2877%,
  #07003e 72.7383%,
  #000000 89.9086%
);
```

Mobile variant (`<= 809.98px`):

```css
background: radial-gradient(
  150% 30% at 50.5333% 0.853789%,
  #ffffff 22.9436%,
  #eeecff 28.3643%,
  #dad6ff 33.2604%,
  #aea6fb 40.2947%,
  #7e72e7 46.6164%,
  #574abc 52.9953%,
  #2d2285 60.6561%,
  #190f65 66.2877%,
  #07003e 72.7383%,
  #000000 89.9086%
);
```

Bottom CTA uses the same family of colors but with `#f5f5f5` replacing pure white at the light end.

**Color usage rules**

- Keep the page mostly `#f5f5f5`, `#fff`, `#000`, and `#171717`.
- Use `#575757` for muted body copy; never use it for important labels on dark backgrounds.
- Use the purple gradient only for hero / full-width CTA / small accent artwork.
- White text on the gradient is safe in the darker lower half; keep light text away from the white top-left area.
- Borders are 1px and subtle. Avoid heavy shadows and saturated blues/greens.

---

## 5. Typography

### Fonts

| Family | Weights used | Usage |
|---|---|---|
| **Sora** | 400 (regular), 700 (bold) | All headings, display, big statements, stats, card titles |
| **Inter** | 400, 500, 600, 700 | Body copy, labels, nav links, buttons, form text |

- Load Sora from Google Fonts (Latin + Latin-ext), with `Sora Placeholder` fallback and `sans-serif`.
- Load Inter from Framer assets / Google Fonts, with `Inter Placeholder` fallback and `sans-serif`.
- Letter spacing is `0em` everywhere in the current design.
- Do not add uppercase styling unless it is part of the dedicated display treatment (the giant hero word uses `uppercase`, `90%` line-height).

### Type scale (desktop 1360 / tablet 810 / mobile 390)

| Role | Font | Weight | Size (D/T/M) | Line-height | Notes |
|---|---|---|---|---|---|
| Hero kinetic display (`h1` "Cognitive") | Sora | 400 | 221px / 120px / 46px | 90% | Uppercase, white, center, per-character reveal |
| Section headline XL (`h2` / `p`) | Sora | 400 | 60px / 54px / 42px | 112% | Used for major statements (`Build what scales beyond limits`, control system) |
| Section headline L (`h2`) | Sora | 400 | 52px / 42px / 36px | 112% | Standard section titles |
| Section headline (`h2`) | Sora | 400 | 48px / 42px / 36px | 118% | Intro/feature headings, `#171717` or `#000` |
| Card / feature title L (`h3`) | Sora | 400 | 40px / 34px / 28px | 122% | Service/project detail blocks |
| Card / feature title (`h5`) | Sora | 400 | 32px / 28px / 24px | 128% | Project titles, stats, feature headings |
| Lead statement / hero tagline (`h6`) | Sora | 400 | 26px / 24px / 22px | 132% | `Empowering businesses...`; also used as large quote/statement |
| Body default (`p`) | Inter | 400 | 16px | 150% | Paragraphs, muted `#575757` |
| Body medium (`p`) | Inter | 500 | 16px | 150% | Eyebrow labels, captions, secondary UI |
| Body semibold (`p`) | Inter | 600 | 16px | 150% | Button labels, compact emphasis |
| Bold inline | Sora / Inter | 700 | inherited | inherited | Emphasis only, not default headings |

Rules:

- Headings use Sora **400** by default. The template's elegance comes from large light-weight type; do not make every heading 700/900.
- Keep line-height tight on display sizes (90%–118%) and comfortable on body (`150%`).
- Keep paragraphs narrow: `max-width: 530px–620px` for body columns; `364px` for hero lead.
- Use sentence case for headings and buttons. Only the giant display word is uppercase.

---

## 6. Layout & Responsive System

The Framer export is authored at three fixed canvas widths:

| Breakpoint | CSS media range | Canvas width |
|---|---|---|
| Desktop | `min-width: 1360px` | 1360px |
| Tablet | `810px` – `1359.98px` | 810px |
| Mobile | `max-width: 809.98px` | 390px |

### Containers

- Global content max-width: **1300px**, centered.
- Side padding: **30px** on desktop/tablet, **20px** on mobile.
- Header/nav container max-width: **1300px**.
- Narrower text columns: 530px, 550px, 590px, 620px, 740px.
- Dense content area (e.g. dashboard/preview): max-width 965px.
- Two-column card groups often use max 420px–640px cards with equal flex widths.

### Vertical rhythm (desktop / tablet / mobile)

| Section type | Padding top/bottom |
|---|---|
| Hero | `370px 30px 80px` / `180px 30px 60px` / `150px 20px 0` |
| Standard light section | `130px 30px 65px` / `100px 30px 50px` / `80px 20px 40px` |
| Standard section (symmetric) | `130px 30px` / `100px 30px` / `80px 20px` |
| Compact band (logo strip/stats) | `65px 30px` / `50px 30px` / `40px 20px` |
| Before-CTA section | `65px 30px 130px` / `50px 30px 100px` / `40px 20px 80px` |
| Footer / CTA region | Generous, follows gradient block |

### Gaps

- Common stack gaps: `10px`, `12px`, `15px`, `16px`, `20px`, `24px`, `30px`, `40px`, `50px`, `60px`, `64px`, `80px`, `110px`.
- Large section child gap: `80px` desktop, `50px` tablet, `40px` mobile.
- Card content gap: `30px–60px` depending on card size.
- Grid gap between cards: `20px`.

### Header / Navigation

- Fixed, full-width, transparent background — sits over the hero gradient.
- Desktop: row, `justify-content: space-between`, `align-items: center`, padding `20px 0`, height content-driven.
- Logo: `157px × 34px`, white version on dark/hero.
- Nav links: Inter 16px, white on hero/dark; hover uses underline/line reveal. Right side has a CTA and icon/menu button.
- Desktop link cluster gap: `64px`.
- Hamburger button: `40px × 40px` with 20px × 2px bars; mobile `35px`.
- Mobile menu is full-height overlay with links stacked, gap `20px`, padding `10px 20px 120px`.
- Nav must stay minimal. Do not add heavy backgrounds or boxes.

### Grid patterns used

- 3-column project cards.
- 4-column service cards (responsive to 2 columns on tablet, 1 on mobile).
- 2-column feature/stat split (text left, cards/visual right).
- 2×2 feature grid inside a bordered rounded container (`1px solid #323232`, radius 12px) on black cards.
- 3-column pricing cards (middle/featured card is black; side cards are white).
- 2-column testimonial cards.
- 4-column blog cards.

---

## 7. Components

### 7.1 Buttons

All buttons are pills with `border-radius: 51px`.

| Variant | Background | Text | Notes |
|---|---|---|---|
| White button (on dark/hero/gradient) | `#ffffff` | `#171717` | Primary on dark surfaces |
| Dark button (on light) | `#171717` or `#000000` | `#ffffff` | Primary on light surfaces |
| Ghost / text link | transparent | depends on surface | With arrow icon; no pill |

Structure:

- Outer anchor: `padding: 1px`, `border-radius: 51px`.
- Inner wrapper: padding `13px 23px`, centered row, radius `51px`.
- Label: Inter 16px, weight 500 or 600.
- Full-width buttons exist inside pricing/CTA cards (`width: 100%`).
- Hover: the label is duplicated; the default label slides up/out and the duplicate slides in from below (`translateY` animation, ~0.3s). Keep this subtle.
- Pair text CTAs with a small diagonal arrow icon (`↗` style) where used; icons are monochrome and inherit text color.

### 7.2 Cards

- Base radius: **12px** everywhere (cards, media, pricing, containers, forms).
- Surface variants:
  - White card: `#ffffff`, dark text, optional `1px solid #e4e4e4`.
  - Black card: `#000000`, white text, optional `1px solid #323232`.
- Padding: `30px` standard, `40px` for large cards, `30px 20px` mobile.
- Typical heights: feature cards `min-height: 530px`; large panel `min-height: 800px`; stat cards ~`150px`; mobile cards become full-width and auto-height.
- Do not add large shadows. Depth comes from background contrast, spacing, and subtle borders.
- Images inside cards use `object-fit: cover` and inherit the `12px` radius.

### 7.3 Project / service cards

- Media area at top or full-bleed, text block below/overlaid.
- Project card shows title, category tags, arrow icon.
- Service card shows title (Sora ~28–32px), short description (Inter 16px, `#575757`), category tag/label.
- Hover can scale the image slightly and reveal arrow; keep motion restrained.

### 7.4 Tags / pills / labels

- Small uppercase/eyebrow labels are Inter 16px weight 500, `#575757`, sometimes with a preceding line/dot.
- Category tags are compact pills with light background or border, radius 999px/12px, small Inter text.
- Icon chips: `40px–52px` square/circle, monochrome or white with subtle border.

### 7.5 Stats

- Big number: Sora, white or black depending on section, ~32–40px.
- Suffix (`%`, `+`, `x`) smaller and baseline-aligned.
- Label below: Inter 16px, muted or white 70%.
- Example metrics currently used: `12+`, `250+`, `80%`, `10M+`, `2.2x`, `98%`, `240+`, `12.6M+`, `120+`, `96%`.
- New metrics for Rancod should emphasize cost saved, no subscription, inference cost, deployment speed, etc.

### 7.6 FAQ

- Accordion rows with `1px solid #e4e4e4` dividers, generous vertical padding.
- Question: Sora or Inter semibold, ~18–22px.
- Answer: Inter 16px, `#575757`, line-height 150%.
- Plus/minus icon on the right; smooth height animation.
- Layout is often two-column: heading + contact prompt on the left, accordion on the right.

### 7.7 Forms (contact / newsletter)

- Fields: white or transparent background, `1px solid #e4e4e4` border, radius 12px, padding ~`13px 16px`.
- Placeholder/label: Inter 14–16px, `#575757`.
- Focus state: darker border (`#171717`) or subtle outline; no glow.
- Submit button uses the same pill style as other buttons.
- Contact page fields: Name, Phone number, Email, Subject, Tell us about your project.
- Contact submissions use EmailJS (`service_7ilzpz7`, `template_fh0aerp`) and send to `contact@rancod.com`. `assets/rancod-contact-form.js` intercepts the Framer form submit before its remote handler, sends the request, shows a success/error toast, and clears the fields on success. `assets/rancod-contact-form.css` styles the toast and loading button state.
- The EmailJS template must use `{{to_email}}` for the recipient (or hardcode `contact@rancod.com` in the template), and the production/local domains must be allowed for the EmailJS public key.
- Newsletter: email input + pill button.

### 7.8 Footer / CTA

- Full-width black or gradient-to-black region.
- Big centered headline: `Build what scales beyond limits` (Sora, 42–60px, `#171717` on light gradient area or white on black).
- Subcopy centered, max-width ~590px.
- Pill CTA: `Let's start today`.
- Bottom footer columns:
  - Brand blurb.
  - Links: Projects, Blog, Service details, Project details, Blog details.
  - Get in touch: phone, emails.
  - Bottom line: `Copyright © rancod.com`.
- Footer text is white / white 70%; dividers `#323232` or `rgba(255,255,255,0.2)`.

### 7.9 Motion

- Hero title: per-character reveal, `translateY(130px)` → `0`, `opacity 0 → 1`, blur `10px → 0`, staggered.
- Section headings also use per-word reveal (`translateY(10px)`, blur, stagger).
- Buttons: text slide-up swap on hover.
- Cards: slight image scale / arrow movement on hover.
- Keep durations ~0.4–0.8s, easing smooth (ease-out/cubic-bezier), no bouncing.
- Respect `prefers-reduced-motion`: disable character transforms and blur.

---

## 8. Current Page Structure (for consistency when editing)

### Home (`index.html`)

1. Fixed transparent header over hero.
2. Hero: purple radial gradient, huge kinetic `Cognitive` word, lead statement `Empowering businesses through intelligent automation and scalable AI-driven digital systems`, project preview card, `12+` metric.
3. "Who we are": statement + `More about us` CTA + stat cards (`250+`).
4. Featured projects: 3 project cards + `View all projects`.
5. Services: 4 service cards + `View all services`.
6. Why choose us: statement + `Learn More` + 3 metrics (`80%`, `10M+`, `2.2x`).
7. "Your personal AI control system": text + CTA `View our transparent pricing` + feature cards + dashboard preview.
8. Price plan: 2 pricing cards.
9. Testimonials: 3 quote cards with metrics (`120+`, `96%`).
10. Blog: 4 article cards + `View all blogs`.
11. Gradient CTA + footer.

### Services listing (`service.html`)

- Hero/intro: `AI services built for tomorrow`.
- 6 service cards: Intelligent workflow systems, Conversational support agents, Predictive data analysis, Custom model integration, AI content generation, Smart process optimization.
- Load More.
- FAQ.
- CTA + footer.

### Service detail (`service/*.html`)

- Section header: `Services details` + split title.
- Intro with `Lets work together`.
- Long content blocks: Overview, Our Process, What We Deliver, Why It Matters.
- Process steps: Discovery, Planning, Optimization.
- CTA + footer.

### Projects (`project.html`)

- Hero: `Products built for intelligent growth`.
- 6 project cards: Nova Brand Identity, Orbit App Redesign, Pulse Campaign Strategy, Apex E-Commerce Platform, Ember Content Engine, Solaris Digital Campaign.
- Load More, CTA + footer.

### Project detail (`project/*.html`)

- Title split across lines + meta table (Service, Timeline, Client, Location).
- Sections: Introduction, Project Overview, The Challenge, Our Approach, What We Delivered, The Outcome.
- CTA + footer.

### Blog (`blog.html`)

- Hero: `The future of adaptive systems`.
- 6 article cards with author/date.
- Load More, CTA + footer.

### Blog detail (`blog/*.html`)

- Split title + author/date.
- Long article with headings.
- Newsletter signup.
- CTA + footer.

### About (`about.html`)

- Intro statement + `Who we are` split letter animation.
- Metrics: `98%`, `240+`, `12.6M+`.
- CEO card: Md. Nuralam, Chief Executive Office.
- Story timeline: `2018 — 2022`, `2023 — 2026`.
- Team: 4 members.
- Awards: 2026, 2025, 2023, 2021.
- FAQ, CTA + footer.

### Pricing (`pricing.html`)

- Hero: `Smart value pricing tiers`.
- 2 plans: AI starter plan (`$299/month`), AI scaling plan (`$799/month`).
- FAQ, CTA + footer.

### Contact (`contact.html`)

- Hero: `Ready to start your next project?`
- Phone / Email / Location cards.
- Contact form.
- FAQ, CTA + footer.

### 404 (`404.html`)

- `404` + `Sorry, the page you're looking for couldn't be found.` + `Return Home`.
- CTA + footer.

---

## 9. Content Changes Needed (Important)

The visual system is strong and should be kept. The content still contains Framer template leftovers and generic agency copy that conflicts with Rancod's positioning.

### High priority

1. **Rewrite service copy for Rancod's real offer.**
   - Current cards say things like "We craft digital experiences that are intuitive, elegant, and built to convert", "We build brands that are impossible to ignore", and "Fast, scalable, and precisely engineered websites".
   - Replace with small custom LLM, agentic systems, workflow automation, on-prem/private AI, cost-efficient inference, custom chatbots/agents, platform builders.
2. **Rewrite service detail page bodies.**
   - Current `service/intelligent-workflow-systems.html` body is generic UI/UX design agency copy (personas, wireframes, design systems), not AI workflow content.
   - Every service detail page needs AI-specific Overview / Process / Deliverables / Why It Matters sections.
3. **Fix pricing to match the "no subscription" promise.**
   - Current `$299/month` and `$799/month` plans look like standard SaaS subscriptions and contradict the core message.
   - Reframe as one-time custom build / implementation packages, with optional maintenance/support, or clearly explain what is owned vs managed.
4. **Remove template brand names and placeholder content.**
   - Titles use `Utomic` in service/project/blog detail pages.
   - About story uses `Premon`.
   - Project and blog detail content is unrelated design/marketing case study copy.
   - Replace with real Rancod projects and articles.
5. **Unify contact details and location.**
   - Footer: `123 Madison Street, New York, NY 10001, United States`, `(+880) 1682837560`, `info@rancod.com`, `support@rancod.com`.
   - Contact page: `(+88) 016-8283-7560`, `contact@rancod.com`, `Uttora, Dhaka, Bangladesh, 1230`.
   - Contact form submissions are configured to send to `contact@rancod.com` via EmailJS.
   - Pick one real address, phone format, and email set; update everywhere.
6. **Fix FAQ mismatches.**
   - Several answers do not answer their questions (e.g. "What industries do you work with?" is answered with "Yes. We support early-stage startups..."; "Can you integrate with existing tools?" is answered with project timelines; "How long does a project take to complete?" is answered with an integration answer).
   - Rewrite FAQ specifically around small LLM ownership, hardware requirements, privacy, integration, timeline, and cost.

### Navigation cleanup

Current menu exposes template placeholders: `Service Details`, `Blog Details`, `Case Details`, `Case Details`, `404`.

Recommended main nav:

- Home
- About
- Services
- Case Studies (or Projects)
- Blog
- Pricing
- Contact
- CTA button: `Book a call` / `Start a project`

### Messaging suggestions

Use the existing tone (confident, short, benefit-led) with Rancod-specific proof points:

- "Own your AI. No subscriptions. No GPU bills."
- "Small custom models built for your workflow, not someone else's cloud."
- "Run intelligent automation on the infrastructure you already have."
- "Custom SLMs, agents, and platforms that cut recurring AI costs."

Avoid generic phrases like "We build brands that are impossible to ignore" — they dilute the technical, cost-saving promise.

---

## 10. Do / Don't Rules for Future UI Changes

### Do

- Keep the `#f5f5f5` canvas and alternate white/black sections.
- Use Sora for headings (mostly weight 400) and Inter for body/UI.
- Keep tight display line-heights and `0em` letter spacing.
- Use 12px radius for cards and 51px radius for buttons.
- Keep max-width 1300px and 30px/20px side padding.
- Use the purple radial gradient sparingly as the hero/CTA signature.
- Use monochrome icons that inherit text color.
- Keep hover motion subtle and add reduced-motion fallbacks.
- Make sure mobile (390px) layouts stack cleanly and use 20px gutters.

### Don't

- Don't introduce new saturated brand colors outside the purple ramp.
- Don't use heavy drop shadows or glassmorphism.
- Don't make body text light gray on white or white text on the light top of the gradient.
- Don't use bold/black weights for every heading; the design depends on large, light Sora type.
- Don't stretch paragraphs across the full 1300px container.
- Don't use more than 2 font families.
- Don't add dense enterprise-SaaS UI patterns (tables, sidebars, badges everywhere) to marketing pages.
- Don't let Framer-generated class names leak into new component naming; use semantic names and the CSS variables above.

---

## 11. Reusable CSS Starter

```css
:root {
  --bg: #f5f5f5;
  --surface: #ffffff;
  --surface-dark: #000000;
  --text: #171717;
  --text-muted: #575757;
  --text-inverse: #ffffff;
  --border: #e4e4e4;
  --border-strong: #d7d7d7;
  --border-dark: #323232;
  --font-display: "Sora", "Sora Placeholder", sans-serif;
  --font-body: "Inter", "Inter Placeholder", sans-serif;
  --radius-card: 12px;
  --radius-pill: 51px;
  --container: 1300px;
  --gutter: 30px;
  --section-y: 130px;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display);
  font-weight: 400;
  letter-spacing: 0;
  margin: 0;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-pill);
  padding: 13px 23px;
  font: 500 16px/1.5 var(--font-body);
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease;
}

.btn--light {
  background: var(--surface);
  color: var(--text);
}

.btn--dark {
  background: var(--text);
  color: var(--text-inverse);
}

.card {
  border-radius: var(--radius-card);
  padding: 30px;
  background: var(--surface);
}

.card--dark {
  background: var(--surface-dark);
  color: var(--text-inverse);
}

.section {
  padding: var(--section-y) var(--gutter);
}

.container {
  width: 100%;
  max-width: var(--container);
  margin: 0 auto;
}

@media (max-width: 809.98px) {
  :root {
    --gutter: 20px;
    --section-y: 80px;
  }
}
```

---

## 12. Final Reference Snapshot

- Base page background: `#f5f5f5`
- Main text: `#171717` / `#000000`
- Muted text: `#575757`
- Inverse text: `#ffffff`
- Card radius: `12px`
- Button radius: `51px`
- Container: `1300px`
- Desktop/tablet gutter: `30px`; mobile gutter: `20px`
- Fonts: Sora 400/700 (display), Inter 400/500/600/700 (UI/body)
- Signature gradient: `#ffffff → #eeecff → #dad6ff → #aea6fb → #7e72e7 → #574abc → #2d2285 → #190f65 → #07003e → #000000`
- Core UX: big editorial type, alternating light/white/black bands, flat rounded cards, pill CTAs, restrained motion.
