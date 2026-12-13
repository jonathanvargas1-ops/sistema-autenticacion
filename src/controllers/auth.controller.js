const {registrar_cliente} = require('../services/auth.service');

async function registro(req, res){

    try{

        const cliente = await registrar_cliente(req.body);
        res.status(201).json({mensaje: 'cliente registrado con exito', cliente: cliente });
    }catch (error){
        res.satatus(400).json({error: error.message});
    }
    

}

module.exports= {registro};
