# Capitalinas BC · U16 Femenino

Página-regalo con una tarjeta coleccionable (estilo póster NBA) para cada jugadora de Capitalinas BC (Liga de Desarrollo FESABAL, El Salvador). HTML, CSS y JS sin dependencias ni build. Publicada con GitHub Pages: https://chuzin29.github.io/capitalinas/

## Estado actual (27/11/2026)

- Hecho: portada con título y efecto líquido, cinta de nombres, números del equipo, líderes (con foto), 9 tarjetas, visor con 3D (puntero y giroscopio) y giro para ver estadísticas, cierre con escudo e Instagram, modo claro/oscuro, modo ligero para iPhone/iPad.
- Datos: nombres y estadísticas reales del LDU16F Clausura 2026 de FESABAL (en `assets/js/jugadoras.js`). No inventar datos.

## Pendiente (lo más importante primero)

- **Juego 7 (mañana):** pasar la tabla «Totales» y el box score; actualizar estadísticas y calcular la jugadora de la semana.
- **Estadística de tiros libres y de campo:** revisar que coincida con la pestaña «Estadísticas de tiros» de FESABAL.
- **Compartir en historias:** probar en celulares reales con Instagram instalado (Android e iPhone); en iPhone puede no aparecer «Historias» directo.
- **Vista previa del enlace con imagen** (`og:image`): falta el dominio final de la página para poner el escudo.
- **Estadísticas automáticas desde FESABAL** (idea del dueño): que la web llame a los datos al cargar, sin números fijos. Falta la URL de la petición que usa el widget de Sportradar (F12 → Network → Fetch/XHR en la página de estadísticas del equipo). Si tiene CORS, se llama directo; si no, función serverless en Vercel. Alternativa: iframe del widget oficial. Falta además el enlace del widget de Capitalinas.
1. **Fotos originales de las jugadoras.** Las actuales son capturas de pantalla pequeñas. Cuando haya fotos grandes (idealmente verticales, jugadora grande y de cuerpo completo o hasta la cintura):
   - Guardarlas en `assets/fotos/<nombre>-<apellido>-accion.jpg`, a 720–900 px de ancho máximo (más pesa y Safari en iPhone se queda sin memoria).
   - En `jugadoras.js` poner `accion: "assets/fotos/..."` y `modo: "foto"` en esa jugadora (la tarjeta usa la foto completa, sin recorte).
   - Solo falta foto de acción de **Kenia** (usa un recorte de la foto del equipo, `kenia-coreas.png`). Emily y Kenia no tienen foto en FESABAL. Daniela y Melody ya tienen foto de acción (recortes de fotos que mandó Brandon; la de Daniela es pequeña, sería bueno una mejor).
   - Fátima y Camila tienen la cabeza muy pegada al borde de arriba; se puede ajustar con el campo opcional `enc` (por ejemplo `enc: "40% 0%"`, la posición del `object-position`).
2. **Roles y posiciones.** Solo Camila tiene `rol: "Capitana"` (según el póster del club). Las demás dicen «Capitalina» y la posición es «Jugadora». Confirmar con el club antes de poner nada.
3. **Frases** de cada tarjeta: están escritas a partir de las estadísticas; se pueden cambiar por frases personales de cada jugadora.
4. Probar en teléfonos reales (Android e iPhone) cada vez que se agregue un efecto.

## Panel de admin (`/admin`)
Editor para cambiar jugadores, estadísticas, frases, fotos y MVP sin tocar el código. Solo entra la cuenta de Google del administrador (`ADMIN_EMAIL`). Al guardar, una función de Vercel (`api/`) sube el cambio al repo de GitHub y Vercel republica en menos de un minuto. No usa base de datos: los datos siguen en `assets/js/jugadoras.js`, con historial en GitHub.


**Configuración (una sola vez):**
1. **Google:** Google Cloud Console → APIs y servicios → Pantalla de consentimiento (externa; agregar el correo del admin como usuario de prueba) → Credenciales → Crear ID de cliente OAuth → «Aplicación web». En «Orígenes de JavaScript autorizados» poner la dirección de la página (ej. `la dirección de Vercel de la página`). Copiar el ID de cliente.
2. **GitHub:** Settings → Developer settings → Personal access tokens → Fine-grained. Solo este repositorio; permiso **Contents: Read and write**. Copiar el token (vence: renovarlo antes).
3. **Vercel:** Project → Settings → Environment Variables:
   - `GOOGLE_CLIENT_ID` = el ID de cliente
   - `ADMIN_EMAIL` = correo permitido (brandonespinoza562@gmail.com)
   - `GITHUB_TOKEN` = el token
   - `GITHUB_REPO` = `chuzin29/capitalinas`
   Luego **Redeploy**.
4. Entrar a `/admin` con Google.

**Seguridad:** cada petición revisa el token de Google (audiencia, correo verificado y que sea exactamente `ADMIN_EMAIL`); el servidor valida y limpia todos los datos antes de escribir, solo toca `assets/js/jugadoras.js` y `assets/fotos/`, y las fotos se limitan a PNG/JPG de 900 KB. El token de GitHub nunca llega al navegador.

**Notas:** los números de camiseta no se pueden repetir; el MVP debe ser un número existente. 


## Actualizar después de cada juego

Brandon manda una captura de la tabla de estadísticas del equipo en FESABAL (LDU16F, temporada en curso). Pasos:

1. Leer la fila de cada jugadora por su número (el número identifica a la jugadora; no mezclar con otras temporadas como Apertura).
2. Actualizar `stats` en `assets/js/jugadoras.js`: `pj` = J, `pts` = PTS, `ppp` = PPJ, `rpp` = RPJ (rebotes por juego), `app` = APJ, `rop` = RPJ de robadas (segundo RPJ, después de REC), `tl` = TL%.
3. Revisar que las frases de las tarjetas siguen siendo ciertas (por ejemplo «máxima anotadora» o «líder en asistencias»): si cambió quién lidera, cambiar la frase. No inventar datos; si una cifra no se ve, dejarla como está o `null` y avisar.
4. Si cambia el nombre de la temporada, actualizar `temporada` en `EQUIPO`.
5. **Jugadora de la semana (MVP):** para cada juego nuevo, restar la tabla anterior a la nueva (Ef, PTS, REB, AST, REC de cada jugadora). MVP = mayor eficiencia (Ef) del juego; desempate, más puntos del juego. Agregar un objeto a `window.SEMANAS` en `jugadoras.js` (`juego`, `mvp` = número, `linea` {pts, reb, ast, rec, ef}, `podio` top 3 con {num, ef}; `rival` es opcional y solo si Brandon lo dice). Guardar siempre la tabla anterior (los totales actuales de `jugadoras.js`) ANTES de actualizarla. Sin datos en `SEMANAS` la sección no aparece.
6. Subir el `?v=` de `jugadoras.js` en `index.html`, agregar la entrada al registro de cambios y hacer commit como chuzin29.

## Cómo llenar las tarjetas

Edita solo `assets/js/jugadoras.js`. Campos: `nombre`, `apellido`, `numero`, `posicion`, `foto` (recorte PNG), `accion` (foto de acción JPG), `modo: "foto"` (usa la foto de acción completa), `enc` (encuadre de la foto), `rol`, `frase` y `stats` (PJ, PPP, RPP, APP, ROP, TL%). Lo que quede en `null` se muestra como «—». Usa solo fotos con permiso de la jugadora y de sus padres o tutoras.

## Reglas del proyecto (si otra persona o otro Claude sigue el trabajo)

- Contenido en español, sin emojis (solo SVG). No poner créditos de «Claude» ni de dónde se basa el diseño en la página.
- Cada cambio: subir el número `?v=N` de los `<script>` y `<link>` modificados en `index.html` (si no, los teléfonos guardan la versión vieja) y agregar una entrada arriba de «Cambios (registro)» en el mismo commit.
- Commits como el dueño: `git -c user.name=chuzin29 -c user.email=chuzin29@users.noreply.github.com commit ...` y `git -c push.negotiate=true push origin main`.
- Paleta: turquesa del club, negro y hielo (sin naranja). Titulares Barlow Condensed cursiva, texto Instrument Sans, firma en Great Vibes.

## Lecciones técnicas (para no repetir errores)

- **iPhone/Safari se recarga si se gasta mucha memoria.** Por eso: fotos a 720 px, sin filtros SVG en los trazos, reverso sin foto y `html.lite` (se activa por user agent de iPhone/iPad) que quita manchas borrosas, desenfoques, 3D de la lista y efecto líquido. Antes de añadir efectos, probar con `lite`.
- **`prefers-reduced-motion`:** muchos teléfonos Android lo traen activado y la hoja de estilos apaga las animaciones con `!important`. Nada que sea necesario para ver la página (cortinas, textos que aparecen con animación) debe depender de una animación. La cinta de nombres y el 3D automático se mantienen a propósito.
- El 3D de la tarjeta necesita `perspective` en la propia `.card`, y las capas (`.txt .fn`, `.ln`, `.bign`, logo) usan `translateZ`; el fondo va dentro de `.bgc` (con `overflow:hidden`) para no romper `preserve-3d`.
- El bucle de movimiento automático y el puntero/dedo escriben las mismas variables CSS (`--rx --ry --px --py`): si una tarjeta tiene la clase `touch-on` o `flipping`, el bucle no la toca.
- Recortes automáticos (rembg u2net/isnet) de estas fotos salen con bordes malos; por eso las tarjetas usan la foto completa. No volver a recortar sin fotos de mejor calidad.
- Probar en local: `python3 -m http.server 8000` y revisar con un navegador (también con `reduced-motion` y con un user agent de iPhone).

## Probar en local

```
python3 -m http.server 8000
```

## Cambios (registro)
- Jugadora de la semana, juego 6 (29-20 vs Fusalmo 16F): Iris Morán #30 (Ef 10; 8 pts, 2 reb). Podio: Iris 10, Camila 9, Melody 7. Datos tomados del box score del juego. Falta el juego 7 (mañana).

### 28/11/2026 (6) · Jugadora de la semana
- Nueva sección «La jugadora de la semana» (MVP del juego por eficiencia) con su tarjeta, números del partido y podio top 3. Código: `assets/js/semana.js`, datos: `window.SEMANAS`. Sin datos todavía: aparecerá con la próxima captura de la tabla del equipo (la tabla actual del `jugadoras.js` es la base).

### 28/11/2026 (4) · Datos extra completos
- Perfiles con triples, eficiencia, +/- y pérdidas de la tabla del equipo en FESABAL (Clausura 2026). Campos `ext`: `tri`, `ef`, `pm`, `per`.

### 28/11/2026 (3) · Datos extra de Capitalinas
- Perfiles con minutos por juego, asistencias, rebotes, recuperaciones, bloqueos, triples, eficiencia y +/- (de la tabla del equipo en FESABAL, Clausura 2026). Campos nuevos en `ext`: `tri`, `ef`, `pm`.

### 28/11/2026 (2) · Solo Clausura (Brandon, con Claude)
- Los perfiles muestran únicamente la temporada Clausura 2026; se quitó cualquier dato de Apertura.

### 28/11/2026 · Perfil individual de cada jugadora (Brandon, con Claude)
- Botón «Ver perfil» en el visor de la tarjeta. Cada jugadora tiene su pantalla con su tarjeta, anillos de estadísticas, radar contra el promedio del equipo, su lugar en el equipo (1.º, 2.º…), datos extra y botón para compartir. Enlace directo: `#perfil-<número>` (ej. `.../#perfil-4`).
- Solo muestra datos del equipo de la jugadora. Campos opcionales en `jugadoras.js`: `ext` (`mpj`, `tce`, `ast`, `reb`, `rec`, `blq`) y `alt` (estatura en cm). Código en `assets/js/perfil.js`.

### 27/11/2026 (noche, 17)
- Crédito discreto al final de la página: «creada por chuzin29» con enlace a su perfil de GitHub.

### 27/11/2026 (noche, 16)
- Transición suave al tocar y al soltar la tarjeta (antes saltaba de golpe del movimiento automático al dedo).

### 27/11/2026 (noche, 15)
- Fotos de acción de Daniela (#23) y Melody (#7). Falta solo Kenia.

### 27/11/2026 (noche, 14)
- README: estado, pendientes (fotos originales, roles, frases), reglas del proyecto y lecciones técnicas para quien siga el trabajo.

### 27/11/2026 (noche, 13)
- Arreglo: la cortina de entrada nunca se quedaba quitada en teléfonos con animaciones reducidas; ahora se oculta sola (y se quita a los 2.6 s o al tocar).

### 27/11/2026 (noche, 12)
- Animaciones nuevas (solo transform y opacidad, ligeras): cortina de entrada con el escudo, pelota que rueda con el scroll, segunda cinta en sentido contrario, paralaje de la portada, cursor con estela y botones magnéticos (solo con ratón).

### 27/11/2026 (noche, 11)
- Modo ligero en iPhone/iPad: sin manchas borrosas, sin desenfoques, sin efecto líquido del título ni 3D en la lista; el visor conserva el 3D y el giro. Evita que Safari se quede sin memoria y recargue.

### 27/11/2026 (noche, 10)
- Cierre de la página: escudo del club, botón a Instagram, «Volver arriba» y pie más cuidado.

### 27/11/2026 (noche, 9)
- Estabilidad en iPhone: fotos de acción reducidas a 720 px (antes 1440, se cerraba la página por memoria), sin filtro SVG en los trazos, reverso sin foto, sin confeti en teléfono y solo se mueve sola la tarjeta más cercana al centro.
- Sin choque entre dedo y giroscopio: mientras tocas, el movimiento automático se pausa; el giro de tarjeta ya no se interrumpe cada fotograma.

### 27/11/2026 (noche, 8)
- Más fluido: menos trabajo por fotograma (las tarjetas de la lista se mueven a mitad de ritmo, el visor abierto anima solo su tarjeta, efecto líquido pausado fuera de pantalla y más ligero).
- Al tocar la tarjeta abierta ahora gira con animación (se agranda, da la vuelta con rebote y un destello).

### 27/11/2026 (noche, 7)
- Colores: quitado el naranja; todo en turquesa, negro y hielo.

### 27/11/2026 (noche, 6)
- Portada: «CAPITALINAS» con efecto líquido tipo symbiote siempre activo (suave, se lee). El 3D automático y el giroscopio ya no se apagan con «reducir animaciones» del teléfono.

### 27/11/2026 (noche, 5)
- Cinta de nombres nueva: grande, continua (sin saltos) y sigue en movimiento aunque el teléfono tenga animaciones reducidas.

### 27/11/2026 (noche, 4)
- 3D de verdad: la tarjeta ahora tiene perspectiva propia y cada capa (fondo, foto, logo, nombre, apellido y número) está a distinta profundidad, así se separan al mover el puntero o el celular.
- Tipografía nueva: titulares Barlow Condensed cursiva y texto Instrument Sans; acento naranja balón.

### 27/11/2026 (noche, 3)
- Tarjetas de líderes: la foto ahora es un fondo suave a la derecha y el texto no se monta encima.

### 27/11/2026 (noche, 2)
- Sin emojis ni símbolos de texto: flechas, cerrar y estrellas ahora son SVG.

### 27/11/2026 (noche) · Más animaciones y fotos más nítidas
- Fotos sin filtros ni máscaras que las suavizaban (más nítidas; el tamaño original de las fotos sigue limitando).
- Título animado por palabras, luz que sigue al puntero, tarjetas que entran en 3D y flotan, brillo que cruza al pasar el mouse, confeti al abrir una tarjeta.

### 27/11/2026 (tarde) · Fotos completas y 3D más fuerte
- Los recortes se veían mal: ahora las fotos de acción se encuadran completas en la tarjeta (con degradado), sin recorte automático.
- 3D más marcado: inclinación hasta ±30°, respuesta inmediata, el puntero mueve la portada y el visor desde cualquier parte; el giroscopio mueve todas las tarjetas (en iPhone pide permiso al primer toque).

### 27/11/2026 · Tarjetas estilo póster con efecto 3D
- Tarjetas rediseñadas como el póster del club: jugadora recortada, copia en gris al fondo, trazos turquesa, nombre en cursiva, apellido metálico y número con extrusión 3D, logo real (`assets/logo.png`).
- Efecto 3D por capas (paralaje): al mover el mouse o el dedo cada capa se desplaza distinto; en teléfono también responde al giroscopio y la portada/visor se mueven solos.
- Corregido el brillo que blanqueaba la tarjeta en el visor (ahora mezcla suave `soft-light`).
- Fotos de acción de Camila, Emily, Fiorella, Fátima, Iris y Valeria; las demás recortadas de la foto del equipo (`assets/fotos/`).
- Camila marcada como «Capitana» (según el póster del club). Pendiente: confirmar roles de las demás y posiciones; fotos originales de Daniela, Kenia y Melody.

### 26/11/2026 (noche) · Rediseño tipo Apple, fotos y tarjetas Upper Deck
- Diseño más limpio (vidrio esmerilado, tipografía grande, revelado al hacer scroll, manchas animadas, cinta de nombres, números que cuentan, tarjetas de líderes).
- Tarjetas con marco blanco, barra lateral «CAPITALINAS» y barra de nombre; inclinación 3D con brillo (ratón y dedo), brillo ligado al scroll y visor a pantalla completa (voltear, flechas, deslizar).
- Botón symbiote de 67 (`assets/js/symbiote.js`) ahora también en pantallas táctiles: la mancha merodea sola y persigue el dedo.
- Fotos recortadas de las capturas de FESABAL en `assets/fotos/` (7 de 9; faltan Emily y Kenia, que no tienen foto en FESABAL).
- Pendiente: fotos de mayor calidad (las actuales son pequeñas) y posiciones.

### 26/11/2026 · Primera versión
- Estructura inicial: `index.html`, `assets/css/style.css`, `assets/js/app.js`, `assets/js/jugadoras.js`.
- Pendiente: roster real, estadísticas oficiales de FESABAL, fotos y frases.

## Derechos de autor
© 2026 chuzin29. Todos los derechos reservados (ver `LICENSE`). Aparece en el pie de la página y en las etiquetas meta. No quitarlo ni cambiarlo.
- Compartir en historias: botón en el perfil de cada jugador/a que crea una imagen 1080×1920 de su tarjeta (`assets/js/historia.js`) y abre el menú de compartir del celular. Instagram no deja agregar el enlace desde una web: queda copiado y se pega con el sticker «Enlace».
- Panel de admin en `/admin` con inicio de sesión de Google; guarda en GitHub (ver «Panel de admin»). Faltan configurar las variables en Vercel.
- Botón «Donaciones» en el inicio (`assets/js/apoyo.js`): enlace de pago de Niu y pasos para registrarse con el código de referido.

- Jugadora de la semana 7: Camila #4 (Ef 21) vs On Fire 16F, 62-9. Estadisticas del juego 7 sumadas al acumulado (TL% estimado con fracciones minimas; verificar en FESABAL).

- Compartir en historias: si la jugadora fue MVP, ofrece elegir tarjeta MVP (linea del juego) o tarjeta normal.

- Triplete galactico: la seccion de MVP muestra siempre el top 3 del podio (1.o MVP al centro). Para ver puntos/rebotes/asistencias/robadas de la 2.a y 3.a, agrega `linea: { pts, reb, ast, rec }` a sus entradas del podio.

- Podio en historias: boton «Compartir podio» en la seccion MVP (y opcion en el perfil de la MVP) que crea una imagen 1080×1920 con las 3 primeras del podio (1.a al centro) y el marcador del juego (`assets/js/historia.js`). En `marcador` va primero el de Capitalinas.
- Historias: en vez de «Mira mi tarjeta» sale el enlace de la pagina; adornos (lema, estrellas, balones y datos del partido en el podio).
- Corona de MVP nueva (4 picos con bolitas sobre un balon), en la pagina y en las historias.

- Perfil: seccion "Su juego se parece al de..." (WNBA y NBA) por estilo con promedios aproximados (assets/js/parecido.js). Solo en Capitalinas por ahora; copiar a las otras si gusta.

- Perfil: seccion "Su juego se parece al de..." (parecido.js). En Fusalmo 14M solo jugadores NBA. Sin fotos de profesionales (no se descargan fotos de figuras publicas): iniciales sobre un balon.

- Nueva seccion "Arma tu quinteto" (assets/js/quinteto.js): elige 5 jugadoras en la cancha, potencial % del maximo, mejor quinteto/al azar y enlace compartible (#quinteto=4-7-10-11-77). Solo Capitalinas por ahora.

- Nueva seccion "Duos" (assets/js/duos.js): top 3 duplas con mas quimica (complemento de estadisticas + eficiencia + +/-) y selector de cualquier dupla. Estimado con stats individuales (FESABAL no da minutos juntas). Solo Capitalinas.

- Duos: ahora incluye tapones y "mejor duo por categoria" (anotacion, rebotes, pase, defensa). Fusalmo usa jugadores/jugadoras segun el equipo.

- Juego 8 (Capitalinas 48-57 Masferrer 16F): estadisticas sumadas, MVP Camila (Ef 16). TL% estimado. La columna PER de FESABAL son juegos perdidos: ahora se muestra como "Juegos perdidos".

- Capa de pulido (assets/css/wow.css + assets/js/wow.js): portada con abanico de cartas que rotan, cartas raras con brillo y etiqueta MVP, rail de secciones, menu con enlace activo. Solo Capitalinas por ahora; copiar a Salvadoreñas y Fusalmo si gusta.
- Portada tipo baraja (la carta de adelante pasa al fondo), entrada más rápida, brillo de las cartas raras suave y la historia ahora indica el puesto en el equipo y a quién se parece su juego.
- Agregados los juegos 1 al 5 (MVP y podio de cada uno). En el juego 5 hubo empate de eficiencia (28) entre Fátima y Fiorella; MVP Fátima por más puntos.
- Nueva sección 'Las MVP de la temporada' (podio de 5) y 'Arma tu quinteto' disponible en las tres páginas.
- MVP de la temporada rediseñada: nota de impacto (eficiencia, aporte al equipo y reconocimientos), razones, barras de aporte y juego a juego.
- Compartir como MVP de la temporada (botón en la sección y opción al compartir tarjeta) e imágenes para historias con números y apellidos cromados.
- Calendario con próximo juego, cuenta regresiva, récord y resultados.
- Nuevos: comparador frente a frente (gráfica de radar) y logros en el perfil de cada jugador.
- Juego 9 (Capitalinas 41-49 Gorillaz, 12 dic): MVP Fátima #11 (Ef 18); estadísticas, frases y calendario actualizados.
- Juego 8 vs Masferrer contado como victoria por default (rival sin las 8 jugadoras mínimas); récord y racha corregidos.
