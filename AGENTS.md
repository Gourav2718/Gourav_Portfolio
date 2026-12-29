# Repository Guidelines

## Project Structure & Module Organization

This repository is a Next.js 14 app using the App Router. `app/` contains the route entry point (`page.js`), shared layout (`layout.js`), and global styles (`globals.css`). Reusable page sections live in `components/` (for example, `Hero.js` and `Projects.js`). Keep portfolio content in `data/profile.js` and static images, documents, and other public assets in `public/`. There is currently no project-owned test directory.

## Build, Test, and Development Commands

- `npm install` installs dependencies from `package-lock.json`.
- `npm run dev` starts the local development server at `http://localhost:3000`.
- `npm run build` creates the production build and catches compile-time issues.
- `npm run start` serves the production build; run it after `npm run build`.

## Coding Style & Naming Conventions

Use JavaScript with React function components and the existing import alias (`@/components/...`, `@/data/...`). Follow the surrounding style: two-space indentation, semicolons, and double-quoted strings in JSX/JavaScript. Name component files with PascalCase (such as `Contact.js`), and use descriptive camelCase for variables and functions. Use Tailwind utility classes for component styling; keep shared baseline styles in `app/globals.css`. No formatter or linter is configured in `package.json`, so match nearby code and keep changes focused.

## Testing Guidelines

No test framework or test script is configured. For changes, run `npm run build` to verify the app compiles. When adding tests, place them alongside the relevant code or in a clearly named test directory, use a consistent `*.test.js` or `*.spec.js` suffix, and document the chosen runner and command in `package.json`.

## Commit & Pull Request Guidelines

Git history is not available in this checkout, so the repository has no verifiable commit message convention. Use short imperative commit subjects, for example `Improve project cards`. Pull requests should describe the user-visible change, list verification commands and results, link related issues when applicable, and include screenshots for visual or responsive UI changes.

## Content and Configuration

Update portfolio details through `data/profile.js` rather than duplicating personal information in components. Store public assets under `public/`; do not commit secrets or private credentials. Keep dependencies locked through `package-lock.json` when changing `package.json`.
