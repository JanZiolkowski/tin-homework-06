    //We should have set of methods CRUD
const db = require('./database');

const getAllLorems = (callback) => {
        db.all('SELECT * FROM lorem',[], callback);
    }

    module.exports = { getAllLorems };