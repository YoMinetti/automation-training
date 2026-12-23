const { createServer } = require('node:http');
const { DatabaseSync } = require('node:sqlite');
const { once } = require('node:events');

async function startAgenda(port = 0) {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    CREATE TABLE slots (id TEXT PRIMARY KEY, starts_at TEXT NOT NULL UNIQUE);
    INSERT INTO slots VALUES ('A', '2030-05-06T09:00:00Z'), ('B', '2030-05-06T09:30:00Z');
    CREATE TABLE bookings (
      id INTEGER PRIMARY KEY, slot TEXT NOT NULL REFERENCES slots(id),
      patient TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'active'
        CHECK(status IN ('active','cancelled'))
    );
    CREATE UNIQUE INDEX one_active ON bookings(slot) WHERE status='active';
  `);
  const book = db.prepare(`INSERT INTO bookings(slot, patient) VALUES (?, ?)
    ON CONFLICT(slot) WHERE status='active' DO NOTHING RETURNING *`);
  const server = createServer(async (req, res) => {
    const send = (code, data) => {
      res.writeHead(code, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    };
    const route = req.url;
    if (req.method === 'GET' && route === '/bookings')
      return send(200, db.prepare('SELECT * FROM bookings ORDER BY id').all());

    if (req.method === 'POST' && route === '/bookings') {
      let body;
      try {
        let raw = '';
        req.setEncoding('utf8');
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 2048) return send(413, { error: 'too_large' });
        }
        body = JSON.parse(raw);
      } catch {
        return send(400, { error: 'invalid_json' });
      }
      const { patient, slot } = body ?? {};
      if (typeof patient !== 'string' || !/^DEMO-[0-9]{3}$/.test(patient))
        return send(422, { error: 'invalid_patient' });
      if (typeof slot !== 'string' || !db.prepare('SELECT id FROM slots WHERE id=?').get(slot))
        return send(422, { error: 'invalid_slot' });
      const row = book.get(slot, patient);
      return row ? send(201, row) : send(409, { error: 'slot_taken' });
    }

    const match = /^\/bookings\/(\d+)$/.exec(route);
    if (req.method === 'DELETE' && match) {
      const row = db.prepare("UPDATE bookings SET status='cancelled' WHERE id=? RETURNING *").get(match[1]);
      if (row) return send(200, row);
    }
    send(404, { error: 'not_found' });
  });
  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  return {
    db, url: 'http://127.0.0.1:' + server.address().port,
    async close() {
      server.close();
      await once(server, 'close');
      db.close();
    },
  };
}

module.exports = { startAgenda };
if (require.main === module)
  startAgenda(3178).then(({ url }) => console.log('Agenda demo en', url + '/bookings'));
