# FinOps Domain

A medium-level static web project for a secure financial platforms landing page. It includes:

- A usable HTML/CSS/JavaScript FinOps landing page
- A generated finance hero image stored in `src/assets`
- Interactive counters, tabs, risk scoring, compliance gates, and scroll controls
- Node-based test and build scripts
- An Azure DevOps multi-stage pipeline that validates, tests, builds, publishes, and previews the artifact

## Run Locally

Open `src/index.html` in a browser, or run these commands if Node.js 20+ is installed:

```bash
npm test
npm run build
npm start
```

## Azure DevOps Pipeline

1. Create a repository in Azure DevOps.
2. Push this folder to the repository.
3. In Azure DevOps, create a new pipeline and select the existing `azure-pipelines.yml`.
4. Run the pipeline.

The pipeline validates the static files, runs the unit tests, builds the site into `dist`, publishes `dist` as a `web-app` pipeline artifact, and runs a preview deployment stage against the `dev` environment.

## Documentation

- [Startup Guide](docs/STARTUP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)

## Project Structure

```text
.
|-- azure-pipelines.yml
|-- docs/
|   |-- ARCHITECTURE.md
|   |-- STARTUP.md
|   `-- TROUBLESHOOTING.md
|-- package.json
|-- scripts/
|   |-- build.js
|   |-- serve.js
|   `-- validate-static-site.ps1
|-- src/
|   |-- assets/
|   |   `-- finance-hero.png
|   |-- app.js
|   |-- index.html
|   `-- styles.css
`-- test/
    `-- app.test.js
```
