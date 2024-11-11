const db = require('../database/database')

const getAllPatients = (callback) => {
    db.all('SELECT * FROM patient',[],callback);

}

module.exports = {getAllPatients};