# Startup Guide

Use this guide to start the FinOps Domain landing page locally or from an Azure DevOps repository.

## Prerequisites

- Node.js 20 or later
- Git
- Azure DevOps project and repository

The app can also be opened directly from `src/index.html` because it is a static HTML/CSS/JavaScript project.

## Local Startup

1. Open a terminal in the project root.
2. Run the tests:

```bash
npm test
```

3. Build the deployable output:

```bash
npm run build
```

4. Start the local server:

```bash
npm start
```

5. Open `http://localhost:3000`.

## Azure DevOps Startup

1. Create a new Azure DevOps repository.
2. Push this project to the repository.
3. Go to **Pipelines**.
4. Create a new pipeline from the existing `azure-pipelines.yml` file.
5. Run the pipeline.

The pipeline creates a `web-app` artifact from the `dist` folder.

## First Demo Flow

1. Open the dashboard.
2. Review the financial operations hero and market strip.
3. Open the command center section.
4. Move the release complexity slider and switch platform tabs.
5. Run the Azure DevOps pipeline and inspect the published artifact.
