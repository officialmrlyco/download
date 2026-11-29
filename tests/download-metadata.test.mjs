// Keep installer links, the visible integrity label, and release notes tied to the verified v45 artifact.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const apkUrl = 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v45/BingwaFlash_v1.4.5.apk?build=a39cbd904e925550';
const sha256 = 'a39cbd904e9255508437a38d8b232ea381863a56be87711005df1790f2e2609f';

test('all installer links and visible integrity details match the verified v45 asset', async () => {
  const [html, readme] = await Promise.all([
    readFile(new URL('index.html', root), 'utf8'),
    readFile(new URL('README.md', root), 'utf8'),
  ]);
  const links = [...html.matchAll(/href="([^"]+\.apk(?:\?[^"]*)?)"/g)].map((match) => match[1]);

  assert.equal(links.length, 2, 'both installer buttons must remain present');
  assert.deepEqual(links, [apkUrl, apkUrl]);
  assert.ok(html.includes(sha256), 'the page must display the complete verified SHA-256');
  assert.ok(html.includes('18,381,878'), 'the page must retain the exact byte count');
  assert.ok(html.includes('17.5 MB'), 'the visible file size must match the rounded byte count');
  assert.ok(readme.includes('18,381,878'), 'handoff notes must retain the exact byte count');
  assert.ok(readme.includes(sha256), 'handoff notes must retain the complete verified SHA-256');
});
