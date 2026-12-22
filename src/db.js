import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';

const dataDir = fileURLToPath(new URL('../data/pgdata', import.meta.url));
mkdirSync(dataDir, { recursive: true });

export const db = new PGlite(dataDir);

export async function initDb() {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS post (
      id          SERIAL PRIMARY KEY,
      name        TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);
}
