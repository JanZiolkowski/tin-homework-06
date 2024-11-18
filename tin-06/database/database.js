const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('tin6.db');

const insertOnePatient = function (db){
    const insertPatientSql = `
        INSERT OR IGNORE INTO patient (idPatient,idBloodType,name,surname,birthDate,PESEL) VALUES (1, 1, 'John', 'Doe', '1980-05-15', '12345678901')
               `;

    const stmt_patients = db.prepare(insertPatientSql);

    stmt_patients.run();
    stmt_patients.finalize();
}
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
    idPatient integer NOT NULL CONSTRAINT patient_pk PRIMARY KEY,
    idBloodType integer NOT NULL,
    name varchar(255) NOT NULL,
    surname varchar(255) NOT NULL,
    birthDate date NOT NULL,
    PESEL varchar(255) NOT NULL,
    CONSTRAINT patient_blood_type FOREIGN KEY (idBloodType)
    REFERENCES blood_type (idBloodType)
)`
        db.run(createPatientSql);
        //Here I check if there are record in the database, in order to insert only where there is no exemplary patients in database!
        const checkIfThereAreRecordsInPatientsTable = `SELECT COUNT(*) AS "count" FROM patient;`

        db.get(checkIfThereAreRecordsInPatientsTable,[], (err,result)=>{
            if(err){
                console.log("Something went wrong with counting rows!")
            }else{
                if(result["count"]===0){
                    insertOnePatient(db);
                }
            }
        });

    })

module.exports = db;