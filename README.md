# PanelPath

PanelPath is a non-commercial, open-source project for creating, customizing, and sharing comic book reading guides. The current prototype includes an interests-first landing page, an interactive editor, and three original fictional demo reading guides.

## Local setup

Install pnpm 11.25.0, as pinned in `package.json`. If installing pnpm through npm, use Node.js 24 LTS.

The project pins Node.js 24.22.3 through `devEngines.runtime`. `pnpm install` downloads this runtime when needed, and pnpm uses it for project scripts regardless of the global Node.js version. The first install requires network access to download the runtime. Use `pnpm exec node --version` to verify the project runtime.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local app](http://localhost:3000), [demo guide catalog](http://localhost:3000/guides), or [guide editor](http://localhost:3000/guides/new). All work without environment variables, service accounts, or API keys. Editor drafts reset when you leave or reload the editor.

## Demo reader smoke test

Start at `/` to discover a guide by character or team. With no choices, all three curated demos appear. Choose Oren Flint to narrow the list to Night Shift, then Relay Crew to see the no-match recovery. Clear interests or Show all guides restores the list; Skip also clears choices and jumps to the guide list. Select a guide title to open its reader. The compact Current Hot Guides section uses editorial fixture metadata and links to the same reader routes.

Check selection, deselection, skip, recovery, and a guide link by keyboard, with visible focus and no horizontal scrolling at 375 px in both color schemes. A first visit defaults to light even when the browser prefers dark. Toggle dark and reload to verify the saved choice survives. Existing saved light, dark or system preferences are honored.

Open these URLs directly in a fresh browser session:

- [Orbit City: First Contact](http://localhost:3000/guides/orbit-city-beginnings)
- [Night Shift: Under the Grid](http://localhost:3000/guides/night-shift-signals)
- [City Side Trips](http://localhost:3000/guides/city-side-trips)

In First Contact, select Mira Vale and Relay Crew. Positions 1, 3, 4 and 5 remain; essential position 4 stays despite matching neither filter. Turn on Essentials only to show positions 1 and 4, then use Clear filters to restore all five issues. Notes and character/team/arc tags stay attached to their issues.

In City Side Trips, select Mira Vale and Night Shift to see the no-match message, then clear the filters. Essentials only also yields no matches because all three entries are optional. An empty editor preview instead says the guide is empty. An unknown URL such as `/guides/missing-guide` shows a guide-specific 404 with a link back to the catalog. Check the selectors, checkbox and Clear filters by keyboard and at phone width in light and dark mode.

These URLs serve fixed in-repository demos, not published editor drafts. Filter choices reset on reload. Spotlight metadata is an editorial demo selection, not live ranking.

## Development commands

| Command             | Purpose                                                     |
| ------------------- | ----------------------------------------------------------- |
| `pnpm check`        | Run linting, the formatting check, and strict type checking |
| `pnpm lint`         | Run ESLint with warnings treated as failures                |
| `pnpm format`       | Apply Prettier formatting                                   |
| `pnpm format:check` | Check formatting without modifying files                    |
| `pnpm typecheck`    | Generate Next.js route types and run TypeScript             |
| `pnpm test`         | Run the domain, demo fixture and discovery tests            |
| `pnpm build`        | Create a production build                                   |
| `pnpm start`        | Serve the production build after `pnpm build`               |

## Project documentation

- [Project goals and scope](docs/PROJECT.md)
- [Application architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Repository guidelines](AGENTS.md)

PanelPath uses the [MIT License](LICENSE).
