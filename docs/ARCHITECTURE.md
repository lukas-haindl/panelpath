# PanelPath architecture

## Application structure

| Path                | Responsibility                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------- |
| `src/app`           | App Router routes and layouts, metadata, theme tokens, and route-specific styles             |
| `src/components`    | Shared components and client-side theme controls                                             |
| `src/components/ui` | Source-owned shadcn/ui primitives                                                            |
| `src/lib`           | Framework-independent reading guide types and rules, fictional catalog, and shared utilities |
| `docs`              | Product scope, architecture, and roadmap                                                     |

## Rendering and styling

The App Router pre-renders `/`, `/guides`, `/guides/new`, and the three known `/guides/[slug]` routes from Server Components. Unknown guide slugs call `notFound()` and use a guide-specific recovery page. Landing discovery and the interactive editor use route-local Client Components. The `next-themes` provider defaults new visitors to light; existing saved light, dark or system choices still apply. The toggle persists manual overrides in the browser. The layout limits hydration suppression to the root element whose theme class the provider sets.

Tailwind CSS v4 maps utilities to semantic theme tokens defined in `src/app/globals.css`. The landing uses those utilities for editorial lists and lightweight interest controls. The shadcn/ui Button lives in the repository and uses those tokens. `components.json` records the Tailwind setup and import aliases for future component additions.

ESLint uses the Next.js Core Web Vitals, TypeScript, and React Hooks presets. Prettier owns formatting. Type checking generates App Router types before running `tsc --noEmit`. The pnpm lockfile keeps installs reproducible.

## Guide editing and issue-level filtering

- `ComicIssue` contains catalog metadata. Each `ReadingGuideEntry` references an issue ID and stores its guide-specific notes, essential or optional relevance, and curated character, team, and story arc tags. Each issue can appear once per guide. The entry array is the author's reading order.
- The editor keeps the draft and preview controls in React state. Local pointer handling provides drag-and-drop. Move up and down controls use the same ordering operation and announce the new position to assistive technology.
- The preview derives a list from the current guide and filters. An optional issue must match both filters when both are set. Essential issues bypass character and team filters, and essentials-only excludes every optional issue. The display keeps each item's original position. Story arc tags are displayed on entries.
- The TypeScript domain functions have no React or browser dependency. `pnpm test` runs their tests with Node's built-in test runner.

## Demo reader catalog

- `src/lib/demo-guides.ts` contains three typed, original fictional guides with stable IDs and slugs. Editorial spotlight order and reason are reusable metadata, not live rankings. `getGuideDiscoveryTags` derives all available reader tags from entries. Each fixture also declares its editorial character/team focus in `interests`; regression tests ensure these interests occur in the guide. Discovery uses that focus rather than treating every crossover appearance as a guide's subject.
- `/guides` lists the fixtures and `/guides/[slug]` resolves only known catalog slugs. Static params and page metadata come from the same catalog; no editor draft is published through these URLs.
- `src/components/reading-guide-reader.tsx` is the shared Client Component for the standalone reader and editor preview. Both use `filterEntries` and support combined character/team filters, essentials-only and clearing all filters. Results keep original positions and distinguish an empty guide from no matching entries. Filter state is local to the view and resets on reload.
- Regression tests check issue/tag references, unique IDs/slugs, reserved routes, spotlight metadata, discovery tags, and the fixture filtering contract.

## Landing discovery

- The Server Component at `/` passes lightweight catalog summaries into `src/app/guide-discovery.tsx`; full entry data stays outside that client boundary. Spotlight links render on the server from the same fixture metadata.
- `src/lib/guide-discovery.ts` filters by a single character and/or team, combining both choices. With no choices it preserves curated catalog order. It also projects summaries and orders editorial spotlight picks without modifying the source fixtures.
- Interest buttons expose pressed state and use native keyboard activation. Selection updates the list immediately; a live result count announces changes. Clear and skip reset both choices, and the no-match action restores results with focus on the list heading. Choices are session state and do not alter reader filters or editor drafts.

## Future data boundaries

- Persist guide metadata and ordered entries separately from canonical comic issues. Reuse issue IDs across guides and enforce uniqueness of issue IDs within each guide.
- Define how public guide discovery uses character, team, and story arc tags when implementing the discovery index.
- Add Supabase/PostgreSQL with versioned migrations and ownership and visibility policies. Verify that drafts are private and published guides are readable before exposing public guide routes.
- Query Metron through a dedicated server-side integration. Validate and map provider data to the internal issue model. Review attribution, caching, and rate limits before integrating it.
