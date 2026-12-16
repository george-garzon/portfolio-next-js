# Portfolio implementation

The visual baseline is [chroxify/website at 4901fdd](https://github.com/chroxify/website/tree/4901fdd6542950ed5c0f17573d6b453b32ca59bd). The font files, Central icon paths, interface-study assets/components, pointer previews, shader utilities, hover surface, screensaver and TV error page come from that revision. Study photographs retain the source's Unsplash provenance in `crafts/photos.ts`'s upstream description; their files live under `public/portfolio/photos`.

Adaptations for this project:

- Next.js route groups and `next/link` replace the reference router/build system. `/blog` remains the writing route. `navigation.ts` adapts the TV remote to Next's router.
- Framer Motion supplies the reference demos' Motion APIs. Vite environment reads use `process.env.NODE_ENV`.
- Fonts load with `next/font/local` through `font-faces.ts`, shared by the root and route-group layouts; production builds make no Google Fonts request. `tokens.css` defines values on the portfolio shell; `reference.css` scopes reference rules to that shell. `utilities.css` adds utility names without clearing the existing app palette.
- `portfolio.css` implements George's shared shell and rows. Safe-area/mobile variables are explicit here because the CSS optimizer rewrites scoped root selectors.
- React refs for animation callbacks synchronize in layout effects. Preview input capability uses `useSyncExternalStore`; preview transitions synchronize with animation frames. WebGL readiness is an explicit effect-driven state, documented at its narrow lint exception.
- George's existing biography, jobs, projects, screenshots and posts remain the content. Project categories are retained rather than inventing dates or metrics. Monograms are used where a project has no supplied logo.
- Interface studies are credited on their detail pages. They are working local demos; the waitlist and order examples do not submit data to a service.
- Discovery counts stay in local storage. No reference visitor/star API or invented analytics are included.
- `frame.tsx` supplies the same local fonts and shell to portfolio and app landing/legal routes. The original floating navigation concept now uses the shared tokens, liquid hover widths, active states, tooltips and a persistent theme choice. Every page has header/footer home links and the dock’s Home action.
- Megaship, Labs, Engine, Scraper Admin Dashboard, Expo and Wedding Services are the latest project entries. Engine/Admin link to local details because no public product URL was supplied. Megaship, Labs and Wedding Services use captured public-site previews; every project also has a text-only card fallback.
- Pointer positioning and grain dissolve retain the reference machinery. Captions now crossfade, cards resize between image and text-only states, keyboard focus opens them, and long-press works with either kind.
- The homepage includes all 45 supplied skills in four groups, plus personal gaming, family and food interactions. The purple player and snack game are local SVG/React UI.
- The source-shaped egg button appears in the Experiments heading and footer. Its entries each have a real trigger; local progress, hints, keyboard effects and the game live in `eggs.ts`, `easter-eggs.tsx` and `hobbies.tsx`. Counts are calculated from the registry and discovered IDs rather than a fixed sample value.

Keep generated browser evidence outside the repository. The root parity audit records the baseline and verification results.

The primary Experiments catalog now contains six examples selected from George's own repositories: Megaship's boarding pass, Wedding Services' blurred heading, Expo's price history, Engine's stacked crawl geometry, Labs' copy-for-AI control, and Homeport's sliding tabs. Original samples are stored under `content/experiments`; browser adaptations are identified on each page. The earlier reference studies remain available at their existing URLs but are no longer the primary catalog. Project media provenance is recorded in `public/portfolio/ASSETS.md`.

Megaship's root detail page links to nested `labs`, `engine`, `scraper-admin` and `expo` pages. Existing flat URLs remain valid. George E. Garzon, LLC replaces Homeport as the current position; no company start year was invented. Aero is listed using its public repository metadata and available local artwork; the inspected public repository has no commits.

AI experience is an additive showcase at `/experiments`, using the page content supplied in `ai-experiments.md`. Its editable content lives in `content/experiments/ai-experiments.md`; the setup guide is excluded. A server-rendered Markdown component supports the document's native details/summary controls, tables and status spans. Animated Soon badges respect reduced motion. Homepage and Crafts highlights link to the showcase; all six project components and seven older craft URLs are preserved. The existing Experiments dock link continues to open `/crafts` and remains active on the AI page.

`soon-badge.tsx` adapts the reference's caution-tape button and hard-hat canvas effect. Homepage/Crafts highlights and AI article status spans render this shared component, using the existing reference styles and touch targets. Clicking records the Hard hat discovery; reduced motion suppresses the falling hats and tape animation.

The additional repository studies are selected by George: Homeport’s first two booking steps and favorites flow, Wedding Services’ opening envelope, and ContraVest’s angled image reveal. `design-concepts.ts` records source paths and adaptation boundaries; source snapshots are stored under `content/experiments` and exposed in expandable detail sections. These replace the speculative design concepts. Booking and favorites use local sample data; envelope artwork and cabin photography are copied from the original repositories. No booking, payment, authentication, or inquiry service is connected.
