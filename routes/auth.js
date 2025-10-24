const express = require('express');
const {registerAdmin,
      registerTeacher,
      registerStudent} = require('../controllers/adminController');

const router = express.Router();


router.post('/register-admin', registerAdmin)
      .post('/register-teacher', registerTeacher)
      .post('/register-student', registerStudent);

module.exports = router;