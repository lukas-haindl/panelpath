# PanelPath

PanelPath is a non-commercial, MIT-licensed app for comic reading guides. This local prototype implements the supplied Figma Onboarding, Discover, Search and Profile screens alongside the existing issue-level editor and original fictional demo readers.

## Local setup

Use Node.js 24 LTS and pnpm 11.25.0, as pinned in `package.json`. The project runtime is Node.js 24.22.3 through `devEngines.runtime`; pnpm downloads it when needed and uses it for project scripts. The first install needs network access. No environment variables or service credentials are required.

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm test
pnpm build
pnpm dev
```

Open [the app](http://localhost:3000). On Windows PowerShell, use `pnpm.cmd` if execution policy blocks `pnpm.ps1`. Verify the project runtime with `pnpm.cmd exec node --version`; pnpm itself needs a compatible global Node.js installation to start.

## Pages and local behavior

| Route            | Behavior                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------ |
| `/`              | Opens Onboarding for new visitors, Discover after continuing or skipping                               |
| `/onboarding`    | Select multiple characters and teams; selections persist immediately; Skip clears interests            |
| `/discover`      | Recommendations based on saved interests, mock trending/popular guides, global search                  |
| `/search`        | Dedicated search with combined type, experience, era and length filters and six sort orders            |
| `/profile`       | Reading progress, created demo guides plus the actual local editor draft, followed guides and profiles |
| `/guides/[slug]` | Shared issue-level reader; new mock guides expose browser-local progress and following                 |
| `/guides`        | The three original fictional demo guides                                                               |
| `/guides/new`    | Existing editor, issue ordering, notes, relevance, tags, reader preview and draft restore/reset        |

Profile sections have direct links through `?tab=progress`, `created`, `following` and `profiles`. Search accepts `q`, `sort`, `era` and comma-separated `interests` IDs; interactive filters remain temporary view state. Theme controls, Create a guide and Edit interests are in the footer. New visitors default to light; saved theme preferences remain respected.

The Figma catalog and profiles are clearly marked local demo data. Rankings and publication history are simulated. The new comic reading orders contain **synthetic issue records**, not authoritative comic bibliographies. Typographic covers use original text/shape placeholders and can be replaced through the cover model. No copyrighted comic art is bundled. The original fictional editor catalog is unchanged.

## Smoke test

Start the development server and test at desktop, tablet and phone widths:

1. Open `/onboarding`, select Spider-Man and X-Men with mouse or keyboard, reload, and continue. Discover should show Spider-Man, X-Men and House of X recommendations. Edit interests also supports deselection and Skip.
2. Submit X-Men in the global search. Check Modern, then Under 20 issues: three results narrow to House of X. Switch sorting, remove chips, clear filters and try a query with no results. At phone width, expand and collapse Filters.
3. Open a new mock guide, change its progress and follow status, then inspect `/profile`. Edit the profile, reload and verify persistence. Inspect all four profile sections and follow/unfollow a demo profile.
4. Open `/guides/new`. Enter a title; add Orbit City #1 and Signal Lost #3; move Signal Lost up using the keyboard. Edit Orbit City's notes, relevance and character/team/arc tags. Reload and verify every field and the order. The draft must appear under Created guides in the profile and link back to the editor.
5. In the editor, test Reset draft and Keep editing. Discard only a disposable test draft. A confirmed reset clears only the editor draft, focuses the title and stays empty after reload.
6. Open `/guides/orbit-city-beginnings`. Mira Vale + Relay Crew shows positions 1, 3, 4 and 5; Essentials only shows 1 and 4. Clear filters restores all five.
7. Repeat keyboard navigation and inspect light/dark mode at 375 px. Check visible focus, readable dialogs, no horizontal scrolling and accessible filter counts. Unknown guide URLs should show the guide-specific 404.

Validation on 2026-12-10: `pnpm check`, all **36 tests**, and `pnpm build` passed. The development app was inspected at 1440, 768 and 375 px and compared visually with all four Figma screenshots. Browser checks included onboarding persistence/skip, search/filter/sort/empty states, profile editing/following, reader progress and the editor restore path. The original reader's combined filters still produced 4/5 and 2/5 results. See [implementation and validation notes](docs/FIGMA_IMPLEMENTATION.md) for boundaries.

Local data is not backed up, synced, published or shared. The editor keeps one draft per browser origin. Preferences use a separate validated, versioned storage key. When storage fails, current changes remain available for the session and a notice explains the limitation. Multiple tabs are not synchronized; the last successful save wins. Screen-reader speech and other browser engines have not been manually verified.

## Development commands

| Command       | Purpose                                                               |
| ------------- | --------------------------------------------------------------------- |
| `pnpm check`  | Lint, formatting and strict TypeScript checks                         |
| `pnpm test`   | Domain, fixture, discovery, search, preferences and local draft tests |
| `pnpm build`  | Production build                                                      |
| `pnpm dev`    | Development server                                                    |
| `pnpm start`  | Serve the production build                                            |
| `pnpm format` | Apply Prettier formatting                                             |

## Documentation and attribution

- [Project goals and scope](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Figma implementation](docs/FIGMA_IMPLEMENTATION.md)
- [Roadmap](docs/ROADMAP.md)
- [Repository guidelines](AGENTS.md)
- [Inter](https://rsms.me/inter/), by Rasmus Andersson, self-hosted under the [SIL Open Font License](src/app/fonts/OFL.txt)

PanelPath uses the [MIT License](LICENSE), including the existing shadcn/ui attribution.
