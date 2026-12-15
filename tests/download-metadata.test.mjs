// Keep installer links, the visible integrity label, and release notes tied to the verified v48 artifact.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const apkUrl = 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v48/BingwaFlash_v1.4.8.apk?build=8c3f8c04c1c988d7';
const sha256 = '8c3f8c04c1c988d72170b3e2da2be0af1e189c124a9a35aa599a0d23b984eebe';

test('all installer links and visible integrity details match the verified v48 asset', async () => {
  const [html, readme] = await Promise.all([
    readFile(new URL('index.html', root), 'utf8'),
    readFile(new URL('README.md', root), 'utf8'),
  ]);
  const links = [...html.matchAll(/href="([^"]+\.apk(?:\?[^"]*)?)"/g)].map((match) => match[1]);

  assert.equal(links.length, 2, 'both installer buttons must remain present');
  assert.deepEqual(links, [apkUrl, apkUrl]);
  assert.ok(html.includes(sha256), 'the page must display the complete verified SHA-256');
  assert.ok(html.includes('11,647,279'), 'the page must retain the exact byte count');
  assert.ok(html.includes('11.1 MB'), 'the visible file size must match the rounded byte count');
  assert.ok(readme.includes('11,647,279'), 'handoff notes must retain the exact byte count');
  assert.ok(readme.includes(sha256), 'handoff notes must retain the complete verified SHA-256');
});
