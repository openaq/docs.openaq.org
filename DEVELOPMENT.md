# Developing OpenAQ Docs

Source for [docs.openaq.org](https://docs.openaq.org), built with [Astro Starlight](https://starlight.astro.build).

## Setup

Requires Node.js `>=26` and pnpm `>=11`.

```sh
pnpm install
pnpm dev
```

## Commands

| Command          | Action                                          |
| :--------------- | :---------------------------------------------- |
| `pnpm dev`       | Start the dev server                            |
| `pnpm build`     | Run `astro check`, then build to `./dist/`      |
| `pnpm preview`   | Serve the production build locally              |
| `pnpm knip`      | Find unused files, exports and dependencies     |

Type errors fail the build, so run `pnpm astro check` before pushing.

