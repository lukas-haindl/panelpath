# PanelPath project brief

PanelPath helps comic readers answer what to read next. A reading guide explains which individual issues to read and in which order, including where a crossover interrupts a series or where a reader can start with a character.

## Product goals

- Let guide authors select and reorder issues and explain choices with notes.
- Help readers discover public guides by character, team, or story arc.
- Let readers filter optional issues within a guide by character and team while keeping essential issues in the author's reading order. Readers can also choose an essentials-only view.
- Give published guides shareable links so readers can recommend a specific reading order.
- Keep contributions approachable and develop the project in public under the MIT license.

## Current prototype

The Figma-based UI provides onboarding with persistent character/team interests, personalized discovery, a dedicated filtered/sorted search page and a profile with progress, created guides, followed guides and followed profiles. These features use a clearly separated local mock catalog and validated browser preferences. They do not introduce accounts, live rankings, public discovery, publishing or cloud persistence.

At `/guides/new`, authors can still search the original fictional catalog, order issues, add notes and character, team, and story arc tags, and mark each issue essential or optional. The reader preview applies character and team filters together. Essential issues stay visible, and results preserve original positions. One validated, versioned draft is restored after reloading or returning to the editor, with explicit reset and a session-only fallback. The profile also displays that actual local draft.

Three original demo guides can also be read directly at `/guides/[slug]`, with a catalog at `/guides`. The standalone reader and editor preview share the filtering UI and rules, including a clear-filters action. These fixed demos are not published user drafts and need no account.

New visitors enter through `/onboarding`; continuing or skipping opens `/discover`. All new mock guide links resolve to the shared reader, with clearly labeled synthetic issue records and browser-local following/progress. Covers and profile data remain replaceable fixtures. New visitors see a light default and saved theme choices remain respected. Public community discovery and authoritative external metadata remain future milestones.

The product is centered on original descriptions and issue ordering. It does not distribute scans or digitized comics.
