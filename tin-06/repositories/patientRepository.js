const db = require('../database/database')

const getAllPatients = (callback) => {
    const sqlString = `SELECT patient.idPatient AS 'id',blood_type.bloodType AS 'Blood Type',patient.name,patient.surname,patient.birthDate AS 'Birth Date',patient.PESEL FROM patient,blood_type 
    WHERE patient.idBloodType=blood_type.idBloodType`;
    db.all(sqlString,[],callback);

}

module.exports = {getAllPatients};