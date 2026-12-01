# Oleg Volkov’s portfolio

An Astro portfolio for oleg-volkov.com. Edit the homepage and project list in
`src/pages/index.astro`.

## Run locally

Use Node.js 24. Run `npm ci` and `npm run dev`. Open the local address printed
in the terminal. Run `npm run build` to produce the static site in `dist/`.

## Publish

Push this directory to the public GitHub repository
`oleg-volkov-dev/oleg-volkov-dev.github.io` on the main branch.
Select Settings → Pages → Source → GitHub Actions in the repository.
The included workflow deploys on pushes to main and supports manual runs.
Set the custom domain to `oleg-volkov.com` in Pages before pointing DNS at it.
