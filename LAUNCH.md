# Publishing

GitHub Pages serves www.mindwalletedu.com from this repository.

1. In Settings > Pages, set Source to "GitHub Actions" (needed once).
2. Every push to `main` builds the site and publishes it (.github/workflows/deploy.yml).

The previous hand-written site is kept on the `backup-before-react` branch.
To go back, set Settings > Pages back to "Deploy from a branch" and choose `backup-before-react`.
