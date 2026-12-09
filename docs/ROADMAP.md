# PanelPath roadmap

## Foundation

- Establish the App Router project, shared UI and theme conventions, and contributor docs.
- Ship a responsive landing page with a fictional example and verify the production build.

## Guide authoring and issue-level filtering

- The prototype editor supports adding, removing, and reordering fictional issues with drag-and-drop or keyboard-accessible buttons.
- Authors can add notes, mark each issue essential or optional, and curate character, team, and story arc tags at the entry level.
- The reader preview supports issue-level character and team filters and an essentials-only view. Essential issues survive filters in the author's reading order, and story arc tags appear on entries.
- One versioned local draft preserves guide details, ordered entries, notes, relevance and tags across reloads and leave/return. The editor validates saved data, confirms reset and reports session-only storage fallback. The README documents the combined beta smoke path.

## Accounts, persistence, and sharing

- Fixed fictional demo guides are available at stable reader URLs, with shared issue-level filters, essentials-only and clear controls. This does not publish editor drafts.

- Introduce Supabase and PostgreSQL with migrations and row-level security policies for drafts and published guides.
- Add accounts and ownership, then support durable drafts and published guides with shareable URLs.
- Test author-only mutations and public read access before opening publication.

## Discovery and comic metadata

- The landing now discovers fixed demo guides by their editorial character/team focus, with clear/skip recovery and curated spotlight links. New visitors default to light while explicit theme choices persist.

- Add public guide discovery and filtering by character, team, and story arc.
- Reuse issue-level character and team filtering in published guide views.
- Integrate Metron for issue lookup after confirming metadata usage terms, attribution, and request limits.
- Establish community reporting and moderation workflows before encouraging wider participation.
