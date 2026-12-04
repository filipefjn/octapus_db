import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const appDirectory = process.argv[2];
assert.ok(
  appDirectory,
  'Usage: node scripts/check-appimage-icon.mjs <extracted-appdir>',
);

const expectedIcon = readFileSync(
  resolve(
    appDirectory,
    'usr/share/icons/hicolor/1024x1024/apps/octapus_db.png',
  ),
);
assert.equal(expectedIcon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
assert.equal(
  expectedIcon.readUInt32BE(16),
  1024,
  'Expected a 1024 px wide icon',
);
assert.equal(
  expectedIcon.readUInt32BE(20),
  1024,
  'Expected a 1024 px tall icon',
);

for (const iconName of ['.DirIcon', 'octapus_db.png']) {
  assert.ok(
    readFileSync(resolve(appDirectory, iconName)).equals(expectedIcon),
    `${iconName} must resolve to the 1024 px icon`,
  );
}
console.log('AppImage integration icons verified: 1024x1024');
