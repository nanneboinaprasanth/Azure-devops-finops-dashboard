# Troubleshooting

Common issues and fixes for the Azure DevOps Delivery Hub.

## Node Is Not Recognized

Error:

```text
node is not recognized as the name of a cmdlet
```

Fix:

1. Install Node.js 20 or later.
2. Close and reopen the terminal.
3. Run:

```bash
node --version
npm --version
```

The Azure DevOps pipeline installs Node automatically with `NodeTool@0`, so this issue only affects local development.

## Tests Do Not Run

Error:

```text
npm test fails
```

Fix:

1. Confirm Node.js 20 or later is installed.
2. Confirm `package.json` has this script:

```json
"test": "node --test"
```

3. Run:

```bash
npm test
```

## Build Folder Is Missing

Problem:

`dist` does not exist.

Fix:

Run:

```bash
npm run build
```

The build script recreates `dist` every time.

## Pipeline Artifact Is Missing

Problem:

Azure DevOps does not show the `web-app` artifact.

Fix:

Check `azure-pipelines.yml` contains:

```yaml
- task: PublishPipelineArtifact@1
  inputs:
    targetPath: dist
    artifact: web-app
```

Also confirm the build step finished successfully before the publish step.

## PowerShell Validation Fails

Problem:

The validation script reports a missing file or incorrect HTML reference.

Fix:

Run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\validate-static-site.ps1
```

Then check that these files exist:

- `src/index.html`
- `src/styles.css`
- `src/app.js`
- `package.json`
- `azure-pipelines.yml`

Also confirm `index.html` includes:

```html
<link rel="stylesheet" href="styles.css">
<script src="app.js" defer></script>
```

## Local Server Shows Old Content

Problem:

The browser still shows an older version.

Fix:

1. Stop the server.
2. Run `npm run build`.
3. Start the server again with `npm start`.
4. Hard refresh the browser.

The server uses `dist` if it exists, otherwise it uses `src`.

## Release Preview Stage Fails

Problem:

The `ReleasePreview` stage cannot download the artifact.

Fix:

1. Confirm the Build stage succeeded.
2. Confirm the artifact name is `web-app`.
3. Confirm the preview stage uses:

```yaml
- download: current
  artifact: web-app
```
