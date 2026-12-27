# epedev-portfolio

Static, prerendered React site. Posts live in `src/content/posts/*.md`.

    npm ci
    npm run dev
    npm run build     # typecheck, bundle, prerender into dist/

Deploy: push to `main` (set Pages source to "GitHub Actions"). `BASE_PATH` and `SITE_URL` come from the workflow.
