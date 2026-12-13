const { registrar_cliente, iniciar_sesion } = require('../services/auth.service');
async function registro(req, res){

    try{

        const cliente = await registrar_cliente(req.body);
        res.status(201).json({mensaje: 'cliente registrado con exito', cliente: cliente });
    }catch (error){
        res.status(400).json({error: error.message});
    }
}

async function login(req, res){
    try{
        const cliente = await iniciar_sesion(req.body);
        res.status(200).json({ mensaje: 'Sesión iniciada con éxito', cliente: cliente });
    }catch (error){
        console.log(error);
        res.status(401).json({ error: error.message });
    }
}

module.exports = { registro, login };
