# Secured by Connor

My penetration testing portfolio: box write-ups, tools, technique notes and learning progress.
Built with [Astro](https://astro.build) and deployed by Netlify on every push to `main`.

- Site: https://securedbyconnor.netlify.app/
- LinkedIn: https://www.linkedin.com/in/connorstevensonf/

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:4321, shows drafts
npm run build    # production build into dist/, drafts left out
npm run preview  # serves dist/
```

## Adding content

Everything is driven by the header (frontmatter) at the top of each Markdown file. A bad header fails the build, so mistakes never reach the live site.

| What | Where | Template |
|---|---|---|
| Solved box | `src/content/boxes/` | `src/content/boxes/_template.md` |
| Box write-up | `src/content/writeups/` | `src/content/writeups/_template.md` |
| Note or cheat sheet | `src/content/notes/` | `src/content/notes/_template.md` |
| Tool or project | `src/content/projects/` | copy an existing file, and set `builtWith` to `me` or `ai-assisted` |

Files whose names start with `_` are ignored. Set `draft: true` to see a page on the dev server without publishing it.

Boxes and write-ups are tracked separately:

- **Box entries** are added as soon as a box is solved. They hold the setting, story, topics, difficulty, flag count and repo, and drive the Learning progress counts, tier totals, "Tested in" column and solved boxes list, plus the Practice boxes section on Projects (when `repo` is set).
- **Write-ups** point at their box with `box:` and take topics and difficulty from it. Publishing one adds the "Written up" badge and link to the box, and puts it in the Write-ups list and filters.
- **Topics and difficulty tiers** are fixed lists in `src/lib/taxonomy.ts`. Add a topic there first.
- **Roadmap, Academy topic status and certifications** live in `src/data/roadmap.ts`. The Progress page shows the current phase as progress bars: Academy topics studied, Python MOOC parts done (`currentPhase.mooc.partsDone`), and practice boxes and code reviews (both from box entries). A bar appears once its track has progress; until then its `now` line shows. `comingUp` names the next one or two phases.
- **Python practice tools** live in `src/data/tracks.ts`. Add finished tools to `pythonTools` and they join the Tools list on the Projects page with a "Python practice" tag. Box entries take an optional `review` field for code reviews.

## Layout

```text
src/
  content/         boxes, write-ups, notes and projects (Markdown)
  content.config.ts  header schemas
  data/roadmap.ts  topic study status and certifications
  lib/             topic lists and content helpers
  layouts/Base.astro
  pages/           one file per route
  styles/global.css
netlify.toml       build settings, redirects and security headers
```
