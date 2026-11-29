# PanelPath architecture

## Application structure

| Path                | Responsibility                                                                   |
| ------------------- | -------------------------------------------------------------------------------- |
| `src/app`           | App Router routes and layouts, metadata, theme tokens, and route-specific styles |
| `src/components`    | Shared components and client-side theme controls                                 |
| `src/components/ui` | Source-owned shadcn/ui primitives                                                |
| `src/lib`           | Shared utilities, currently the Tailwind class merger                            |
| `docs`              | Product scope, architecture, and roadmap                                         |

## Rendering and styling

The App Router pre-renders `/` from a Server Component. The fictional guide lives beside the route because it serves a single page. The `next-themes` provider and toggle handle the system color preference and persistence of manual overrides in the browser. The layout limits the hydration suppression to the root element whose theme class the provider sets.

Tailwind CSS v4 maps utilities to semantic theme tokens defined in `src/app/globals.css`. CSS for the original comic panels lives in `src/app/page.module.css`. The shadcn/ui Button lives in the repository and uses those tokens. `components.json` records the Tailwind setup and import aliases for future component additions.

ESLint uses the Next.js Core Web Vitals, TypeScript, and React Hooks presets. Prettier owns formatting. Type checking generates App Router types before running `tsc --noEmit`. The pnpm lockfile keeps installs reproducible.

## Future data boundaries

- Store guide metadata separately from canonical comic issues. A guide entry will reference an issue and carry its guide-specific ordering and optional notes. This supports using the same issue across different guides.
- Associate guides with characters, teams, and arcs for discovery. Decide how tags are curated alongside the first filtering implementation.
- Add Supabase/PostgreSQL with versioned migrations and ownership and visibility policies. Verify that drafts are private and published guides are readable before exposing public guide routes.
- Query Metron through a dedicated server-side integration. Validate and map provider data to the internal issue model. Review attribution, caching, and rate limits before integrating it.
