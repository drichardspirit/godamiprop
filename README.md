# Godami Properties

Next.js App Router, strict TypeScript, Tailwind CSS and local Inter fonts. Use Node 22.19 or later in the 22 series. Run commands from this folder.

## Local development

1. Run `npm ci` to install locked dependencies.
2. Run `npm run dev` and open http://localhost:3000.
3. Run `npm run check` for lint, format and type checks.
4. Run `npm run build` followed by `npm start` for the production server.

The phase-one landing page links to Instagram. Indexing is disabled until launch. No credentials or external database are needed.

## Project layout

- `src/app` contains routes, metadata and shared styles. Use `@/` for imports from src.
- [Requirements](PRD.md), [navigation](Sitemap.md) and [visual direction](Design.md) describe the planned product. Use “Schedule inspection” for the inspection action.
- The root HTML, CSS, JavaScript, server, test and PNG boards preserve the original demo. Run `npm run prototype` at http://127.0.0.1:3140 and `npm run test:prototype` in another terminal with Edge installed. This test mocks submissions. The local visits database stays outside Git and the Next.js build.

## Delivery

Push main to a GitHub repository and import that repository in Vercel with the Next.js preset, root directory and Node 22. Use preview deployments for review. GitHub Actions runs checks and a production build on pushes and pull requests. Configure required checks in GitHub before merging.

Keep future credentials in .env.local and Vercel environment settings. Only expose values intended for browsers through NEXT_PUBLIC_ variables. Use separate preview and production databases when persistence is introduced.


# godamiprop
