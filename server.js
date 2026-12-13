/* servidor  */
require('dotenv/config');
const express = require ('express');
const app= express();/* app es el servidor , pero genreal lo llamann app  */
const PUERTO = 8000;

app.use(express.json());
const cookieParser = require('cookie-parser');  // traer la librería
app.use(cookieParser());                         // activarla: ahora req.cookies tiene las cookies


const authRoutes = require('./src/routes/auth.routes');  // traer el archivo de rutas
app.use('/api/auth', authRoutes);                         // engancharlo al servidor


app.get('/',(req, res) =>{
    res.send('funcionando api de autenticacion ')
});

/* encender el srvidor  */

app.listen(PUERTO, () => {
console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
});/* sirve para avisiar si encendio y mande msj  */