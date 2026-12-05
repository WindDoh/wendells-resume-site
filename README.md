# Wendell Barnes | Résumé and Portfolio

A public, single-page résumé and portfolio covering Wendell Barnes’s career, current focus, selected projects, leadership approach, and technical experience.

**Live site:** [wendells-resume-site.vercel.app](https://wendells-resume-site.vercel.app)  
**Hosting:** [Vercel project `wendells-resume-site`](https://vercel.com/winddohs-projects/wendells-resume-site). The verified production deployment is built from this repository’s `main` branch. The Vercel URL above is the verified production address; `wendellbarnes.com` is not listed as a domain on this Vercel project.

## Run locally

Use Node.js 20.9 or newer and npm. The checked-in [npm lockfile](package-lock.json) keeps installs reproducible.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The app uses Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4. Builds need access to Google Fonts for the Geist fonts configured through `next/font/google`.

## Where to make updates

- [`src/app/page.tsx`](src/app/page.tsx) assembles the homepage sections.
- [`src/components/`](src/components/) contains the résumé content and UI, including the hero, career timeline, project spotlight, and footer.
- [`src/app/layout.tsx`](src/app/layout.tsx) defines the page title, description, and social metadata; [`src/app/globals.css`](src/app/globals.css) holds global styles.

## Verify and release

1. Run `npm run lint` and `npm run build` before merging a site change. To preview the production build locally, run `npm start` after building.
2. Review the site at a narrow phone width and a desktop width. For content edits, check the affected section and any links you changed.
3. After a release, confirm in Vercel that the production deployment points to the intended commit, then open the live URL. A successful build or a preview alone does not confirm what the public site is serving.

No GitHub Actions build check was visible on `main` when this README was updated. Until one is added, run the checks above locally for changes to the site.
