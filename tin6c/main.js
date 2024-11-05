const loremRepo = require('./loremRepository');

loremRepo.getAllLorems(
    (err,data)=>{
        if(err){
            console.log("OH NO ERROR:" + err);
        }else{
            console.log(data);
        }
    }
);