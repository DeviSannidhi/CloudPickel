const express=require('express');
const { registerStudent, loginStudent,getAll} = require('../controller/studentController');
const protect=require('../middleware/protect');
const User=require('../models/user');
const router=express.Router();
router.post('/register', registerStudent);
router.post('/login', loginStudent);
router.get('/all', getAll);

module.exports=router;

