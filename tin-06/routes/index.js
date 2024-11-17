var express = require('express');
var router = express.Router();

const mainController = require('../controllers/mainController')
const {addForm} = require("../controllers/mainController");

router.get('/',mainController.showMainPage);

router.get('/addPatient',mainController.showInitialAddForm)
router.get('/editPatient',)
router.get('/removePatient',)

router.post('/addPatient',mainController.showAddForm)
module.exports = router;