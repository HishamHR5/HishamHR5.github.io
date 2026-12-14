# Hisham R S · Resume site

A one-page resume website, built with Angular 22. It uses standalone components, signals and the new control flow. The page is prerendered to static HTML at build time, so it loads fast, works with search engines and can be hosted anywhere.

## Run it

```bash
npm install
npm start          # http://localhost:4200
npm test           # unit tests (Vitest)
npm run build      # static site in dist/resume/browser
```

## Change the content

All the text lives in **`src/app/data/resume.ts`**. Edit that file only. The components read from it.

| What | Where in `resume.ts` |
| --- | --- |
| Name, headline, intro, email, links | `profile` |
| The 4 numbers under the hero | `stats` |
| Jobs | `experience` |
| Projects | `projects` |
| Stack logos | `stack` |
| Education, certifications, awards | `education`, `recognition` |
| Skills | `skills` |

## Add your photo, logos and screenshots

1. Put the files in `public/`, for example:
   - `public/images/photo.jpg` (square, at least 800 × 800 px)
   - `public/images/tinyquiz.png` (16:10, for example 1280 × 800 px)
   - `public/icons/angular.svg` and the other logos
2. Write the paths in `resume.ts`, without `public/`:
   ```ts
   photo: 'images/photo.jpg',
   { name: 'Angular', icon: 'icons/angular.svg' },
   image: 'images/tinyquiz.png',
   ```
   When a path is `null`, the site shows a clean placeholder: your initials, the first two letters of the tool, or the project name.

For logos, use each project's official brand files or the [Simple Icons](https://simpleicons.org) set, and follow each brand's usage rules.

## Project structure

```
src/
  index.html                 title, meta description, Open Graph tags, JSON-LD (Person)
  styles.css                 design tokens, grid, cards, scroll animations, phone layout
  app/
    data/resume.ts           all content
    app.ts / app.html        page layout (12-column grid)
    sections/
      hero.ts                headline and buttons
      profile-card.ts        photo and name (small round photo on phones)
      stat-card.ts           one number card
      experience.ts          jobs
      stack.ts               logo grid
      projects.ts            project cards
      education-recognition.ts
      skills.ts
      site-footer.ts
```

## Design notes

- **Fonts:** Bricolage Grotesque for headings and numbers, and Plus Jakarta Sans for body text. Both are self-hosted from npm (`@fontsource-variable/...`), so there is no request to Google.
- **Colors:** dark greys with one accent (`--accent: #7aa2ff`). Change the tokens at the top of `styles.css`.
- **Motion:** cards come up on load and rise into view on scroll, and a progress line shows at the top. These are CSS-only scroll-driven animations. Browsers without support (Firefox today) show the page with no animation. When a visitor sets "reduce motion", the page does not move.
- **Phones:** below 900 px the grid becomes one column, the name card moves to the top with a small round photo, and the stats show 2 per row.

## Deploy

**GitHub Pages:** push to a repository named `<username>.github.io` (or any repository) on the `main` branch. The workflow in `.github/workflows/deploy.yml` builds and publishes the site. In the repository, open Settings › Pages and set Source to "GitHub Actions". For a repository that is not `<username>.github.io`, change `--base-href` in the workflow to `/<repository-name>/`.

**Firebase Hosting:**
```bash
npm i -g firebase-tools
firebase init hosting     # public directory: dist/resume/browser, single-page app: No
npm run build && firebase deploy
```

**Vercel or Netlify:** build command `npm run build`, output directory `dist/resume/browser`.
