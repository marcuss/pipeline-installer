# Contributing to pipeline-installer

This is a single-maintainer project (Marcus). Issues + bug reports welcome. PRs reviewed but rarely accepted (single-user codebase).

## Where development happens

- **Planning + tracking:** issues live in [marcuss/war-room](https://github.com/marcuss/war-room/issues?q=label%3Aproduct) under EPIC #49
- **Code:** here in `marcuss/pipeline-installer`
- **Bugs found by users:** open in war-room, label `product` + `reported`

## Development setup

```bash
git clone git@github.com:marcuss/pipeline-installer.git
cd pipeline-installer
npm install
npm run build
npm link    # makes `pipeline-installer` available globally for testing
```

## Project structure

See [README.md → Architecture](README.md#architecture).

## Conventions

- Conventional commits (feat/fix/refactor/docs/test/chore)
- TypeScript strict mode, no `any` without comment
- Prettier defaults
- Vitest for tests

## Commercial support

For commercial install help or customizations, [book a discovery call](https://marcuss.pro). Standard: $5k setup + $3k/mo for 90 days.

## License

MIT
