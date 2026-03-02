import type Database from 'better-sqlite3'

const SCHEMA = `
CREATE TABLE IF NOT EXISTS projects (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  description TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS initiatives (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id      TEXT NOT NULL REFERENCES projects(id),
  title           TEXT NOT NULL,
  description     TEXT,
  phase           TEXT NOT NULL DEFAULT 'semilla'
                    CHECK (phase IN ('semilla','brote','crecimiento','compost')),
  trap            TEXT CHECK (trap IN (NULL, 'rigidez', 'escasez')),
  phase_entered_at TEXT NOT NULL DEFAULT (datetime('now')),
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS tasks (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  initiative_id   INTEGER NOT NULL REFERENCES initiatives(id),
  title           TEXT NOT NULL,
  description     TEXT,
  state           TEXT NOT NULL DEFAULT 'menu'
                    CHECK (state IN ('menu','por_hacer','recurrente','bloqueado','haciendo','hecho','archivo')),
  sub_state       TEXT CHECK (sub_state IN (NULL, 'bloqueado', 'esperando')),
  blocked_reason  TEXT,
  person_ref      TEXT,
  source          TEXT DEFAULT 'manual',
  source_ref      TEXT,
  priority        INTEGER DEFAULT 0,
  due_date        TEXT,
  started_at      TEXT,
  completed_at    TEXT,
  archived_at     TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS activity_log (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('task','initiative','project')),
  entity_id   INTEGER NOT NULL,
  action      TEXT NOT NULL,
  old_value   TEXT,
  new_value   TEXT,
  note        TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_tasks_state ON tasks(state);
CREATE INDEX IF NOT EXISTS idx_tasks_initiative ON tasks(initiative_id);
CREATE INDEX IF NOT EXISTS idx_tasks_haciendo ON tasks(state) WHERE state = 'haciendo';
CREATE INDEX IF NOT EXISTS idx_initiatives_project ON initiatives(project_id);
CREATE INDEX IF NOT EXISTS idx_initiatives_phase ON initiatives(phase);
CREATE INDEX IF NOT EXISTS idx_initiatives_trap ON initiatives(trap) WHERE trap IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_activity_entity ON activity_log(entity_type, entity_id);
`

const SEED_PROJECTS = [
  { id: 'ai-change-lab', name: 'AI.Change.LAB', description: 'AI adoption for Buenos Aires city government (GCBA)' },
  { id: 'circulos-impacto', name: 'Círculos Impacto+', description: 'Peer learning for LATAM science-tech founders' },
  { id: 'argenwagyu', name: 'Argenwagyu', description: 'Agricultural commercial strategy' },
  { id: 'brasil-regenera', name: 'Brasil Regenera', description: 'Agricultural immersion program' },
]

const MIGRATIONS = [
  // v1: Add rich fields to initiatives
  `ALTER TABLE initiatives ADD COLUMN objectives TEXT`,
  `ALTER TABLE initiatives ADD COLUMN achievements TEXT`,
  `ALTER TABLE initiatives ADD COLUMN obstacles TEXT`,
  `ALTER TABLE initiatives ADD COLUMN learnings TEXT`,
  `ALTER TABLE initiatives ADD COLUMN next_steps TEXT`,
]

// v2: Expand task states (menu, por_hacer, recurrente, bloqueado, haciendo, hecho, archivo)
// Migrates sub_state bloqueado/esperando → state bloqueado
const TASK_TABLE_MIGRATION = `
CREATE TABLE IF NOT EXISTS tasks_v2 (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  initiative_id   INTEGER NOT NULL REFERENCES initiatives(id),
  title           TEXT NOT NULL,
  description     TEXT,
  state           TEXT NOT NULL DEFAULT 'menu'
                    CHECK (state IN ('menu','por_hacer','recurrente','bloqueado','haciendo','hecho','archivo')),
  sub_state       TEXT CHECK (sub_state IN (NULL, 'bloqueado', 'esperando')),
  blocked_reason  TEXT,
  person_ref      TEXT,
  source          TEXT DEFAULT 'manual',
  source_ref      TEXT,
  priority        INTEGER DEFAULT 0,
  due_date        TEXT,
  started_at      TEXT,
  completed_at    TEXT,
  archived_at     TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);
`

export function runMigrations(db: Database.Database): void {
  db.exec(SCHEMA)

  // Run incremental migrations (safe to re-run)
  for (const sql of MIGRATIONS) {
    try {
      db.exec(sql)
    } catch {
      // Column already exists — skip
    }
  }

  // v2: Migrate task states if old CHECK constraint exists
  migrateTaskStates(db)
}

function migrateTaskStates(db: Database.Database): void {
  // Check if migration is needed by trying to insert a test value
  try {
    db.exec("INSERT INTO tasks (initiative_id, title, state) VALUES (1, '__test__', 'recurrente')")
    db.exec("DELETE FROM tasks WHERE title = '__test__'")
    // New states already supported, no migration needed
    return
  } catch {
    // Old constraint — need to migrate
  }

  // Migrate: create new table, copy data (promoting sub_states), swap
  db.pragma('foreign_keys = OFF')
  db.exec(TASK_TABLE_MIGRATION)
  db.exec(`
    INSERT INTO tasks_v2 (id, initiative_id, title, description, state, sub_state,
      blocked_reason, person_ref, source, source_ref, priority, due_date,
      started_at, completed_at, archived_at, created_at, updated_at)
    SELECT id, initiative_id, title, description,
      CASE WHEN sub_state IN ('bloqueado', 'esperando') THEN 'bloqueado' ELSE state END,
      sub_state, blocked_reason, person_ref, source, source_ref, priority, due_date,
      started_at, completed_at, archived_at, created_at, updated_at
    FROM tasks
  `)
  db.exec('DROP TABLE tasks')
  db.exec('ALTER TABLE tasks_v2 RENAME TO tasks')
  db.exec('CREATE INDEX IF NOT EXISTS idx_tasks_state ON tasks(state)')
  db.exec('CREATE INDEX IF NOT EXISTS idx_tasks_initiative ON tasks(initiative_id)')
  db.exec("CREATE INDEX IF NOT EXISTS idx_tasks_haciendo ON tasks(state) WHERE state = 'haciendo'")
  db.pragma('foreign_keys = ON')
}

export function seedProjects(db: Database.Database): void {
  const insert = db.prepare(
    'INSERT OR IGNORE INTO projects (id, name, description) VALUES (?, ?, ?)'
  )

  const tx = db.transaction(() => {
    for (const p of SEED_PROJECTS) {
      insert.run(p.id, p.name, p.description)
    }
  })

  tx()
}
