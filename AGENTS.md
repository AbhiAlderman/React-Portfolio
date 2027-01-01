# Working on the portfolio

Run commands from the repository root with npm. Install from the lockfile with
`npm ci` and start Vite with `npm run dev`. Check changes with `npm run lint`
and `npm run build` (TypeScript and Vite). Use `npm run preview` to inspect the build.

## Adding or editing a project

- Edit card metadata and group order in [projects.ts](src/data/projects.ts).
  Keep each project ID stable. It forms the public URL at `/projects/:id`
  and selects the matching file in [projects](src/data/projects/).
- Check filename case on media imports. Reuse the [MDX components](src/components/mdx/)
  for detail pages and keep a still image available for animated cards.
- Open the home page and the affected detail URL directly. Check mobile navigation,
  keyboard focus, light and dark themes, and reduced motion when changing cards or menus.
  There is no automated test script in package.json.
