# PanelPath

PanelPath is a non-commercial, open-source project for creating, customizing, and sharing comic book reading guides. The current prototype includes a landing page and an interactive editor with a fictional comic catalog.

## Local setup

Install Node.js 24 LTS (Node.js 22.13+ on the 22.x release line also works) and pnpm 11.25.0, as pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local app](http://localhost:3000) or go directly to [the guide editor](http://localhost:3000/guides/new). Both work without environment variables, service accounts, or API keys. Editor drafts reset when you leave or reload the editor.

## Development commands

| Command             | Purpose                                                     |
| ------------------- | ----------------------------------------------------------- |
| `pnpm check`        | Run linting, the formatting check, and strict type checking |
| `pnpm lint`         | Run ESLint with warnings treated as failures                |
| `pnpm format`       | Apply Prettier formatting                                   |
| `pnpm format:check` | Check formatting without modifying files                    |
| `pnpm typecheck`    | Generate Next.js route types and run TypeScript             |
| `pnpm test`         | Run the reading guide domain tests                          |
| `pnpm build`        | Create a production build                                   |
| `pnpm start`        | Serve the production build after `pnpm build`               |

## Project documentation

- [Project goals and scope](docs/PROJECT.md)
- [Application architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Repository guidelines](AGENTS.md)

PanelPath uses the [MIT License](LICENSE).
