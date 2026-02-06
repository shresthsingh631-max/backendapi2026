const express = require('express')
const authController = require('../controllers/authcontroller')
const TeacherController = require('../controllers/teacherController')
const route = express.Router()
const auth = require ('../middleware/auth')
const StudentController = require('../controllers/studentController')






route.post('/login',authController.login)
route.post('/register',authController.register)


route.post("/add-result",auth, TeacherController.addResult)
route.get("/allresults",auth, TeacherController.allResults)


//my result
route.get('/myresults', auth,StudentController.myResults)




module.exports = route