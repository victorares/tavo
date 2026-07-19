import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('tavo.db');

export function initDB() {
  db.execSync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS contacts (
      id          TEXT PRIMARY KEY,
      name        TEXT NOT NULL,
      subtitle    TEXT,
      emoji       TEXT,
      color       TEXT,
      bg          TEXT,
      type        TEXT CHECK(type IN ('person','place')),
      categories  TEXT,   -- JSON array
      shortcuts   TEXT,   -- JSON object
      suggestions TEXT,   -- JSON array
      lat         REAL,
      lng         REAL,
      radius_m    INTEGER,
      sort_order  INTEGER DEFAULT 0,
      created_at  TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS conversations (
      id           TEXT PRIMARY KEY,
      contact_id   TEXT REFERENCES contacts(id),
      started_at   TEXT DEFAULT (datetime('now')),
      ended_at     TEXT,
      transcript   TEXT,   -- JSON array of {who, text, ts}
      duration_s   INTEGER
    );

    CREATE TABLE IF NOT EXISTS easter_egg_log (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      egg_id       TEXT,
      triggered_at TEXT DEFAULT (datetime('now'))
    );
  `);
}

export default db;
