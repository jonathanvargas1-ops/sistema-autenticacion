const bcrypt = require('bcryptjs');
const prisma = require('../lib/prisma');/* se traen los archivos a otulizar  */
const jwt = require('jsonwebtoken');

/* llegan los datos del formulario  */
async function registrar_cliente(datos){
    const { nombre, email, contraseña} = datos;

/* estos if son los filtros para que los dato que llegan este correctsos  */
if(!nombre || !email || !contraseña){
    throw new Error ('Faltan datos: nombre, email y contraseña son obligatorios')

    }

    if(!email.includes('@')){
        throw new Error('El email no tiene un formato válido');
    }
    if(contraseña.length < 8){
         throw new Error('La contraseña debe tener al menos 8 caracteres');
    }
/* findUnique es para buscar una columna especifica en la base de datos , primsa basicamente 
realiza una consulta  */
    const cliente_existente = await prisma.cliente.findUnique({where:{email: email }});
if(cliente_existente){
    throw new Error ('este email ya esta registrado ');
}

const contrseña_hash = await bcrypt.hash(contraseña,10); /* llamo a la librerio que declare arriba, y uso su funcion para hashear  */

const cliente = await prisma.cliente.create({
    data:{nombre, email, passwordHash: contrseña_hash},

});

return {id:cliente.id, nombre: cliente.nombre, email: cliente.email};


    }

async function iniciar_sesion(datos){
    const {email, contraseña }= datos;/* el login busca y compara la contraseña con el hash  */

if (!email || ! contraseña){

throw new Error ('faltan datos: Email y contaseña son obligatorios');
}/* verificar que lleguen los datos */

const cliente = await prisma.cliente.findUnique({where:{email:email}});
if(!cliente){
    throw new Error ('Email o contraseña son incorrectos');
}
const contraseña_correcta = await bcrypt.compare(contraseña,cliente.passwordHash);
if(!contraseña_correcta){
    throw new Error('Email o contraseña son incorrectos');
}
const token = jwt.sign(
        { id: cliente.id, tipo: cliente.tipo },   // lo que va escrito en la pulsera
        process.env.JWT_SECRET,                    // la clave para firmarla
        { expiresIn: '1h' }                        // cuánto dura
    );
return {
        cliente: { id: cliente.id, nombre: cliente.nombre, email: cliente.email },
        token: token
    };

}
/* perfil: busca al cliente por su id (el id viene del token) */
async function obtener_perfil(id){
    const cliente = await prisma.cliente.findUnique({ where: { id: id } });
    if(!cliente){
        throw new Error('Cliente no encontrado');
    }

    return {
        id: cliente.id,
        nombre: cliente.nombre,
        email: cliente.email,
        tipo: cliente.tipo,
        emailVerificado: cliente.emailVerificado
    };
}

   module.exports = { registrar_cliente, iniciar_sesion, obtener_perfil };

