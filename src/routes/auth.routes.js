const express = require('express');
const {registro}= require('../controllers/auth.controller' );
/* esta 2 lienas para traer express y la funcion del controlador */
const router= express.Router();

router.post('/registro',registro);

module.exports= router;