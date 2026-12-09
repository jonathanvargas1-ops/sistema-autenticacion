---
name: Umbral
description: El acceso a tu cuenta dibujado como una línea de metro, con la estación actual encendida.
colors:
  azul-noche: "#0B1230"
  linea-pendiente: "#2E3866"
  porcelana: "#EEF1F7"
  linea-suave: "#D3D9E6"
  blanco: "#FFFFFF"
  escarlata: "#E21D2D"
  escarlata-oscuro: "#C4161F"
  cobalto: "#1E5BFF"
  cobalto-texto: "#1543C9"
  ambar: "#FFC20E"
  verde: "#22B14C"
  texto: "#0B1230"
  texto-suave: "#4A5578"
  texto-sobre-azul: "#AEB6CC"
  nota-sobre-azul: "#8C96B5"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.04em"
  label-boton:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  label-ramal:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    letterSpacing: "0.06em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-grande:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
  nota:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  linea-fina: "3px"
  linea: "4px"
  radio: "8px"
  circulo: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  campo: "22px"
  md: "24px"
  lg: "36px"
  xl: "48px"
  xxl: "56px"
  estacion: "96px"
components:
  button-primary:
    backgroundColor: "{colors.escarlata}"
    textColor: "{colors.blanco}"
    typography: "{typography.label-boton}"
    rounded: "{rounded.radio}"
    height: "54px"
    width: "100%"
  button-primary-hover:
    backgroundColor: "{colors.escarlata-oscuro}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.azul-noche}"
    typography: "{typography.label-boton}"
    rounded: "{rounded.radio}"
    height: "54px"
    width: "100%"
  button-secondary-hover:
    backgroundColor: "{colors.azul-noche}"
    textColor: "{colors.porcelana}"
  input:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.texto}"
    typography: "{typography.body-grande}"
    rounded: "{rounded.radio}"
    padding: "0 16px"
    height: "52px"
  link:
    textColor: "{colors.cobalto-texto}"
  link-hover:
    textColor: "{colors.azul-noche}"
  panel-mapa:
    backgroundColor: "{colors.azul-noche}"
    textColor: "{colors.porcelana}"
    padding: "48px 56px"
  estacion:
    backgroundColor: "{colors.porcelana}"
    rounded: "{rounded.circulo}"
    size: "34px"
  estacion-actual:
    backgroundColor: "{colors.ambar}"
    rounded: "{rounded.circulo}"
    size: "42px"
---

# Design System: Umbral

## Overview

**Creative North Star: "La línea de la cuenta"**

Umbral trata cada pantalla de acceso como una estación en una línea de metro. El recorrido completo de la cuenta (Registro, Verificación, Inicio de sesión, Tu cuenta) se dibuja como un diagrama de transporte sobre un panel azul noche: los tramos ya recorridos van en escarlata, los que faltan en un azul apagado, y la estación donde estás se enciende en ámbar. Los caminos alternativos, como recuperar la contraseña, salen como un ramal cobalto a 45°. El lado del formulario es porcelana fría, limpio y directo.

El sistema es plano, de alto contraste y con señalética en mayúsculas condensadas, como los letreros de una estación. La densidad es baja: mucho aire alrededor del formulario y estaciones bien separadas. Cada color tiene un trabajo fijo y no se presta para otra cosa. Se rechaza la tarjeta blanca centrada sobre fondo gris.

**Key Characteristics:**
- Pantalla partida: mapa azul noche a la izquierda (~42%), formulario sobre porcelana a la derecha.
- Línea de metro con estaciones en forma de anillo; las líneas solo doblan en 45° o 90°.
- Títulos y botones en Barlow Condensed en mayúsculas; texto corrido en Barlow.
- Colores con un solo rol cada uno (escarlata = línea y acción principal, ámbar = estás aquí, verde = éxito).
- Una sola animación de firma: la línea se dibuja al cargar y se detiene en la estación actual.
- En celular el mapa pasa a ser una franja horizontal arriba.

## Colors

Una paleta de señalética de metro: dos superficies (noche y porcelana) y acentos saturados, cada uno con un solo trabajo.

### Primary
- **Escarlata de línea** (#E21D2D): la línea principal ya recorrida, los anillos de las estaciones, el botón principal, el cursor de escritura y el borde de un campo inválido. Es el color de "avanzar".
- **Escarlata oscuro** (#C4161F): solo el hover del botón principal.

### Secondary
- **Cobalto de ramal** (#1E5BFF): el ramal a 45° (caminos alternativos), el borde de un campo con foco y el anillo de foco del teclado.
- **Cobalto de enlace** (#1543C9): enlaces de texto sobre porcelana; es la versión más oscura del cobalto para que se lea bien sobre fondo claro.

### Tertiary
- **Ámbar de estación** (#FFC20E): SOLO la estación actual (relleno del anillo y la etiqueta "Estás aquí"), y el resaltado del texto seleccionado.
- **Verde de éxito** (#22B14C): SOLO mensajes de éxito. Todavía no aparece en el login; queda reservado para registro y verificación.

### Neutral
- **Azul noche** (#0B1230): fondo del panel del mapa, color del texto principal, borde de los campos y del botón secundario.
- **Azul tramo pendiente** (#2E3866): la parte de la línea que todavía no recorres.
- **Porcelana fría** (#EEF1F7): fondo del lado del formulario, relleno de los anillos y texto sobre el panel azul.
- **Línea suave** (#D3D9E6): líneas finas sobre porcelana (el separador "¿Primera vez aquí?").
- **Blanco** (#FFFFFF): fondo de los campos y texto del botón principal.
- **Texto suave** (#4A5578): subtítulos y texto secundario sobre porcelana.
- **Texto sobre azul** (#AEB6CC): la descripción de cada estación en el panel.
- **Nota sobre azul** (#8C96B5): la nota chica al pie del panel.

### Named Rules
**La regla de un color, un trabajo.** El ámbar marca solo la estación actual y el verde solo el éxito. Si un elemento nuevo necesita llamar la atención, no le prestes el ámbar ni el verde: usa escarlata (acción) o cobalto (alternativa o foco).

**La regla de lo recorrido.** Escarlata significa "ya pasaste por aquí"; azul pendiente significa "todavía no". La línea nunca va entera en escarlata.

## Typography

**Display Font:** Barlow Condensed (con Arial Narrow, sans-serif), pesos 600 y 700, guardada localmente en `public/fonts`.
**Body Font:** Barlow (con system-ui, sans-serif), pesos 400, 500 y 600.

**Character:** Barlow Condensed en mayúsculas da la voz de letrero de estación; Barlow, de la misma familia, mantiene el texto corrido tranquilo y fácil de leer.

### Hierarchy
- **Display** (700, clamp(2.5rem, 4vw, 3.25rem), interlineado 1, mayúsculas): el título de cada página ("Entra a tu cuenta").
- **Headline** (700, 1.75rem, espaciado 0.08em): la marca UMBRAL arriba del panel.
- **Title** (700, 1.625rem, interlineado 1.1, espaciado 0.04em, mayúsculas): el nombre de cada estación.
- **Label botón** (700, 1.25rem, espaciado 0.08em, mayúsculas): texto de los botones.
- **Label ramal** (600, 1.05rem, espaciado 0.06em, mayúsculas): el texto del ramal.
- **Body** (400, 1rem, interlineado 1.5): texto general.
- **Body grande** (400, 1.0625rem): subtítulo y lo que se escribe en los campos.
- **Label** (600, 0.95rem): etiquetas de los campos.
- **Nota** (400, 0.875rem): textos de pie.

### Named Rules
**La regla del letrero.** Barlow Condensed siempre va en mayúsculas y con espaciado positivo; Barlow nunca va en mayúsculas. Los textos largos (subtítulos, mensajes, etiquetas) son siempre Barlow.

## Layout

En escritorio la página es una grilla de dos columnas: el mapa ocupa `minmax(360px, 42%)` y el formulario el resto, con alto mínimo de pantalla completa. El panel del mapa reparte marca, línea y nota de arriba a abajo (padding 48px 56px). El formulario va centrado en su zona, con ancho máximo de 420px.

El ritmo vertical del formulario: 12px bajo el título, 36px bajo el subtítulo, 22px entre campos, 8px entre etiqueta y campo, 30px antes del botón principal y 32px / 18px alrededor del separador. Las estaciones están separadas por 96px.

Bajo 820px la grilla pasa a una columna: el mapa se vuelve una franja arriba (padding 20px), la línea se pone horizontal con las cuatro estaciones repartidas en partes iguales, se ocultan las descripciones, la nota y el ramal, y el nombre de la estación actual se pinta en ámbar. El formulario queda arriba de su zona (padding 40px 20px 56px).

## Elevation & Depth

Umbral es completamente plano: no hay sombras de elevación. La profundidad viene del contraste entre el panel azul noche y la porcelana, y del apilado de la línea (tramo pendiente al fondo, tramo recorrido encima, anillos encima de todo, la estación actual sobre el ramal). La única sombra es el halo de foco de los campos (`box-shadow: 0 0 0 4px rgba(30, 91, 255, 0.18)`), que es una señal de estado, no de altura.

### Named Rules
**La regla del mapa plano.** Un diagrama de metro no tiene sombras. Si algo tiene que destacar, se resuelve con color, tamaño o borde, nunca con sombra.

## Shapes

Esquinas suavemente redondeadas (8px) en campos y botones. Las líneas del mapa son barras con puntas redondeadas: 8px de grosor con radio 4px en escritorio, 6px con radio 3px en el ramal y en la versión celular. Las estaciones son círculos perfectos con borde grueso (anillo de 34px con borde de 7px; la actual de 42px). Los bordes de los campos y del botón secundario son de 2px en azul noche. Las líneas solo van en vertical, horizontal o a 45°.

## Components

### Buttons
Botones de señalética: anchos, firmes y en mayúsculas condensadas.
- **Shape:** esquinas suaves (8px), alto 54px, ancho completo del formulario.
- **Primary:** fondo escarlata, texto blanco, sin borde. Puede llevar una flecha SVG de trazo (22px, trazo 2.4) a la derecha del texto.
- **Hover / Focus:** el principal se oscurece a escarlata oscuro; la flecha avanza 4px. Al presionar, el botón baja 1px. Con teclado, anillo cobalto de 3px separado 3px. Transiciones de 0.2s.
- **Secondary:** fondo transparente con borde de 2px azul noche y texto azul noche; en hover se rellena de azul noche con texto porcelana. Sirve para `<button>` y para `<a>`.
- **Disabled:** opacidad 0.5 y cursor "no permitido".

### Inputs / Fields
- **Style:** fondo blanco, borde de 2px azul noche, esquinas de 8px, alto 52px, padding horizontal 16px. La etiqueta va arriba en Barlow 600; si hay un enlace de ayuda, va a la derecha de la etiqueta.
- **Focus:** el borde pasa a cobalto con un halo cobalto suave de 4px.
- **Error:** cuando el navegador detecta un dato inválido después de que la persona interactuó, el borde pasa a escarlata.

### Enlaces
- Cobalto de enlace, peso 500, subrayado con separación de 3px. En hover pasan a azul noche. Con teclado, el mismo anillo cobalto de los botones.

### Separador
- Texto en Barlow (0.95rem, texto suave) entre dos líneas finas de 1px en línea suave. Divide la acción principal de la alternativa ("¿Primera vez aquí?").

### Línea de recorrido (componente de firma)
El mapa de la cuenta, compartido por todas las páginas de acceso.
- **Estructura:** una lista ordenada de estaciones. Cada estación tiene nombre (Title) y una descripción corta (texto sobre azul).
- **Línea:** el fondo es una barra azul pendiente de 8px. Cada estación marcada como recorrida dibuja encima un tramo escarlata hasta la estación siguiente.
- **Estaciones:** anillo porcelana de 34px con borde escarlata de 7px. La estación actual crece a 42px, se rellena de ámbar con borde porcelana, y su descripción va en ámbar 600 ("Estás aquí").
- **Animación:** al cargar, cada tramo escarlata se dibuja de arriba hacia abajo en 0.6s con `cubic-bezier(0.16, 1, 0.3, 1)`, el segundo parte 0.45s después, y todo termina en la estación actual. En celular se dibuja de izquierda a derecha. Con "reducir movimiento" no se anima nada.
- **Por página:** en registro la actual es la primera y ninguna está recorrida; en login hay dos recorridas.

### Ramal
- Un enlace que sale de una estación en diagonal a 45°: barra cobalto de 6px y 80px, que termina en una estación chica (20px, borde cobalto de 5px). El texto va en Label ramal, en mayúsculas. En hover se aclara a porcelana y se subraya. Se oculta en celular.

## Do's and Don'ts

### Do:
- **Do** usar escarlata (#E21D2D) para la acción principal de cada página y para los tramos ya recorridos.
- **Do** marcar con ámbar (#FFC20E) solo la estación actual, en todas las páginas.
- **Do** mostrar los caminos alternativos (recuperar contraseña, volver) como ramales cobalto a 45°.
- **Do** escribir títulos, botones y nombres de estación en Barlow Condensed en mayúsculas, y todo lo demás en Barlow.
- **Do** reutilizar las variables de `:root` en `estilos.css` en vez de escribir colores sueltos.
- **Do** dar a cada campo y enlace un foco visible en cobalto.
- **Do** respetar "reducir movimiento": sin animaciones ni transiciones.

### Don't:
- **Don't** usar la tarjeta blanca centrada sobre fondo gris.
- **Don't** usar ámbar o verde para otra cosa que la estación actual y los mensajes de éxito.
- **Don't** pintar la línea entera en escarlata; lo que falta va en azul pendiente (#2E3866).
- **Don't** doblar las líneas en ángulos distintos de 45° o 90°.
- **Don't** agregar sombras de elevación a botones, campos o paneles.
- **Don't** animar la línea en bucle; se dibuja una sola vez al cargar.
