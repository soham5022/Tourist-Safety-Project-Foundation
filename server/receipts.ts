import { DatabaseSync } from 'node:sqlite'
import type { IncomingMessage, ServerResponse } from 'node:http'

const types = new Set(['LOCATION_UPDATE','STATUS_UPDATE','GEOFENCE_ALERT','GROUP_SEPARATION','PANIC_ALERT','SAFETY_SCORE_CHANGE','GROUP_EMERGENCY','GROUP_CONNECTIVITY_LOSS','GROUP_CONNECTIVITY_SOS'])

// Portfolio receiver. Only a receipt is retained. Personal details stay in the browser.
export function receiptStore(path: string) {
  const db = new DatabaseSync(path)
  db.exec('CREATE TABLE IF NOT EXISTS receipts(id TEXT PRIMARY KEY, kind TEXT, happened TEXT)')
  const insert = db.prepare('INSERT OR IGNORE INTO receipts VALUES (?, ?, ?)')
  const find = db.prepare('SELECT * FROM receipts WHERE id=?')
  return {
    accept(value: unknown) {
      if (!value || typeof value !== 'object') throw Error('Bad receipt')
      const {id, type, timestamp} = value as Record<string,unknown>
      if (typeof id !== 'string' || !/^EVT-[A-Za-z0-9-]{3,70}$/.test(id) ||
          typeof type !== 'string' || !types.has(type) ||
          typeof timestamp !== 'string' || timestamp.length > 40 || !Number.isFinite(Date.parse(timestamp))) throw Error('Invalid event')
      const inserted = insert.run(id,type,timestamp)
      const row = find.get(id)
      if (row?.kind !== type || row.happened !== timestamp) throw Error('Event conflict')
      return { id, accepted: true, repeated: !inserted.changes }
    },
    close: () => db.close()
  }
}

export function receiver() {
  const store = receiptStore(process.env.RECEIPTS_DB || '.local-receipts.sqlite')
  return async (req: IncomingMessage, res: ServerResponse) => {
    res.setHeader('Content-Type','application/json')
    res.setHeader('Cache-Control','no-store')
    try {
      if (req.method !== 'POST' || req.headers['content-type'] !== 'application/json' ||
          (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host)) throw Error('Invalid request')
      let body = ''
      for await (const chunk of req) {
        body += chunk
        if (body.length > 2048) throw Error('Too large')
      }
      res.end(JSON.stringify(store.accept(JSON.parse(body))))
    } catch {
      res.statusCode = 400
      res.end(JSON.stringify({accepted:false}))
    }
  }
}
