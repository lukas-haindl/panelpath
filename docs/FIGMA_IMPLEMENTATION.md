# Figma UI implementation

## Scope and source

Implement the supplied Onboarding (3:289), Discover (3:390), Search (3:508), Profile (3:602) and component library (3:129) from file `uasWHWGIdmhIQrHyNPz8UQ`. Figma design context and screenshots were retrieved through MCP on 2026-12-10. The prototype only specifies the shared button's immediate hover state; navigation and data interactions follow the requested functionality.

## Plan

1. Reuse the source-owned Button and existing guide/issue models. Introduce Figma's Inter typography, warm neutral surfaces, red accents, rounded cards, navigation, interest cards and typographic covers as shared tokens/components.
2. Add `/onboarding`, `/discover`, `/search` and `/profile`, with `/` routing according to the stored onboarding state. Preserve the existing editor, local draft key, fictional fixtures and reader rules.
3. Keep replaceable presentation/mock data separate from the original fictional catalog. Persist validated interests and local demo profile interactions without accounts or a backend. Search combines query, type, experience, era and length filters and supports sorting.
4. Reuse the reader model for mock guide details, expose local following/progress, and show the actual editor draft in the profile's created-guides view.
5. Run checks/tests/build, inspect the development app at 1440, 768 and 375 px, compare the four screens with Figma screenshots, verify keyboard paths and editor persistence, update docs, commit and open a draft PR. Do not merge.

## Assets and data boundaries

The Figma screens contain native text/shape placeholders, not comic images or SVG artwork. Covers and avatars remain data-driven and replaceable. The Inter variable font is self-hosted from the official Inter distribution with its OFL license. No temporary Figma asset URLs are runtime dependencies.

Comic titles, counts, rankings, profiles and reading orders in the new mock catalog are demonstration data, not authoritative comic metadata or live community activity. Original fictional editor records remain unchanged. Preference/profile changes are browser-local, with a session fallback if storage is unavailable. No public publishing, real following, accounts, API credentials or backend are introduced.

## Validation

Validated on 2026-12-10 with the pinned project runtime:

Implementation commit: `070a1ef` (`codex/figma-ui-implementation`).

- `pnpm check`: ESLint with zero warnings, Prettier and strict TypeScript passed.
- `pnpm test`: 36 tests passed, including the original 27 regressions and nine new search/preference tests.
- `pnpm build`: production compilation, TypeScript and prerendering passed; all original routes and nine new mock guide routes resolve.
- Development server inspection at 1440, 768 and 375 CSS pixels. Compared the four desktop pages with MCP's original Figma screenshots. Corrected the mixed-unit Tailwind breakpoint order, mobile profile text compression and profile spacing/progress alignment found during comparison.
- Checked onboarding multi-selection, reload restoration, keyboard activation, Continue and Skip; global search, combined filters, sorting, chips, no results and mobile filter disclosure; local profile editing/reload, followed-profile actions, reader progress and guide following reflected in profile counters.
- Checked original editor at 375 px in light/dark: add two issues, keyboard reorder, note/relevance/character/team/arc edits, reload restore, preview and profile draft link. Confirmed original reader combined filters still show 4/5 issues and essentials-only 2/5.
- Inspected visible keyboard focus and the profile dialog/Escape path; measured no horizontal overflow on the inspected new pages and editor. No captured browser error/warning logs remained at the final profile inspection.

Responsive layouts preserve the visual identity while allowing content to grow. Desktop guide sections retain full card borders instead of reproducing the source's bottom-edge clipping. Search descriptions hide on narrower screens where the same title/subtitle/link already appear in the card. The footer adds explicit demo labeling, editor access and theme controls outside the supplied composition.

Limits: profile activity/rankings are seeded local simulations; no backend, accounts, publishing or cloud sync. All preference IDs/progress and draft data are validated on restore. Storage denial/quota/corruption are covered through injected adapters. Multiple tabs are not synchronized. Screen-reader speech and other browser engines have not been manually verified. Browser screenshots were inspected interactively; no pixel-diff automation or saved screenshot-baseline suite was added.
