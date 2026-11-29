# PanelPath roadmap

## Foundation

- Establish the App Router project, shared UI and theme conventions, and contributor docs.
- Ship a responsive landing page with a fictional example and verify the production build.

## Guide authoring

- Define guides, individual issues, and ordered guide entries with optional notes.
- Build an editor for adding, removing, and reordering issues, including a keyboard-accessible reorder control.
- Validate the editing and reading experience with fictional fixtures.

## Accounts, persistence, and sharing

- Introduce Supabase and PostgreSQL with migrations and row-level security policies for drafts and published guides.
- Add accounts and ownership, then support durable drafts and published guides with shareable URLs.
- Test author-only mutations and public read access before opening publication.

## Discovery and comic metadata

- Add public guide discovery and filtering by character, team, and story arc.
- Integrate Metron for issue lookup after confirming metadata usage terms, attribution, and request limits.
- Establish community reporting and moderation workflows before encouraging wider participation.
