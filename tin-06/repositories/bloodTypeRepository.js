const db = require('../database/database')

const getAllBloodTypes = (callback) => {
    const sqlString = `SELECT idBloodType, bloodTYpe FROM blood_type`
    db.all(sqlString,[],callback)
}

module.exports = {getAllBloodTypes};