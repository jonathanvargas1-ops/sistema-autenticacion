const express = require('express');
const { registro, login, perfil, logout } = require('../controllers/auth.controller');
const { verificar_sesion } = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/registro', registro);
router.post('/login', login);
router.get('/perfil', verificar_sesion, perfil);   // con guardia
router.post('/logout', logout);

module.exports = router;