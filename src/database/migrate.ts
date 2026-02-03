import fs from 'fs';
import path from 'path';
import { sqlDatabase as db } from '../database/db.js';

const migrationsPath = path.join(__dirname, 'migrations');

export const runMigrations = () => {

    db.exec(`
        CREATE TABLE IF NOT EXISTS migrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
  `);

    const files = fs.readdirSync(migrationsPath).sort();

    for (const file of files) {

        const applied = db
            .prepare(`SELECT 1 FROM migrations WHERE name = ?`)
            .get(file);

        if (applied) {
            continue;
        }

        const sql = fs.readFileSync(
            path.join(migrationsPath, file),
            'utf8'
        );

        db.exec(sql);

        db.prepare(
            `INSERT INTO migrations (name) VALUES (?)`
        ).run(file);

        console.log(`Migration applied: ${file}`);
    }

};
