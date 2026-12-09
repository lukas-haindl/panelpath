# PanelPath project brief

PanelPath helps comic readers answer what to read next. A reading guide explains which individual issues to read and in which order, including where a crossover interrupts a series or where a reader can start with a character.

## Product goals

- Let guide authors select and reorder issues and explain choices with notes.
- Help readers discover public guides by character, team, or story arc.
- Let readers filter optional issues within a guide by character and team while keeping essential issues in the author's reading order. Readers can also choose an essentials-only view.
- Give published guides shareable links so readers can recommend a specific reading order.
- Keep contributions approachable and develop the project in public under the MIT license.

## Current prototype

The landing page introduces the project through a curated fictional guide catalog. At `/guides/new`, authors can search a fictional catalog, order issues, add notes and character, team, and story arc tags, and mark each issue essential or optional. The reader preview applies issue-level character and team filters together. Essential issues stay visible, and filtered results preserve their positions in the original guide. Story arc tags appear in the preview. One validated, versioned draft is saved on the current browser and restored after reloading or returning to the editor, with explicit reset and a session-only fallback when storage is unavailable. Public guide discovery, publishing, accounts, cloud persistence, and external comic metadata are future milestones.

Three original demo guides can also be read directly at `/guides/[slug]`, with a catalog at `/guides`. The standalone reader and editor preview share the filtering UI and rules, including a clear-filters action. These fixed demos are not published user drafts and need no account.

The landing page starts with character and team interests and immediately narrows the curated demo list. Current Hot Guides is explicitly an editorial demo selection. New visitors see a light default while saved theme choices remain respected. Public community discovery is still a future milestone.

The product is centered on original descriptions and issue ordering. It does not distribute scans or digitized comics.
