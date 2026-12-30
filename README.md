# Tourist Safety · portfolio simulator

Use Node 24, run `npm ci`, then `npm run dev`. Open the offline queue, simulate an offline event, restore connectivity and sync. The dev and preview servers include a SQLite receipt endpoint. Only the event ID, event type and time are sent. Names, messages and coordinates stay local. A static deployment without the endpoint leaves events retryable. The sample people, authority data and travel scenarios are simulated. No messages reach emergency services.

Run `node --test tests/receipts.test.mjs` and `npm run build`. Use a local device with sample information only. The application is not an emergency channel.
