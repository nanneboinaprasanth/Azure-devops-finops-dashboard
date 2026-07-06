# Architecture

FinOps Domain is a dependency-light static web application with a CI/CD pipeline.

## High-Level Design

```text
User Browser
    |
    v
src/index.html
    |
    +-- src/styles.css
    |
    +-- src/app.js
            |
            +-- landing page interactions
            +-- financial risk calculations
            +-- compliance gate calculations
            +-- DOM rendering

Azure DevOps Pipeline
    |
    +-- validate static files
    +-- run Node tests
    +-- build dist output
    +-- publish web-app artifact
    +-- preview release stage
```

## Application Layers

### Presentation

`src/index.html` contains the page sections:

- Hero section
- Market status strip
- Financial services cards
- Command center
- Platform tabs
- Security controls
- Contact call to action

`src/styles.css` contains the responsive dashboard layout, panels, badges, progress bars, and mobile breakpoints.

### Application Logic

`src/app.js` owns the page behavior and testable financial helper functions.

Important functions:

- `calculateFinancialRisk` scores risk from complexity, findings, and failed gates.
- `calculateGateCompletion` reports compliance gate progress.
- `formatPercent` formats metric values consistently.
- `getRiskLabel` converts numeric risk scores into Low, Medium, or High labels.
- `initializeApp` wires the browser events and renders the dashboard.

### Build Scripts

`scripts/build.js` copies source files into `dist`.

`scripts/serve.js` serves either `dist` or `src` locally.

`scripts/validate-static-site.ps1` checks required files and pipeline settings.

### Tests

`test/app.test.js` uses Node's built-in test runner. It tests:

- Required source files
- HTML script and stylesheet wiring
- Pipeline artifact configuration
- Sprint summary logic
- Work item filtering
- Capacity grouping
- Release risk calculation

## Pipeline Architecture

`azure-pipelines.yml` has two stages.

### Build

The build stage:

1. Checks out the repository.
2. Installs Node.js 20.
3. Runs static validation.
4. Runs unit tests.
5. Builds the app into `dist`.
6. Publishes `dist` as the `web-app` pipeline artifact.

### ReleasePreview

The preview stage:

1. Downloads the `web-app` artifact.
2. Inspects the artifact contents.
3. Targets the `dev` environment.

This stage is intentionally simple so it can be replaced later with Azure Static Web Apps, App Service, Storage Static Website, or another deployment target.
