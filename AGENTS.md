# PanelPath repository guidelines

## Project goals

- Build a non-commercial, MIT-licensed, community-driven app for creating, customizing, discovering, and sharing comic book reading guides.
- Treat individual comic issues and their order within a guide as core concepts. Design future discovery around characters, teams, and story arcs.
- Keep the foundation usable locally with a single package install and no service credentials. Implement only the scope requested in the current task.

## Coding standards

- Use strict TypeScript and semantic HTML. Prefer specific types, explicit validation of untrusted inputs, and readable names. Avoid `any` and broad type assertions.
- Use Tailwind utilities, shared CSS theme tokens, and source-owned shadcn/ui components. Keep page-specific styling with the page. Verify keyboard access, visible focus, small-screen layout, and both color schemes when changing the UI.
- Use pnpm and check in the lockfile with dependency changes. Prefer stable, compatible dependencies and reuse framework or existing project functionality before adding packages.
- Run `pnpm check` and `pnpm build` before handing off changes. Update the relevant project docs when scope, setup, or architecture changes.

## Architecture constraints

- Use the Next.js App Router under `src/app`. Default to Server Components and add client boundaries for interactivity or browser APIs.
- Keep shared UI in `src/components` and shadcn/ui primitives in `src/components/ui`. Keep framework-independent utilities in `src/lib`. Colocate route-specific code with its route until another route needs it.
- Introduce Supabase/PostgreSQL and Metron only when implementing their roadmap milestones. Keep privileged data access and provider credentials server-side. Convert external records to PanelPath's own model at the integration boundary.

## Security and content

- Never commit secrets, real `.env` files, database dumps, or credentials. Reserve `NEXT_PUBLIC_` for intentionally public values. Example environment files may contain placeholder values only.
- When adding mutations, validate input on the server and verify authorization for every operation. Enable and test PostgreSQL row-level security for user-owned data when persistence is introduced. Define explicit publication and ownership rules before allowing public reads.
- Treat user content and provider responses as untrusted. Render plain text by default. If rich text is added, sanitize it and restrict unsafe links. Keep sensitive values out of client bundles, error responses, and logs.
- Use original or appropriately licensed assets and record any required attribution. Use fictional examples in the starter UI and avoid copyrighted comic art.
