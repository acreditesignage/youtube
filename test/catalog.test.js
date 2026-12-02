'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = filename => fs.readFileSync(path.join(root, filename), 'utf8');
const index = read('index.html');
const { AM_VOCAL } = vm.runInNewContext(read('catalog-v11.js') + ';({AM_VOCAL})');
const previous = name => JSON.parse(index.match(new RegExp('const '+name+'=(\\[.*\\]);'))[1]);

test('o catálogo tem pelo menos 200 louvores cantados com origem e licença documentadas', () => {
  const vocal = AM_VOCAL;
  assert.ok(vocal.length >= 200, vocal.length + ' faixas cantadas');
  for (const track of vocal) {
    assert.equal(track.language, 'pt');
    assert.equal(track.vocal, true);
    assert.ok(track.title && track.artist && track.credit);
    assert.ok(track.license && track.category);
  }
  assert.ok(vocal.some(track => track.harpa), 'categoria Harpa Cristã');
});

test('cada gravação tem identificador e URL únicos', () => {
  const tracks = [...AM_VOCAL, ...previous('HYMNS')];
  const ids = new Set();
  const sources = new Set();
  for (const { id, url } of tracks) {
    assert.ok(id && !ids.has(id), id);
    assert.ok(url && !sources.has(url), url);
    ids.add(id);
    sources.add(url);
    if (url.startsWith('./')) {
      const bytes = fs.readFileSync(path.join(root, url));
      assert.ok(bytes.length > 1024);
      assert.ok(bytes.subarray(0, 3).toString() === 'ID3' || (bytes[0] === 255 && (bytes[1] & 224) === 224));
    } else {
      assert.equal(new URL(url).protocol, 'https:');
    }
  }
});

test('a versão e os arquivos da PWA estão sincronizados', () => {
  const { version } = JSON.parse(read('package.json'));
  const manifest = JSON.parse(read('manifest.webmanifest'));
  const worker = read('sw.js');
  assert.ok(index.includes("const VERSION='"+version+"'"));
  assert.ok(worker.includes("'acredite-music-v"+version+"'"));
  assert.ok(manifest.icons.some(icon => icon.sizes === '192x192'));
  assert.ok(manifest.icons.some(icon => icon.sizes === '512x512'));
  for (const icon of manifest.icons) {
    assert.ok(worker.includes("'"+icon.src+"'"));
    assert.ok(fs.existsSync(path.join(root, icon.src)));
  }
  assert.ok(worker.includes("'./vendor/fflate-0.8.2.js'"));
  assert.ok(fs.existsSync(path.join(root, 'vendor/fflate-0.8.2.js')));
  assert.ok(!worker.includes('/media/salmos/'));
});
