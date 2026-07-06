$ErrorActionPreference = "Stop"

$requiredFiles = @(
    "src/index.html",
    "src/styles.css",
    "src/app.js",
    "package.json",
    "azure-pipelines.yml"
)

foreach ($file in $requiredFiles) {
    if (-not (Test-Path -LiteralPath $file)) {
        throw "Missing required file: $file"
    }
}

$html = Get-Content -LiteralPath "src/index.html" -Raw

if ($html -notmatch '<link rel="stylesheet" href="styles.css">') {
    throw "index.html must reference styles.css"
}

if ($html -notmatch '<script src="app.js" defer></script>') {
    throw "index.html must reference app.js with defer"
}

if ($html -notmatch '<main') {
    throw "index.html must include a main landmark"
}

$pipeline = Get-Content -LiteralPath "azure-pipelines.yml" -Raw

if ($pipeline -notmatch 'PublishPipelineArtifact@1') {
    throw "azure-pipelines.yml must publish a pipeline artifact"
}

if ($pipeline -notmatch 'artifact: web-app') {
    throw "azure-pipelines.yml must publish the web-app artifact"
}

Write-Host "Static site validation passed."
