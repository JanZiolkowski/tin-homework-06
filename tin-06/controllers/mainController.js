const patientsRepo = require('../repositories/patientRepository');
const bloodTypeRepo = require('../repositories/bloodTypeRepository');
const showMainPage = (req, res) => {

    let records = [];
    let headers = [];
    patientsRepo.getAllPatients((err, data) => {
        if (err) {
            console.log("OH NO ERROR:" + err);
        } else {
            console.log(data);
            console.log(data.length)
            if (data.length !== 0) {
                records = data;
                for (let header in records[0]) {
                    headers.push(header.slice(0,1).toUpperCase()+header.slice(1));
                }
            }
        }
        res.render('main', {title: "Main Page", table: "Patients", headers: headers, patients: records});
    });

}

module.exports = { showMainPage : showMainPage }