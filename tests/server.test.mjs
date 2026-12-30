import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../server.mjs';

async function withServer(fn) {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  try { await fn(base); } finally { await new Promise((resolve) => server.close(resolve)); }
}

test('health endpoint reports 9 verified claims and the index date', async () => {
  await withServer(async (base) => {
    const r = await fetch(base + '/api/health'); const j = await r.json();
    assert.equal(r.status, 200); assert.equal(j.ok, true); assert.equal(j.claims, 9); assert.equal(j.indexDate, '2026-12-27');
  });
});

test('the Spanish-first app shell is served with a strict CSP', async () => {
  await withServer(async (base) => {
    const r = await fetch(base + '/');
    assert.equal(r.status, 200);
    assert.match(r.headers.get('content-security-policy'), /default-src 'self'/);
    assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
    const html = await r.text();
    assert.match(html, /lang="es"/);
    assert.match(html, /Reply Ready/);
    assert.match(html, /No reenvíes el bulo/);
  });
});

test('the app modules and claims data are served to the browser', async () => {
  await withServer(async (base) => {
    for (const p of ['/styles.css', '/src/app.js', '/src/matcher.js', '/src/replies.js', '/data/claims.js']) {
      const r = await fetch(base + p); assert.equal(r.status, 200, p);
    }
    assert.equal((await fetch(base + '/tests/app.test.mjs')).status, 404);
    assert.equal((await fetch(base + '/package.json')).status, 200);
  });
});

test('unknown routes return 404 and unsupported methods 405', async () => {
  await withServer(async (base) => {
    assert.equal((await fetch(base + '/does-not-exist')).status, 404);
    assert.equal((await fetch(base + '/', { method: 'POST' })).status, 405);
  });
});

test('method and kit pages are served', async () => {
  await withServer(async (base) => {
    for (const p of ['/metodo.html', '/kit.html', '/evidencia.html']) {
      const r = await fetch(base + p); assert.equal(r.status, 200, p);
    }
  });
});
