---
version: 1
slug: "public-login-html"
primary_target: "public/login.html"
related_targets: ["public/css/estilos.css"]
---

# Surface brief: login (public/login.html)

Scope: página de inicio de sesión de Umbral. Mode: operate. Comparte `public/css/estilos.css` con registro, verificación y recuperación, que vienen después.
Audiencia: personas que entran a su cuenta y revisores de portafolio. Tarea: iniciar sesión, o ir a registro o recuperación. Restricciones: HTML + CSS legible por un estudiante, sin frameworks; tiene que verse bien en celular; textos en español de Chile.

## Direction contract
THESIS: el login es una estación en la línea de la cuenta. El flujo completo (Registro → Verificación → Inicio de sesión → Tu cuenta) se dibuja como una línea de metro con la estación actual encendida, y la recuperación de contraseña sale como un ramal a 45°. Rechaza la tarjeta blanca centrada sobre gris.
OWN-WORLD: esmalte azul medianoche #0B1230 en el panel del mapa, porcelana fría #EEF1F7 en el lado del formulario. Línea escarlata #E21D2D, que es también el botón principal. Cobalto #1E5BFF para foco y ramal, ámbar #FFC20E solo para la estación actual, verde #22B14C solo para el estado de éxito. Display en mayúsculas condensadas (Barlow Condensed) y cuerpo en Barlow. Estaciones como anillos de porcelana; las líneas doblan solo en 45/90.
STORY: el visitante ve en qué parte del recorrido de su cuenta está, entiende qué viene después, inicia sesión o toma el ramal a registro o recuperación.
FIRST VIEWPORT: en escritorio, un panel azul noche a la izquierda (~42%) con la marca UMBRAL arriba, la línea vertical escarlata con 4 estaciones (Inicio de sesión encendida en ámbar con la etiqueta "Estás aquí") y el ramal cobalto a 45° hacia "Recuperar contraseña". A la derecha, porcelana con el formulario centrado: kicker "ESTACIÓN 3 · INICIO DE SESIÓN", H1 "Entra a tu cuenta", correo, contraseña, enlace "¿Olvidaste tu contraseña?", botón escarlata "ENTRAR →" y botón con borde "CREAR CUENTA". En celular, la línea pasa a una franja horizontal arriba con las 4 estaciones. Firma: al cargar, la línea se dibuja una vez y se detiene en la estación encendida (sin animación con reduced-motion).
FORM: challenger repartido 3 de la mano atrevida (re-roll 1, register bolder), wayfinding-cartography-signage-midnight-transit-diagram. seed:73485133af3a0bd1
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
