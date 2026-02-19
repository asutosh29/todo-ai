const Database = require('better-sqlite3');
const db = new Database('checkpointer.db');

const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
console.log('Tables:', tables);

for (const table of tables) {
    const rows = db.prepare(`SELECT * FROM ${table.name} LIMIT 1`).all();
    console.log(`--- ${table.name} ---`);
    console.log(rows);
}
