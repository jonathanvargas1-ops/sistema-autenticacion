const jwt = require('jsonwebtoken');

/* guardia: revisa que la petición traiga un token válido */
function verificar_sesion(req, res, next){
    /* 1. sacar el token de la cookie */
    const token = req.cookies.token;

    /* 2. si no hay token, no ha iniciado sesión */
    if(!token){
        return res.status(401).json({ error: 'No has iniciado sesión' });
    }

    /* 3. revisar que la firma sea válida y que no esté vencido */
    try{
        const datos_token = jwt.verify(token, process.env.JWT_SECRET);
        req.cliente = datos_token;   // dejar anotado quién es, para el controlador
        next();                      // todo bien: dejar pasar
    }catch (error){
        return res.status(401).json({ error: 'Sesión inválida o vencida' });
    }
}

module.exports = { verificar_sesion };