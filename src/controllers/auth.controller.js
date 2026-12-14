const { registrar_cliente, iniciar_sesion, obtener_perfil } = require('../services/auth.service');async function registro(req, res){

    try{

        const cliente = await registrar_cliente(req.body);
        res.status(201).json({mensaje: 'cliente registrado con exito', cliente: cliente });
    }catch (error){
        res.status(400).json({error: error.message});
    }
}

/* login: revisa los datos y guarda el token en una cookie */
async function login(req, res){
    try{
        const resultado = await iniciar_sesion(req.body);

        /* guardar el token en una cookie del navegador */
        res.cookie('token', resultado.token, {
            httpOnly: true,            // el JavaScript de la página no la puede leer
            sameSite: 'strict',        // solo se manda a tu propia página
            maxAge: 60 * 60 * 1000     // dura 1 hora (en milisegundos)
        });

        res.status(200).json({ mensaje: 'Sesión iniciada con éxito', cliente: resultado.cliente });
    }catch (error){
        console.log(error);
        res.status(401).json({ error: error.message });
    }
}
/* perfil: solo llega aquí si el guardia dejó pasar */
async function perfil(req, res){
    try{
        const cliente = await obtener_perfil(req.cliente.id);   // req.cliente lo anotó el guardia
        res.status(200).json({ cliente: cliente });
    }catch (error){
        console.log(error);
        res.status(404).json({ error: error.message });
    }
}

/* logout: borra la cookie (quitarse la pulsera) */
function logout(req, res){
    res.clearCookie('token', { httpOnly: true, sameSite: 'strict' });
    res.status(200).json({ mensaje: 'Sesión cerrada' });
}


module.exports = { registro, login, perfil, logout };