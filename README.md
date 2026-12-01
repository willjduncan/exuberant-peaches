# Will J. Duncan — Portfolio

Personal portfolio site for Will J. Duncan, full-stack developer (C#/.NET, SQL, TypeScript, Azure).

**Live:** https://willjduncan.github.io/exuberant-peaches/

## Stack

- React 19 + TypeScript, built with Vite
- Hand-written CSS Modules with design tokens (light/dark themes, no UI library)
- Deployed to GitHub Pages via GitHub Actions

## Development

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
npm run lint
```

## Editing content

All copy lives in typed data files, so most updates don't touch components:

| File | Contents |
| --- | --- |
| `src/data/profile.ts` | Name, headline, links, bio, "beyond the code" facts |
| `src/data/experience.ts` | Jobs, impact stats, education |
| `src/data/projects.ts` | House Rounds case study and project cards (set `liveUrl` when a demo is back online) |
| `src/data/skills.ts` | Skill groups |

Static files (résumé PDF, images, favicon) live in `public/`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, builds, and publishes `dist/` to GitHub Pages.
In the repo settings, **Pages → Source** must be set to **GitHub Actions**.

## License

MIT
