# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Dos públicos a la vez (confirmado):
- Personas que entran a su cuenta: se registran, inician sesión, verifican su correo y
  recuperan su contraseña. En la base de datos se llaman "clientes".
- Revisores del portafolio en GitHub (reclutadores, profesores) que prueban el sistema.
  Saben que es un proyecto de portafolio, pero tiene que sentirse como un producto real.

## Product Purpose
Sistema de autenticación completo: registro, login, verificación por email, recuperación
de contraseña, sesiones con JWT en cookies httpOnly y permisos por rol (USUARIO y
ADMINISTRADOR). Es un proyecto para aprender y para el portafolio de su autor: el éxito es
que funcione de verdad, que sea seguro y que el código se entienda.

## Positioning
Se presenta como el acceso de un producto real llamado "Umbral". El nombre es una propuesta
de Claude aceptada como provisional y se puede cambiar.

## Capabilities and Constraints
- Frontend en HTML + CSS + JS simple, sin frameworks. El autor tiene que poder leer y
  modificar cada archivo.
- Las páginas viven en `public/` y comparten un solo CSS (`public/css/estilos.css`) que se
  reutiliza en login, registro, recuperación, etc.
- Textos en español (Chile), naturales y sin palabras rebuscadas.
- Se verifica solo por correo electrónico (sin SMS). El teléfono es un dato opcional.
- Tiene que verse bien en celular (requisito confirmado).

## Brand Commitments
- Nombre provisional: Umbral.

## Evidence on Hand
No hay logo, clientes, testimonios ni cifras. No inventarlos.

## Product Principles
- Que se sienta como un producto real, sin exagerar ni inventar nada.
- Lo seguro primero: los mensajes nunca revelan de más (por ejemplo, si un correo existe).
- Simple de leer: el código es parte de lo que se muestra en el portafolio.
