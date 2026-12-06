// Keep installer links, the visible integrity label, and release notes tied to the verified v46 artifact.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const apkUrl = 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v46/BingwaFlash_v1.4.6.apk?build=493a67b95b849ca4';
const sha256 = '493a67b95b849ca424f7773234391902eaf5f1f0dab3addfd42d6ed7feb57417';

test('all installer links and visible integrity details match the verified v46 asset', async () => {
  const [html, readme] = await Promise.all([
    readFile(new URL('index.html', root), 'utf8'),
    readFile(new URL('README.md', root), 'utf8'),
  ]);
  const links = [...html.matchAll(/href="([^"]+\.apk(?:\?[^"]*)?)"/g)].map((match) => match[1]);

  assert.equal(links.length, 2, 'both installer buttons must remain present');
  assert.deepEqual(links, [apkUrl, apkUrl]);
  assert.ok(html.includes(sha256), 'the page must display the complete verified SHA-256');
  assert.ok(html.includes('18,480,246'), 'the page must retain the exact byte count');
  assert.ok(html.includes('17.6 MB'), 'the visible file size must match the rounded byte count');
  assert.ok(readme.includes('18,480,246'), 'handoff notes must retain the exact byte count');
  assert.ok(readme.includes(sha256), 'handoff notes must retain the complete verified SHA-256');
});
