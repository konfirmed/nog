import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
test('static social card is a 1200x630 PNG', () => {
  const png = readFileSync('public/social-card.png');
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  for (const path of ['app/opengraph-image.tsx','app/twitter-image.tsx','app/names/[id]/opengraph-image.tsx','app/names/[id]/twitter-image.tsx']) assert.equal(existsSync(path), false, path);
  const routes = JSON.parse(readFileSync('public/_routes.json','utf8'));
  assert.ok(routes.exclude.includes('/social-card.png'));
  assert.ok(routes.exclude.includes('/names-of-god/social-card.png'));
});
