# Oleg Volkov’s portfolio

An Astro portfolio for oleg-volkov.com. Edit the homepage in
`src/pages/index.astro` and project content in `src/data/projects.ts`.

The homepage flows through Overview, Experience, Projects, Education, Skills, and Contact,
with direct links at `#overview`, `#experience`, `#projects`, `#education`, `#skills`, and `#contact`.
A fixed menu on the right highlights the section being read and provides smooth
scrolling between sections. On smaller screens it uses compact labels. Links also
work without JavaScript, and scrolling respects reduced-motion preferences.

The decorative pipeline background lives in `src/components/PipelineBackground.astro`.
Its slow animation respects reduced-motion preferences and can be paused with the
button in the bottom-left corner.

Update your degree and certifications in
the `degrees` and `certifications` arrays near the top of `src/pages/index.astro`.
Each entry has a `title` and `institution`, with optional `period` and `url` fields
for dates and a credential link or PDF. The degree entry uses
`images/uoregon-logo.png` through its optional `logo` field. Empty lists show “details coming soon.”

Update roles in the `workExperience` array in the same file, most recent first.
Each entry has `role`, `company`, and `period` fields, with optional `location`,
`description`, `highlights` (a list of bullet points), and `url` (the employer’s
website). The Experience section shows a placeholder until roles are added.

The resume content includes the three MiCROTEC roles, University of Oregon degree,
and credentials. Edit `skillGroups` for technical skills and `languages` for spoken
languages. Keep hands-on exposure qualifiers with the relevant skills.

Edit the `contact` object near the top of `src/pages/index.astro` to update the
email address and full LinkedIn profile URL. Email opens a new message in the
visitor’s mail app. Empty contact fields show a placeholder instead of a broken link.
The portfolio omits your phone number; the source resume PDF is not included in the site.

The profile photo is imported from `images/Profile.webp`. Replace that file to
update it, or change the import near the top of `src/pages/index.astro`.
Astro generates responsive WebP images with a centered 4:5 crop at build time.

## Run locally

### With Docker (recommended)

Start Docker Desktop, then from this repository run:

```sh
./scripts/dev.sh up
```

This installs the locked dependencies inside Docker, starts the site in the
background, and waits until it responds. Open <http://localhost:4321>.
Edits to the source files reload automatically. No local Node.js install is needed.
Run the same command after changing dependencies; it recreates the development
container, and each container start runs `npm ci`.

When finished:

```sh
./scripts/dev.sh down
```

This runs `docker compose down`, which is enough to stop this Docker setup:
it stops and removes the project's containers and network. It keeps the Docker
image and dependency volume so they can be reused. It also keeps local files
such as `node_modules/`, `.astro/`, and `dist/`; these are ignored by Git.
Docker Desktop itself remains running; you can quit it afterward if desired.

Other useful commands:

```sh
./scripts/dev.sh logs    # Follow logs; Ctrl+C only exits the log viewer
./scripts/dev.sh status  # Check container status
```

For a fresh Docker dependency volume, run `docker compose down --volumes`.
This deletes the project's Docker dependency volume; the next `up` reinstalls it.
It does not delete your source files or local `node_modules/`.

### Without Docker

Use Node.js 24:

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. Press **Ctrl+C** in that terminal
to stop the server. `docker compose down` does not stop a server launched directly
with npm. Run `npm run build` to produce the static site in `dist/`.

### What belongs in Git

Commit source files, configuration, scripts, `package.json`, and
`package-lock.json`. The `.gitignore` excludes installed dependencies, generated
output, local environment files, logs, and editor/OS files. Ignoring these files
keeps them out of Git's changes list without deleting them from disk.

## Publish

Push this directory to the public GitHub repository
`oleg-volkov-dev/oleg-volkov-dev.github.io` on the main branch.
Select Settings → Pages → Source → GitHub Actions in the repository.
The included workflow deploys on pushes to main and supports manual runs.
Set the custom domain to `oleg-volkov.com` in Pages before pointing DNS at it.

## Project pages

Homepage cards open `/projects/driftwatch/`, `/projects/canaryvision/`, and
`/projects/snitchilibrium/`.
`src/pages/projects/[slug].astro` generates each page from the shared, typed
project list in `src/data/projects.ts`. Each entry includes its overview,
workflow, scenarios, limitations, setup instructions, and repository guides.
Copy is curated from the projects’ local READMEs and documentation; update it
when project behavior changes.

To add a project, add an entry to that list, put its SVG logo in
`public/projects/`, and import its dashboard screenshot from `images/projects/`.
The homepage card and dedicated page are generated together. Use the same square
logo format for a consistent project identity; `accent`, `logo`, and `logoAlt`
control the card, page accents, hero emblem, and favicon.

Project icons, dashboard screenshots, and Snitchilibrium’s title, character,
and terrain artwork are copied from their source repositories. Assets are bundled locally, so builds and page
loads do not depend on those sibling repositories or remote image hosts.

Snitchilibrium’s artwork and character profiles live in
`src/data/snitchilibrium-artwork.ts`. Its optional `artwork` entry enables the
illustrated hero and character gallery; the gallery shows every profile when
JavaScript is unavailable. `workflowTitle`, `scenariosTitle`, `scenarioLabel`,
and `footer` let projects adapt the shared copy to their subject.

Project pages intentionally omit large numeric stat blocks. Keep any necessary
technical numbers in the explanations where they have context.
