import { test as base, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { startAgenda } from './agenda.cjs';

const sql = (file: string) => readFileSync(join(__dirname, file + '.sql'), 'utf8');
type Agenda = { url: string; db: DatabaseSync };
const test = base.extend<{ agenda: Agenda }>({
  agenda: async ({}, use) => {
    const server = await startAgenda();
    try {
      await use(server);
      expect(server.db.prepare(sql('control')).all()).toEqual([]);
    } finally {
      await server.close();
    }
  },
});
const first = { slot: 'A', patient: 'DEMO-001' };
const second = { slot: 'A', patient: 'DEMO-002' };
const available = (db: DatabaseSync) => db.prepare(sql('disponibilidad')).all().map(r => r.id);

test('SAL-01 | Un conflicto conserva la reserva original', async ({ agenda, request }) => {
  const url = agenda.url + '/bookings';
  const created = await request.post(url, { data: first });
  expect(created.status()).toBe(201);
  const row = await created.json();
  expect(row).toMatchObject({ ...first, status: 'active' });
  const conflict = await request.post(url, { data: second });
  expect(conflict.status()).toBe(409);
  expect(await conflict.json()).toEqual({ error: 'slot_taken' });
  const list = await request.get(url);
  expect(list.status()).toBe(200);
  expect(await list.json()).toEqual([row]);
  expect(available(agenda.db)).toEqual(['B']);
});

test('SAL-02 | Dos solicitudes en paralelo dejan una sola reserva activa', async ({ agenda, request }) => {
  const url = agenda.url + '/bookings';
  const responses = await Promise.all([first, second].map(data => request.post(url, { data })));
  const codes = responses.map(r => r.status());
  expect([...codes].sort()).toEqual([201, 409]);
  const winner = codes.indexOf(201);
  const row = await responses[winner].json();
  expect(row).toMatchObject({ ...[first, second][winner], status: 'active' });
  expect(await (await request.get(url)).json()).toEqual([row]);
});

test('SAL-03 | Cancelar libera el turno y conserva el historial', async ({ agenda, request }) => {
  const url = agenda.url + '/bookings';
  const created = await request.post(url, { data: first });
  expect(created.status()).toBe(201);
  const original = await created.json();
  for (let i = 0; i < 2; i++) {
    const cancel = await request.delete(url + '/' + original.id);
    expect(cancel.status()).toBe(200);
    expect(await cancel.json()).toEqual({ ...original, status: 'cancelled' });
  }
  expect(available(agenda.db)).toEqual(['A', 'B']);
  const replacement = await request.post(url, { data: second });
  expect(replacement.status()).toBe(201);
  expect(agenda.db.prepare('SELECT * FROM bookings ORDER BY id').all()).toEqual([
    { ...original, status: 'cancelled' },
    { ...second, id: expect.any(Number), status: 'active' },
  ]);
  expect(available(agenda.db)).toEqual(['B']);
});

for (const [id, data, error] of [
  ['SAL-04', { ...first, slot: 'Z' }, 'invalid_slot'],
  ['SAL-05', { ...first, patient: ' ' }, 'invalid_patient'],
] as const) {
  test(id + ' | ' + error + ' sin escrituras', async ({ agenda, request }) => {
    const res = await request.post(agenda.url + '/bookings', { data });
    expect(res.status()).toBe(422);
    expect(await res.json()).toEqual({ error });
    expect(agenda.db.prepare('SELECT COUNT(*) AS n FROM bookings').get()?.n).toBe(0);
  });
}

test('SAL-06 | Cancelar un ID inexistente no altera otros turnos', async ({ agenda, request }) => {
  const url = agenda.url + '/bookings';
  const created = await request.post(url, { data: first });
  expect(created.status()).toBe(201);
  const res = await request.delete(url + '/999');
  expect(res.status()).toBe(404);
  expect(await (await request.get(url)).json()).toEqual([await created.json()]);
});
