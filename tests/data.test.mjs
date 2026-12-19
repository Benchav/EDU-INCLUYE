import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const url = (name) => new URL(`../src/data/${name}`, import.meta.url);
const loadJson = async (name) => JSON.parse(await readFile(url(name), 'utf8'));

const categories = await loadJson('categories.json');
const contents = await loadJson('contents.json');
const videos = await loadJson('videos.json');
const practica = await loadJson('practica.json');

const YT_RE = /^[\w-]{11}$/;

test('hay 8 categorías con id único, video válido y orden', async () => {
  assert.equal(categories.length, 8);
  const ids = new Set(categories.map((c) => c.id));
  assert.equal(ids.size, 8);
  for (const c of categories) {
    assert.match(c.videoId, YT_RE, `videoId de ${c.id}`);
    if (c.shortVideoId) assert.match(c.shortVideoId, YT_RE, `shortVideoId de ${c.id}`);
    assert.ok(c.name && c.description && c.accent && c.icon);
  }
});

test('65 contenidos con categoría existente y sin ids repetidos', () => {
  assert.equal(contents.length, 65);
  const catIds = new Set(categories.map((c) => c.id));
  const ids = new Set();
  for (const item of contents) {
    assert.ok(catIds.has(item.categoryId), `categoría de ${item.id}`);
    assert.ok(!ids.has(item.id), `id repetido ${item.id}`);
    ids.add(item.id);
    assert.ok(item.name && item.description);
    assert.ok(item.description.length > 20, `descripción corta en ${item.id}`);
  }
  for (const c of categories) {
    const n = contents.filter((item) => item.categoryId === c.id).length;
    assert.ok(n > 0, `la categoría ${c.id} tiene contenidos`);
  }
});

test('los videos de YouTube son únicos, válidos y tienen metadatos', () => {
  assert.ok(videos.length >= 18);
  const seen = new Set();
  for (const v of videos) {
    assert.match(v.youtubeId, YT_RE, `youtubeId de ${v.id}`);
    assert.ok(!seen.has(v.youtubeId), `video repetido ${v.youtubeId}`);
    seen.add(v.youtubeId);
    assert.ok(v.title && v.channel && v.description);
    assert.ok(['lsn', 'cultura', 'docencia', 'historias'].includes(v.topic));
  }
  assert.ok(videos.some((v) => v.featured));
  assert.ok(videos.some((v) => v.topic === 'docencia'));
  assert.ok(videos.some((v) => v.topic === 'cultura'));
});

test('las preguntas de práctica apuntan a señas reales y tienen ilustración local', () => {
  assert.ok(practica.length >= 16);
  for (const q of practica) {
    const content = contents.find(
      (c) => c.categoryId === q.categoryId && c.name.toLowerCase() === q.answer.toLowerCase(),
    );
    assert.ok(content, `respuesta "${q.answer}" existe en ${q.categoryId}`);
    assert.ok(q.prompt.length > 15);
    assert.match(q.image, /^\/senas\/[a-z-]+\.webp$/, `imagen de ${q.answer}`);
    assert.ok(
      existsSync(new URL(`../public${q.image}`, import.meta.url)),
      `archivo inexistente ${q.image}`,
    );
    assert.match(q.source, /Diccionario .* p\. \d+/, `fuente de ${q.answer}`);
  }
});
