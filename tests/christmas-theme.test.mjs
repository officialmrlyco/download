import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (relPath) => fs.readFileSync(new URL(`../${relPath}`, import.meta.url), 'utf8');

const css = read('christmas-theme.css');
const js = read('christmas-theme.js');
const indexHtml = read('index.html');
const tutorialsHtml = read('tutorials/index.html');

test('download christmas-theme assets and HTML pages contain zero Mojibake', () => {
  for (const [name, content] of [
    ['christmas-theme.css', css],
    ['christmas-theme.js', js],
    ['index.html', indexHtml],
    ['tutorials/index.html', tutorialsHtml],
  ]) {
    assert.doesNotMatch(content, /(?:â€|Ã|\uFFFD)/, `${name} must not contain Mojibake`);
  }
});

test('download homepage and tutorials page link christmas-theme CSS and JS', () => {
  for (const [name, html] of [
    ['index.html', indexHtml],
    ['tutorials/index.html', tutorialsHtml],
  ]) {
    assert.match(html, /christmas-theme\.css\?v=20261208-xmas/, `${name} must include christmas-theme.css`);
    assert.match(html, /christmas-theme\.js\?v=20261208-xmas/, `${name} must include christmas-theme.js`);
  }
});

test('download christmas-theme.js includes kill switch, reduced-motion, visibility, and dark/light support', () => {
  assert.match(js, /var\s+SEASONAL_CHRISTMAS_ENABLED\s*=\s*true/);
  assert.match(js, /\/tutorials/);
  assert.match(js, /prefers-reduced-motion:\s*reduce/);
  assert.match(js, /visibilitychange/);
  assert.match(js, /data-theme/);
});

test('download christmas-theme.css keeps snow and garlands non-interactive and supports both themes', () => {
  assert.doesNotMatch(css, /body::before\s*\{/);
  assert.match(css, /#bf-snow-canvas\s*\{[^}]*pointer-events:\s*none/);
  assert.match(css, /\.bf-xmas-garland\s*\{[^}]*pointer-events:\s*none/);
  assert.match(css, /\[data-theme="dark"\]/);
  assert.match(css, /\[data-theme="light"\]/);
});
