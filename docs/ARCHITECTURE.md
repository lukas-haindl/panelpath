# PanelPath architecture

## Application structure

| Path                | Responsibility                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------ |
| `src/app`           | Next.js App Router routes, metadata, theme tokens, local Inter font and route-specific UI        |
| `src/components`    | Navigation, cards, interest controls, reader, shared browser-store hooks and theme controls      |
| `src/components/ui` | Source-owned shadcn/ui Button                                                                    |
| `src/lib`           | Framework-independent guide rules, catalogs, search/recommendations and validated browser stores |
| `docs`              | Product scope, architecture, design implementation and roadmap                                   |

## Rendering and styling

Routes default to Server Components. Onboarding, discovery, search and profile interaction live in route-specific Client Components. `/` uses a small client redirect after reading the browser's onboarding state. `/search` and `/profile` await and validate `searchParams` on the server. Guide routes are statically generated from known slugs and unknown slugs use `notFound()`.

Tailwind v4 maps semantic tokens in `globals.css` to Figma's warm surfaces and red accents. Shared cards and navigation reuse those tokens. Responsive breakpoints use consistent rem units so their cascade order stays correct. Desktop uses three guide columns, tablet two and mobile one; search filters collapse below desktop. The profile overview becomes a compact grid on phones. Content grows naturally instead of copying Figma's clipped fixed-height containers.

Inter is self-hosted through `next/font/local` with its OFL license. No remote font request is required for build or runtime. `next-themes` defaults to light and respects saved light/dark/system choices. Root hydration suppression is limited to the theme-bearing HTML element. Native controls, pressed buttons, named landmarks, live counts, skip links, progress semantics and native modal dialogs provide keyboard and accessibility foundations.

## Models and catalogs

`ComicIssue` contains issue metadata. `ReadingGuideEntry` references an issue ID and stores notes, relevance and character/team/arc IDs. Entry order is the reading order. An issue may occur once in each guide.

`fictional-catalog.ts` and `demo-guides.ts` retain the original editor catalog and three original guides. `/guides` lists them. The original discovery utility and its domain tests remain available, although the old landing component has been superseded.

`mock-catalog.ts` owns the separate Figma presentation fixtures: interests, nine guides, typographic covers, seed reader/profile activity and followed profiles. A discriminated `GuideCover` supports text/shape placeholders or replaceable image assets. To use images, supply appropriately licensed local assets, or configure allowed remote image hosts. The fixtures adapt to PanelPath's existing guide/issue model; generated issue records are explicitly synthetic and displayed as such on detail pages. They are not Metron data or real community activity.

`catalog-search.ts` combines query tokens with type, experience, era, length and optional interest IDs. Groups combine with AND; selected options within each group use OR. Query matching includes related interest/search metadata. Relevance, popularity, trending, publication date and issue-count sorting never mutate the catalog. Recommendations score overlap across all selected interests and handle the no-match case explicitly.

## Shared reader and preserved editor

`ReadingGuideReader` serves standalone readers and the editor preview. Its optional tag catalog defaults to the original fictional tags, allowing the Figma mock readers to supply their own tags without changing filtering rules. `GuideTags` uses the same boundary. Optional entries must match character and team filters together; essential entries bypass both. Essentials-only excludes optional entries, and all results preserve original numbering.

The editor retains catalog search, drag-and-drop, keyboard move actions, notes, relevance, tags, preview and reset. `useLocalDraft` moved to shared components so the profile can read the real editor draft through the same validated store. A newly mounted editor/profile restores the latest saved copy. Profile draft inspection never writes an empty draft.

## Browser-local state

- `local-draft.ts` owns version 1 of `panelpath.reading-guide-draft`. Validation rejects unsupported versions, unknown/duplicate issues and tags, invalid relevance/types and oversized text. Title, description and notes retain limits of 200, 10,000 and 5,000 characters.
- `app-preferences.ts` owns version 1 of `panelpath.app-preferences`: onboarding completion, multiple interest IDs, profile name/handle, per-guide progress and followed guide/profile IDs. It reconstructs a whitelist of known IDs and valid field values; corrupt/obsolete data falls back without an initial overwrite.
- Both use stable server/loading snapshots and `useSyncExternalStore`. Storage is read after hydration on subscription; only explicit changes write. Failed writes preserve current session state and report the durability limitation. Theme preferences use a separate key.
- Following, progress, profile edits and created demo guides are local simulations. There is no account, public publishing, external mutation, synchronization or backup. Seed issue totals include mock historical reading; subsequent progress changes adjust that total. The actual editor draft remains private to its browser origin. Multiple tabs are not synchronized; last successful writer wins.

Tests use Node's built-in runner and injected storage adapters. They cover ordering/filter rules, catalog references, combined search/sorts, recommendations, schema validation, hydration protection, restore/reset and storage read/write/removal failures. ESLint, Prettier and strict TypeScript run through `pnpm check`.

## Future boundaries

Introduce persistence and external providers only for their requested milestones. Keep provider credentials and privileged access server-side, validate provider records and map them to PanelPath's model. Persist guide metadata and ordered entries separately from canonical issues. Define ownership/publication rules, private drafts and tested PostgreSQL row-level security before public data access or mutations. Review licensing, attribution, caching and rate limits before replacing mock assets or metadata with provider content.
