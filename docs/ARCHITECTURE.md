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

The App Router pre-renders `/` and `/guides/new` from Server Components. The landing page's fictional guide lives beside the route. The interactive editor is a route-local Client Component. The `next-themes` provider and toggle handle the system color preference and persistence of manual overrides in the browser. The layout limits hydration suppression to the root element whose theme class the provider sets.

Tailwind CSS v4 maps utilities to semantic theme tokens defined in `src/app/globals.css`. CSS for the original comic panels lives in `src/app/page.module.css`. The shadcn/ui Button lives in the repository and uses those tokens. `components.json` records the Tailwind setup and import aliases for future component additions.

ESLint uses the Next.js Core Web Vitals, TypeScript, and React Hooks presets. Prettier owns formatting. Type checking generates App Router types before running `tsc --noEmit`. The pnpm lockfile keeps installs reproducible.

## Guide editing and issue-level filtering

- `ComicIssue` contains catalog metadata. Each `ReadingGuideEntry` references an issue ID and stores its guide-specific notes, essential or optional relevance, and curated character, team, and story arc tags. Each issue can appear once per guide. The entry array is the author's reading order.
- The editor keeps the draft and preview controls in React state. Local pointer handling provides drag-and-drop. Move up and down controls use the same ordering operation and announce the new position to assistive technology.
- The preview derives a list from the current guide and filters. An optional issue must match both filters when both are set. Essential issues bypass character and team filters, and essentials-only excludes every optional issue. The display keeps each item's original position. Story arc tags are displayed on entries.
- The TypeScript domain functions have no React or browser dependency. `pnpm test` runs their tests with Node's built-in test runner.

## Future data boundaries

- Persist guide metadata and ordered entries separately from canonical comic issues. Reuse issue IDs across guides and enforce uniqueness of issue IDs within each guide.
- Define how public guide discovery uses character, team, and story arc tags when implementing the discovery index.
- Add Supabase/PostgreSQL with versioned migrations and ownership and visibility policies. Verify that drafts are private and published guides are readable before exposing public guide routes.
- Query Metron through a dedicated server-side integration. Validate and map provider data to the internal issue model. Review attribution, caching, and rate limits before integrating it.
