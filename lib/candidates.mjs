import { createHash } from "node:crypto";
import { closeSync, mkdirSync, openSync } from "node:fs";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

export function openCandidateDatabase({ readOnly = false } = {}) {
  // The database belongs to the running server and is never bundled with the app.
  const directory = resolve(/* turbopackIgnore: true */ process.env.TALENTBRIDGE_DATA_DIR || ".data");
  const filename = join(directory, "candidates.sqlite");
  if (!readOnly) {
    mkdirSync(directory, { recursive: true, mode: 0o700 });
    closeSync(openSync(filename, "a", 0o600));
  }

  const database = new DatabaseSync(filename, { readOnly });
  try {
    database.exec("PRAGMA busy_timeout = 5000");
    if (!readOnly) {
      database.exec(`
        CREATE TABLE IF NOT EXISTS candidates (
          reference TEXT PRIMARY KEY,
          received_at TEXT NOT NULL,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT NOT NULL,
          role TEXT NOT NULL,
          sector TEXT,
          location TEXT,
          nationality TEXT,
          qualifications TEXT,
          experience INTEGER,
          salary TEXT,
          cv_filename TEXT NOT NULL,
          cv BLOB NOT NULL,
          submission_hash TEXT NOT NULL
        ) STRICT
      `);
    }
    return database;
  } catch (error) {
    database.close();
    throw error;
  }
}

export function saveCandidate(reference, candidate, filename, cv) {
  const hash = createHash("sha256")
    .update(JSON.stringify([candidate, filename]))
    .update(cv)
    .digest("hex");
  const database = openCandidateDatabase();

  try {
    const insert = database.prepare(`
      INSERT INTO candidates (
        reference, received_at, name, email, phone, role, sector, location,
        nationality, qualifications, experience, salary, cv_filename, cv, submission_hash
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(reference) DO NOTHING
    `).run(
      reference, new Date().toISOString(), candidate.name, candidate.email, candidate.phone,
      candidate.role, candidate.sector, candidate.location, candidate.nationality,
      candidate.qualifications, candidate.experience, candidate.salary, filename, cv, hash,
    );

    if (insert.changes === 1) return true;

    const previous = database.prepare("SELECT submission_hash FROM candidates WHERE reference = ?").get(reference);
    return previous?.submission_hash === hash;
  } finally {
    database.close();
  }
}
