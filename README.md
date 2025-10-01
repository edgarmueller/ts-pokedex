# ts-pokedex

A small TypeScript REPL that lets you explore the PokéAPI using the `pokenode-ts` client.
Originally built as a boot.dev exercise — this project provides a simple REPL interface
to look up Pokémon, view a small in-memory pokédex, and experiment with API-backed commands.

Key points
- Uses `pokenode-ts` for API access (it has caching enabled by default).
- Built with TypeScript and run with Node.js.

## Quick start

Prerequisites
- Node.js (16+) and npm

Install

```bash
npm install
```

Run in development (build + run)

```bash
npm run dev
```

Build and run

```bash
npm run build
npm start
```

Run tests

```bash
npm test
```

## REPL usage

Start the app and you'll be dropped into a REPL. Common commands include:

- help — show available commands
- explore <name|id> — fetch and show basic info about a Pokémon
- inspect <name|id> — show more detailed info
- pokedex — view the local pokédex state
- catch <name|id> — attempt to add a Pokémon to your pokédex
- map / mapb — (project-specific commands)
- exit — quit the REPL

Type `help` inside the REPL for the authoritative list and usage information.

## Development notes

- Scripts are defined in `package.json`:
  - `npm run dev` — compile with TypeScript and run `dist/main.js`
  - `npm run build` — compile
  - `npm start` — run compiled output
  - `npm test` — run unit tests with Vitest
- The TypeScript config is in `tsconfig.json`.
- API requests use `pokenode-ts` and `axios` (see `package.json` dependencies).
