# EdoLite — studio website

Static marketing site for EdoLite, an independent web design and development studio.
Built with [Astro](https://astro.build): it outputs plain HTML and CSS, adds a few small scripts and uses no client framework.

## Commands

| Command           | What it does                                            |
| ----------------- | ------------------------------------------------------- |
| `npm install`     | Install dependencies                                    |
| `npm run dev`     | Local dev server at http://localhost:4321               |
| `npm run build`   | Production build to `dist/`                             |
| `npm run preview` | Serve the production build locally                      |
| `npm run og`      | Regenerate `og.png` and PNG icons from SVG sources      |

## Deploying on Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository. Astro is detected automatically, and
   `vercel.json` pins the build command (`npm run build`) and the output directory (`dist`).
3. Deploy. Canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt` use Vercel's production URL
   automatically (`VERCEL_PROJECT_PRODUCTION_URL`).
4. Optional: after connecting a custom domain, add the environment variable `SITE_URL` (for example
   `https://yourdomain.com`) and redeploy, so every absolute URL uses that domain.

`vercel.json` also sets long-lived caching for hashed assets and basic security headers.

## Content to review

1. **Contact details:** edit `src/data/site.ts`:
   - `contact.email` (shown site-wide)
   - `contact.phone` and `contact.location` (optional; hidden while `null`)
   - `siteText.sr.responseTime` / `siteText.en.responseTime`
   - `legal.entity` and `legal.address` (shown in the privacy policy)
   - `social` (optional; hidden while empty)
2. **Form delivery:** set `form.endpoint` in `src/data/site.ts` to any service that accepts a JSON `POST` (Formspree, Basin, a serverless function…).
   While it is empty, the form validates and then opens the visitor's email app with the message pre-filled and addressed to `contact.email`.
3. **Budget ranges and currency:** `siteText.<lang>.budgets` in `src/data/site.ts`.
4. **Prices:** every number the price calculator (`#pricing`) uses is in `src/data/pricing.ts`; the FAQ reads
   its prices from the same file. Payment terms in `src/data/faq.ts` are a placeholder too.
5. **Speed test key:** the free speed check (`#audit`) calls Google PageSpeed Insights. Keyless calls share a
   quota that is usually exhausted, so create a free API key (Google Cloud → PageSpeed Insights API →
   Credentials), restrict it to your domain, and set `pagespeed.key` in `src/data/site.ts`. Without a working
   key the tool shows a link to the full report on pagespeed.web.dev instead.
6. **Launch prices:** `pricing.launch.active` shows the "Uvodne cene" badge. When you raise prices, set it to
   `false`, update the numbers and remove the "Zašto su cene tako niske?" entry in `src/data/faq.ts`.
7. **City pages:** copy lives in `src/data/cities.ts`; the layout in `src/views/CityPage.astro` is shared.
8. **Comparison table:** each row in `src/components/sections/Compare.astro` is a promise. Keep them true.

## Languages

Serbian (Latin script) is the main language, served from the root. English mirrors every page under `/en/`.

| Page          | Serbian           | English            |
| ------------- | ----------------- | ------------------ |
| Home          | `/`               | `/en/`             |
| Case study    | `/radovi/<slug>`  | `/en/work/<slug>`  |
| Contact       | `/kontakt`        | `/en/contact`      |
| Belgrade      | `/izrada-sajtova-beograd` | `/en/web-design-belgrade` |
| Privacy       | `/privatnost`     | `/en/privacy`      |

- Routes and the language helpers live in `src/i18n/index.ts`. Components read the language from the URL
  (`langFromUrl(Astro.url)`), so nothing needs a `lang` prop.
- Each section keeps its own copy for both languages next to its markup; shared content is in `src/data/`
  (`siteText`, `getServices`, `getProcess`, `getProjects`). Serbian project text is layered over the English
  entries in `projects.ts`, so links, palettes and ratios are defined once.
- Every page links its other-language twin with `hreflang`, and the header switch keeps you on the same page.
- `vercel.json` redirects the old `/work/<slug>` URLs to `/radovi/<slug>`.

## Contact page

`/kontakt` holds a four-step inquiry: project → details → about you → review and send. Each step is validated
before moving on, completed steps can be revisited from the progress bar, and the review step lets the visitor
edit any answer. Without JavaScript all steps show at once as a single form. Delivery is unchanged: `form.endpoint`
if set, otherwise the visitor's email app opens with the message pre-filled.

## Privacy policy

`/privatnost` is written from what the site actually does (contact form, Vercel hosting logs, one `localStorage`
key for the theme, no cookies or analytics), under the Serbian Law on Personal Data Protection and the GDPR.
Before launch: add the registered business name and address in `site.legal` (`src/data/site.ts`), have the text
checked, and update it — and `site.legal.privacyUpdated` — whenever you add analytics, a form service or anything
else that handles personal data.

## Structure

```
src/
  data/         Content and configuration: site, projects, services, process
  layouts/      BaseLayout: SEO, Open Graph, JSON-LD, fonts, header/footer
  i18n/         Languages, routes and URL helpers
  views/        Page bodies shared by both languages: HomePage, CaseStudy, ContactPage, PrivacyPage
  components/   Logo, Button, SiteHeader (+ language switch, mobile menu), SiteFooter, ThemeToggle,
                ProjectCard (project plate), ContactWizard
    sections/   Home page sections: Hero, Work, Services, Process, About, Contact
    art/        SVG artwork for each concept project (cover + mobile screens)
  pages/        Thin route files for each language (see Languages), 404, sitemap.xml, robots.txt
  scripts/      reveal.ts (project images settle into their frames on scroll)
  styles/       global.css: design tokens, type, grid, motion, view transitions
```

## Projects

`src/data/projects.ts` holds the selected work. Every entry describes a real repository:

| Project    | Status        | Links                                                                    |
| ---------- | ------------- | ------------------------------------------------------------------------ |
| Profarb    | Live site     | profarb.vercel.app · github.com/JohanLiebert363/profarb                  |
| Shar Works | Live site     | shar-works.vercel.app · github.com/JohanLiebert363/sharworks             |
| Stonewell  | Concept       | johanliebert363.github.io/buisniseGen · github.com/JohanLiebert363/buisniseGen |
| ECorp      | Early project | github.com/JohanLiebert363/ECorp (not hosted)                            |

Each project has SVG artwork that recreates its homepage and three mobile screens, drawn in the project's own
palette (`src/components/art/`). Profarb's artwork uses the business's real photographs, optimized to WebP in
`public/work/profarb/`. Stonewell is a concept for a fictional brand and is labeled as such on its card and page.

To add a project, add an entry to `projects.ts` (and its Serbian text in the `sr` object below it), an artwork component in `src/components/art/`, register it in
`ProjectArt.astro`, and give its plate a composition (`.work__row--<slug>`) in `src/components/sections/Work.astro`.

## Design system notes

- **Color:** warm paper `#f3f0e9`, ink `#141412`, a single ultramarine accent (`#1f3fd1` on paper, `#8ea3ff` on ink).
  Errors use their own red `--danger` token so they never read as the accent. All text pairs meet WCAG AA.
- **Dark theme:** warm graphite `#1a1917` with ink `#ece8df` and accent `#8ea3ff`; inverted sections sink to `#0e0d0c`.
  Every color is a token in `global.css` (`:root[data-theme='dark']`), so components need no per-theme rules.
  The theme is set before first paint, follows the system until the visitor uses the header toggle, and is then
  saved in `localStorage`. Switching spreads the new theme in a circle from the toggle (View Transitions).
- **Direction:** editorial, like a small printed studio monograph. Structure comes from hairline rules and a
  12-column grid, not from cards. The accent is used only for links, focus and hover. Emphasis is set in italic,
  not in color.
- **Type:** Newsreader (optical-size serif, roman and italic) for display and headings, Schibsted Grotesk for text and
  UI, both self-hosted through Fontsource and preloaded. Labels are sentence case in the text face. Mono only appears
  for hex values. The scale is five sizes (`--t-hero`, `--t-1`, `--t-2`, `--t-3`, body) and spacing uses one ladder
  (`--s-1` … `--s-7`) in `global.css`. Instrument Serif is loaded only for the serif-led project mockups.
- **Motion:** the hero headline rises line by line on load, project images settle into their frames on scroll, and a
  project plate morphs into its case-study cover (cross-document View Transitions). Hover feedback is 140–240 ms.
  Nothing else animates. `prefers-reduced-motion` removes all movement.
- **Performance:** below-the-fold sections use `content-visibility: auto`. Lighthouse (mobile) scores
  96–100 for performance, and 100 for accessibility, best practices and SEO.
