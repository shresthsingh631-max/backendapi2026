const express = require('express')
const TeacherController = require('../controllers/teacherController');
const route = express.Router()

const auth = require ('../middleware/auth')
const StudentController = require('../controllers/studentController');
const AuthController = require('../controllers/authcontroller');






route.post('/login',AuthController.login)
route.post('/register',AuthController.register)


route.post("/add-result",auth, TeacherController.addResult)
route.get("/allresults",auth, TeacherController.allResults)


//my result
route.get('/myresults', auth,StudentController.myResults)




module.exports = route