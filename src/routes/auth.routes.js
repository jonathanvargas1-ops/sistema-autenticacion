const express = require('express');
const { registro, login } = require('../controllers/auth.controller');/* esta 2 lienas para traer express y la funcion del controlador */
const router= express.Router();

router.post('/registro', registro);
router.post('/login', login);       
module.exports= router;