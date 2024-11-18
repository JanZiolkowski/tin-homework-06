const patientsRepo = require('../repositories/patientRepository');
const bloodTypeRepo = require('../repositories/bloodTypeRepository');
//Proper validation lambda expressions
const validate_names = (name_variable) => {
    return name_variable.match(/^[A-Z][a-z]+$/);
}; //Lambda expression for matching the fist name and surnames
// this regex may be possible for polish /^[A-ZĄĆĘŁŃÓŚŻŹ][a-ząćęłńóśżź]+$/
const validate_birthDate = (birthDate)=>{
    return birthDate.match(/^\d\d\d\d-\d\d-\d\d$/);
};
const validate_pesel = (pesel) =>{
    return pesel.match(/^\d{11}$/);
};

const showMainPage = (req, res) => {

    let records = [];
    let headers = [];
    patientsRepo.getAllPatients((err, data) => {
        if (err) {
            console.log("OH NO ERROR:" + err);
        } else {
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
const showInitialAddForm = (req,res)=>{
    let blood_type_options={}
    bloodTypeRepo.getAllBloodTypes((err, data) => {
        if (err) {
            console.log("OH NO ERROR:" + err);
        } else {
            for(option in data){
                blood_type_options[option]=data[option]['bloodType'];
            }
        }

    res.render('formPatient',{title: "Add Patient Form", header: "Form - Create New Patient", errors: {}, credentials  : {},blood_type_options:blood_type_options});
    });
}
const showAddForm = (req, res) => {

    let formPass = true;
    let errors = {}
    let credentials = {}

    const {name,surname,birth_date,pesel,blood_type} = req.body;

    if(!validate_names(name)){
        errors['name']="Please provide first name starting with capital letter!";
        formPass=false;
    }else{
        credentials['Name']=name;
        errors['name']=null;
    }

    if(!validate_names(surname)){
        errors['surname']="Please provide surname starting with capital letter!";
        formPass=false;
    }else{
        credentials['Surname']=surname;
        errors['surname']=null;
    }

    if(!validate_birthDate(birth_date)){
        errors['birth_date']="Please provide valid date format!";
        formPass=false;
    }else{
        credentials['BirthDate']=birth_date;
        errors['birth_date']=null;
    }
    if(!validate_pesel(pesel)){
        errors['pesel']="Please provide pesel number containing 11 digits!";
        formPass=false;
    }else{
        credentials['Pesel']=pesel;
        errors['pesel']=null;
    }


    if(formPass){

        patientsRepo.insertNewPatient((err,feedback)=>{
            if (err) {
                console.log("OH NO INSERTION ERROR:" + err);
            } else {
                console.log(feedback);

        }},[blood_type,name,surname,birth_date,pesel]);
        res.redirect('/');
    }else{
        let blood_type_options={}
        bloodTypeRepo.getAllBloodTypes((err, data) => {
            if (err) {
                console.log("OH NO ERROR:" + err);
            } else {
                for(option in data){
                    blood_type_options[option]=data[option]['bloodType'];
                }
            }

            for (blood_opt in blood_type_options){
                if(blood_opt===blood_type){
                    credentials["BloodType"]=blood_opt;
                }
            }
        res.render('formPatient',{title: "Add Patient Form", header: "Form - Create New Patient", errors: errors, credentials  : credentials,blood_type_options:blood_type_options});
        });
    }

}

const showRemovePage = (req, res) => {
    let patientID= req.query['idPatient'];
    patientsRepo.getPatientById((err,patient)=>{
        if(err){
            console.log("OH NO ERROR WITH EXTRACTING PATIENT: "+ err)
        }else{
            if (patient) {
                res.render('removePatient',{title: "Patient Removal Page", header:"Remove confirmation:", patient:patient})
            } else {
                console.log("No patient found with the given ID.");


            }
        }
    },patientID);

}

const removePatient = (req,res) => {
    let patientID= req.body['idPatient'];
    patientsRepo.removePatient((err,removalId)=>{
        if(err){
            console.log("OH NO ERROR WITH REMOVING PATIENT: "+ err)
        }else{
            console.log("Patient with id removed:", removalId);
            res.redirect('/');

    }},patientID);
}

const showInitialEditForm = (req,res)=>{
    let blood_type_options={}
    bloodTypeRepo.getAllBloodTypes((err, data) => {
        if (err) {
            console.log("OH NO ERROR:" + err);
        } else {
            for(option in data){
                blood_type_options[option]=data[option]['bloodType'];

            }
        }
        patientsRepo.getPatientById((err,patient)=>{
            if(err){
                console.log("OH NO ERROR WITH EXTRACTING PATIENT: "+ err)
            }else{
                let original = {
                    Name: patient["name"], Surname:patient["surname"],BirthDate:patient["Birth Date"],Pesel:patient["PESEL"],BloodType:patient["Blood Type"],IdPatient:req.query['idPatient']
                }
                if (patient) {
                    res.render('editFormPatient',{title: "Edit Patient Form", header: "Form - Edit Existing Patient", errors: {}, credentials  : original,blood_type_options:blood_type_options,original:original});
                } else {
                    console.log("No patient found with the given ID.");
                    //todo: redirection if not found patient with proper id

                }
            }
        },req.query['idPatient'])

    });
}

const showEditForm = (req, res) => {

    let formPass = true;
    let errors = {}
    let credentials = {}
    let original = {}

    const {name,surname,birth_date,pesel,blood_type,original_Name,original_Surname,original_BirthDate,original_Pesel,original_BloodType,original_IdPatient,input} = req.body;
    if(!validate_names(name)){
        errors['name']="Please provide first name starting with capital letter!";
        formPass=false;
        if(input==='1'){
            credentials['Name']=original_Name;
        }

    }else{
        credentials['Name']=name;
        errors['name']=null;
    }

    if(!validate_names(surname)){
        errors['surname']="Please provide surname starting with capital letter!";
        formPass=false;
        if(input==='1'){
            credentials['Surname']=original_Surname;
        }
    }else{
        credentials['Surname']=surname;
        errors['surname']=null;
    }

    if(!validate_birthDate(birth_date)){
        errors['birth_date']="Please provide valid date format!";
        formPass=false;
        if(input==='1'){
            credentials['BirthDate']=original_BirthDate;
        }

    }else{
        credentials['BirthDate']=birth_date;
        errors['birth_date']=null;
    }
    if(!validate_pesel(pesel)){
        errors['pesel']="Please provide pesel number containing 11 digits!";
        formPass=false;
        if(input==='1'){
            credentials['Pesel']=original_Pesel;
        }

    }else{
        credentials['Pesel']=pesel;
        errors['pesel']=null;
    }
    if(input==="1"){
        credentials['BloodType']=original_BloodType;
    }
    original['Name']=original_Name;
    original['Surname']=original_Surname;
    original['BirthDate']=original_BirthDate;
    original['Pesel']=original_Pesel;
    original['BloodType']=original_BloodType;
    original['IdPatient']=original_IdPatient;
    if(formPass){

        patientsRepo.updatePatient((err,feedback)=>{
            if (err) {
                console.log("OH NO INSERTION ERROR:" + err);
            } else {
                console.log(feedback);

            }},[blood_type,name,surname,birth_date,pesel,original['IdPatient']]);

        res.redirect('/');
    }else{
        let blood_type_options={}
        bloodTypeRepo.getAllBloodTypes((err, data) => {
            if (err) {
                console.log("OH NO ERROR:" + err);
            } else {
                for(option in data){
                    blood_type_options[option]=data[option]['bloodType'];
                }
            }

            for (blood_opt in blood_type_options){
                if(blood_opt===blood_type){
                    credentials["BloodType"]=blood_opt;
                }
            }
            res.render('editFormPatient',{title: "Edit Patient Form", header: "Form - Edit Existing Patient", errors: errors, credentials  : credentials,blood_type_options:blood_type_options, original:original});
        });
    }

}

module.exports = { showMainPage : showMainPage ,
    showInitialAddForm:showInitialAddForm,
    showAddForm : showAddForm,
    showRemovePage:showRemovePage,
    removePatient:removePatient,
    showInitialEditForm:showInitialEditForm,
    showEditForm:showEditForm}