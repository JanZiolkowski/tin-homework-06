const db = require('../database/database')

const getAllPatients = (callback) => {
    const sqlString = `SELECT patient.idPatient AS 'id',blood_type.bloodType AS 'Blood Type',patient.name,patient.surname,patient.birthDate AS 'Birth Date',patient.PESEL 
    FROM patient,blood_type WHERE patient.idBloodType=blood_type.idBloodType`;
    db.all(sqlString,[],callback);

}

const getPatientById = (callback,idPatient) => {
    const sqlString = `SELECT  idPatient AS 'id', blood_type.bloodType AS 'Blood Type', name, surname, birthDate AS 'Birth Date', PESEL 
    FROM patient INNER JOIN blood_type ON patient.idBloodType=blood_type.idBloodType WHERE patient.idPatient = (?);`
    db.get(sqlString,[idPatient],callback);
}

const insertNewPatient = (callback,params)=>{
    const insertPatientString = `INSERT INTO patient (idBloodType,name,surname,birthDate,PESEL) VALUES (?,?,?,?,?)`;
    const stmt = db.prepare(insertPatientString)
    stmt.run(params,callback);
}

const removePatient = (callback,idPatient) => {
    const sqlString = `DELETE FROM patient WHERE idPatient = (?);`
    const stmt = db.prepare(sqlString);
    stmt.run([idPatient],callback);
}

const updatePatient = (callback,params) => {
    const sqlString = `UPDATE patient SET idBloodType= ? , name = ?, surname = ?, birthDate = ?, PESEL = ? WHERE idPatient = ?;`
    const stmt = db.prepare(sqlString);
    stmt.run(params,callback);
}
module.exports = {getAllPatients,insertNewPatient,getPatientById,removePatient:removePatient,updatePatient:updatePatient};