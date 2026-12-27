# Oleg Volkov’s portfolio

A static portfolio for an MLOps / AI infrastructure engineer, built with Astro,
TypeScript, and CSS. It combines a resume-style homepage with dedicated pages
for DriftWatch, CanaryVision, and Snitchilibrium.

The repository is `oleg-volkov-dev/oleg-website`. The site URL configured in
[`astro.config.mjs`](astro.config.mjs) is `https://oleg-volkov.com`.

## Site structure

| Page | Content |
| --- | --- |
| `/` | Overview, experience, projects, education, skills, and contact |
| `/projects/driftwatch/` | Drift monitoring, model evaluation, and release decisions |
| `/projects/canaryvision/` | Image classification, staged rollouts, and rollback |
| `/projects/snitchilibrium/` | Agent simulation, cooperation, betrayal, and character profiles |

The homepage has section navigation with an active-section indicator. On mobile,
a **Sections** button opens the menu, and work experience details can be expanded
individually. Anchor links and work experience content remain available without
JavaScript.

Project cards lead to pages generated from a shared template and data model.
Each page includes an overview, technology stack, dashboard screenshot, workflow,
scenarios, limitations, local setup instructions, and repository links. A sticky
section bar and links to the other projects provide navigation.

The project pages share typography, spacing, and responsive layouts, with a
separate accent color and logo for each project. DriftWatch and CanaryVision
show upright logos beside the desktop introduction. All three pages use small
logos beside their titles on mobile. Snitchilibrium also includes illustrated
title artwork, a selectable gallery of 13 characters, and terrain illustrations;
all character profiles remain visible when JavaScript is disabled.

The homepage, DriftWatch, and CanaryVision use an animated pipeline background
with a pause control. Snitchilibrium uses a static arena grid. Animation and
smooth scrolling respect reduced-motion preferences.

## Run locally

Run commands from the repository root. Choose Docker or a local Node.js setup;
both use port 4321 by default.

### Docker

Install Docker with Compose support and start the Docker daemon (Docker Desktop
on macOS). Then run:

```sh
./scripts/dev.sh up
```

Open <http://localhost:4321>. The script recreates the development container,
installs locked dependencies with `npm ci`, and waits for the server to respond.
Source files are mounted into the container, so edits reload automatically.
Dependencies live in a Docker volume; no host Node.js installation is required.
Run `up` again after changing dependencies.

```sh
./scripts/dev.sh status  # Show container status
./scripts/dev.sh logs    # Follow logs; Ctrl+C stops following
./scripts/dev.sh down    # Stop and remove the development container and network
```

Stopping the setup preserves the dependency volume and local files. To reset
Docker dependencies, run `docker compose down --volumes`, then start it again.
This removes the Compose dependency volume, not the host's `node_modules/`.

### Local Node.js

Use Node.js 24 to match the Docker environment:

```sh
npm ci
npm run dev
```

Open the URL printed by Astro, normally <http://localhost:4321>. Press **Ctrl+C**
to stop it. The Docker helper does not stop a server launched directly with npm.

## Build and preview

With local Node.js:

```sh
npm run build
npm run preview
```

The build generates the static site in `dist/`, including all project routes
and optimized images. Preview serves that build locally; open the URL printed
by Astro. Rebuild after changing source files to update the preview.

To build inside the running development container instead:

```sh
docker compose exec -T web npm run build
```

Because the repository is mounted into the container, the generated `dist/`
directory is also available on the host.

There is currently no automated test or lint script in `package.json`. Before
publishing, run the build and check the homepage and all three project pages at
desktop and mobile widths. Check section links, the mobile menu, experience
expanders, and character selection. The gallery should also expose all profiles
with JavaScript disabled.

## Edit content and styling

| File or directory | What to edit |
| --- | --- |
| [`src/pages/index.astro`](src/pages/index.astro) | Homepage content, resume data, contact links, navigation, and homepage styles |
| [`src/data/projects.ts`](src/data/projects.ts) | Shared project data for homepage cards and dedicated pages |
| [`src/pages/projects/[slug].astro`](src/pages/projects/[slug].astro) | Shared project layout, section navigation, responsive logos, and page styles |
| [`src/components/ProjectCard.astro`](src/components/ProjectCard.astro) | Homepage project card layout and styling |
| [`src/components/CharacterGallery.astro`](src/components/CharacterGallery.astro) | Character selection, profiles, and terrain presentation |
| [`src/data/snitchilibrium-artwork.ts`](src/data/snitchilibrium-artwork.ts) | Snitchilibrium artwork imports, character descriptions, and terrain content |
| [`src/components/PipelineBackground.astro`](src/components/PipelineBackground.astro) | Pipeline illustration, animation, and pause control |
| [`images/`](images/) | Profile photo, university logo, screenshots, and illustrated artwork |
| [`public/projects/`](public/projects/) | SVG project logos, also used as project-page favicons |
| [`astro.config.mjs`](astro.config.mjs) | Site URL used to generate project canonical links |
| [`compose.yaml`](compose.yaml) and [`scripts/dev.sh`](scripts/dev.sh) | Docker development setup and helper commands |

Homepage data lives near the top of `index.astro`: `workExperience`, `degrees`,
`certifications`, `skillGroups`, `languages`, `contact`, and `github`. Roles are
listed most recent first. The profile photo is `images/Profile.webp`; the
University of Oregon logo is `images/uoregon-logo.png`.

Project copy is curated from the projects' source repositories. Update the
workflow descriptions, limitations, commands, and guide links when those
projects change. This portfolio displays their documentation and screenshots;
it does not run their services or simulation.

### Add or update a project

1. Add a square SVG logo under `public/projects/` and a screenshot under
   `images/projects/`.
2. Import the screenshot in `src/data/projects.ts` and add an entry matching
   the `Project` type. Use a unique `slug`, set the accent color and repository
   URL, and fill in the page content, screenshot alt text, and guide paths.
3. Build and inspect the generated card and `/projects/<slug>/` page. Both are
   generated automatically from the same entry, along with links from the
   other project pages.

The optional `artwork` field enables the illustrated hero and character gallery
currently used by Snitchilibrium. `workflowTitle`, `scenariosTitle`,
`scenarioLabel`, and `footer` customize wording within the shared layout.

Keep image assets local. Astro generates responsive WebP variants for imported
images; files under `public/` are served as-is. The project assets are bundled
copies, so the build does not require the sibling project repositories.

## Deployment

Deploy the contents of `dist/` to a static host after a successful build. The
site uses root-relative links and is configured for a domain root, not a
repository-name subpath. Update `astro.config.mjs` if the public URL changes.

This repository currently contains no GitHub Actions deployment workflow or
`CNAME` file. Deployment automation, hosting settings, and custom-domain DNS
must be configured separately; a push to `main` alone does not establish a
deployment process in this repository. The Docker Compose service is for local
development.

## Generated and local files

Commit source files, assets, configuration, `package.json`, and
`package-lock.json`. The `.gitignore` excludes `node_modules/`, `.astro/`,
`dist/`, local environment files, logs, and editor/OS files. These directories
are generated locally and are not required in a source commit.
