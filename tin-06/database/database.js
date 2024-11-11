const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('tin6.db');

    db.serialize(()=>
    {
        const createBloodTypeSql = `CREATE TABLE IF NOT EXISTS blood_type (
    idBloodType integer NOT NULL CONSTRAINT blood_type_pk PRIMARY KEY,
    bloodType varchar(255) NOT NULL
    )`;

        db.run(createBloodTypeSql);

        const insertBloodTypeSql = `
        INSERT OR IGNORE INTO blood_type (idBloodType,bloodType) VALUES (?,?)
               `;

        const stmt = db.prepare(insertBloodTypeSql);

        const bloodTypes = ["O-","O+","A-","A+","B-","B+","AB-","AB+"];

        for (let i in bloodTypes){
            stmt.run([i,bloodTypes[i]]);
        }

        stmt.finalize();

        const createPatientSql = `CREATE TABLE IF NOT EXISTS patient (
    idPateint integer NOT NULL CONSTRAINT patient_pk PRIMARY KEY,
    idBloodType integer NOT NULL,
    name varchar(255) NOT NULL,
    surname varchar(255) NOT NULL,
    birthDate date NOT NULL,
    PESEL varchar(255) NOT NULL,
    CONSTRAINT patient_blood_type FOREIGN KEY (idBloodType)
    REFERENCES blood_type (idBloodType)
)`
        db.run(createPatientSql);
        console.log("initialization_complete")
    })

module.exports = db;