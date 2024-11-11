const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('tin6.db');



module.exports = db;