/* conexion a la base de datos (se crea una sola vez y se presta al resto del proyecto) */

//cargar los datos del .env (asi process.env.DATABASE_URL tiene la direccion de la BD)
require('dotenv/config');

// traer las piezas
const { PrismaPg } = require('@prisma/adapter-pg');               // el "enchufe" a PostgreSQL (libreria de node_modules)
const { PrismaClient } = require('../generated/prisma/client.mts'); // el cliente que genero Prisma con mi modelo Cliente

// armar la conexion
const adaptador = new PrismaPg({ connectionString: process.env.DATABASE_URL }); // sabe donde esta la BD
const prisma = new PrismaClient({ adapter: adaptador });                        // usa el adaptador para conectarse

//:prestar la conexion a los demas archivos
module.exports = prisma;
