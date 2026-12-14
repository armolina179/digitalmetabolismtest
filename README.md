# You Are Here: The Digital Metabolism Test

A work of digital art by [Ariel Molina](http://arielmolina.work). Live at https://digitalmetabolismtest.vercel.app.

Built with React, Vite and TypeScript. Every piece of the site sits in a movable window.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run lint
```

Pushing to `main` on GitHub deploys to Vercel.

## Where things are

| Path | What it is |
| --- | --- |
| `src/pages/` | Home, Test, Results and Learn more (`Resources`) pages |
| `src/pages/Test/testData.ts` | The questions, answers and result texts |
| `src/components/Window.tsx` | The window: drag, fold, bring to front |
| `src/components/ContourMap.tsx` | The results map and its WebGL contour shader |
| `src/components/TechnosphereScroller.tsx` | The technosphere image collage on Learn more |
| `src/content/technosphere-collage.md` | Captions for that collage |
| `src/app/layout/RootLayout.tsx` | Bottom bar, light/dark toggle and test progress |
| `src/styles/globals.css` | All site styles |
| `docs/` | Earlier copy drafts, not used by the site |
