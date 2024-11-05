const sqlite3 = require('sqlite3').verbose()
const db = new sqlite3.Database('tin6.db');

    db.serialize(() => {
        const createLoremSql = `
        CREATE TABLE IF NOT EXISTS lorem 
        (id INTEGER PRIMARY KEY AUTOINCREMENT,
         info TEXT)
         `;

        db.run(createLoremSql);

        const insertSql = `
        INSERT OR IGNORE INTO lorem (id,info) VALUES (?,?)
        `;

        const stmt = db.prepare(insertSql);


        for (let i = 0; i<10; i++){
            stmt.run([i,"Ipsum "+i]);
        }

        stmt.finalize();

    })

module.exports = db;