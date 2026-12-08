// Keep installer links, the visible integrity label, and release notes tied to the verified v47 artifact.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const apkUrl = 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v47/BingwaFlash_v1.4.7.apk?build=a211ede01980ed69';
const sha256 = 'a211ede01980ed69586078b254e4b27098ffef4f17ac611f1bddfc23b76e75e6';

test('all installer links and visible integrity details match the verified v47 asset', async () => {
  const [html, readme] = await Promise.all([
    readFile(new URL('index.html', root), 'utf8'),
    readFile(new URL('README.md', root), 'utf8'),
  ]);
  const links = [...html.matchAll(/href="([^"]+\.apk(?:\?[^"]*)?)"/g)].map((match) => match[1]);

  assert.equal(links.length, 2, 'both installer buttons must remain present');
  assert.deepEqual(links, [apkUrl, apkUrl]);
  assert.ok(html.includes(sha256), 'the page must display the complete verified SHA-256');
  assert.ok(html.includes('11,188,157'), 'the page must retain the exact byte count');
  assert.ok(html.includes('10.7 MB'), 'the visible file size must match the rounded byte count');
  assert.ok(readme.includes('11,188,157'), 'handoff notes must retain the exact byte count');
  assert.ok(readme.includes(sha256), 'handoff notes must retain the complete verified SHA-256');
});
