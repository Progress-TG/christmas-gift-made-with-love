# A Christmas Wrapped in Love

A three-page Christmas surprise website:
1. Opening page
2. Christmas tree with 12 clickable presents and letter reveals
3. Final Merry Christmas page

## Files
- `index.html` — page structure
- `style.css` — burgundy, champagne-gold styling and tree/present animations
- `script.js` — letter content and interactions

## Before publishing
- Replace the placeholder text in `script.js` under `The Gift of Being Seen`.
- Review the wording in all letters. The supplied wording has been preserved as provided.
- Update the date/title if needed.

## GitHub Pages
1. Create a new public GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and this README to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Choose the static site workflow if prompted, or add the workflow below as `.github/workflows/static.yml`.
6. Push to `main`. GitHub Actions will deploy the site.

### `.github/workflows/static.yml`
```yaml
name: Deploy static content to Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Pages
        uses: actions/configure-pages@v5
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: "."
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```
