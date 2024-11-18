var express = require('express');
var router = express.Router();

const mainController = require('../controllers/mainController')
const {addForm} = require("../controllers/mainController");

router.get('/',mainController.showMainPage);

router.get('/addPatient',mainController.showInitialAddForm)
router.get('/editPatient',mainController.showInitialEditForm)
router.get('/removePatient',mainController.showRemovePage)

router.post('/addPatient',mainController.showAddForm)
router.post('/editPatient',mainController.showEditForm)
router.post('/removePatient',mainController.removePatient)
module.exports = router;