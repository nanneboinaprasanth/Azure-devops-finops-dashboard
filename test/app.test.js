const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {
  calculateFinancialRisk,
  calculateGateCompletion,
  formatPercent,
  getBuildMessage,
  getRiskLabel
} = require('../src/app');

const root = path.resolve(__dirname, '..');

test('web app contains required source files', () => {
  for (const file of ['index.html', 'styles.css', 'app.js']) {
    assert.equal(fs.existsSync(path.join(root, 'src', file)), true);
  }

  assert.equal(fs.existsSync(path.join(root, 'src', 'assets', 'finance-hero.png')), true);
});

test('home page is wired to stylesheet and script', () => {
  const html = fs.readFileSync(path.join(root, 'src', 'index.html'), 'utf8');

  assert.match(html, /<link rel="stylesheet" href="styles\.css">/);
  assert.match(html, /<script src="app\.js" defer><\/script>/);
  assert.match(html, /FinOps Domain/);
  assert.match(html, /assets\/finance-hero\.png/);
});

test('pipeline configuration publishes a web app artifact', () => {
  const pipeline = fs.readFileSync(path.join(root, 'azure-pipelines.yml'), 'utf8');

  assert.match(pipeline, /PublishPipelineArtifact@1/);
  assert.match(pipeline, /artifact: web-app/);
});

test('getBuildMessage includes a formatted date', () => {
  const message = getBuildMessage(new Date('2026-07-06T10:00:00Z'));

  assert.match(message, /^Build configured on /);
  assert.match(message, /2026/);
});

test('financial risk combines complexity, findings, and failed gates', () => {
  const risk = calculateFinancialRisk({
    complexity: 44,
    openFindings: 3,
    failedGates: 2
  });

  assert.equal(risk, 86);
  assert.equal(getRiskLabel(risk), 'High');
});

test('gate completion reports completed and total gate counts', () => {
  const completion = calculateGateCompletion([
    { status: 'passed' },
    { status: 'pending' },
    { status: 'passed' },
    { status: 'failed' }
  ]);

  assert.deepEqual(completion, {
    completed: 2,
    total: 4,
    percent: 50
  });
});

test('formatPercent formats decimal values consistently', () => {
  assert.equal(formatPercent(99.9, 1), '99.9%');
  assert.equal(formatPercent(24, 0), '24%');
});
