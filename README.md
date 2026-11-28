# Capitalinas BC · U16 Femenino

Página con tarjetas tipo NBA para las jugadoras de Capitalinas BC (Liga de Desarrollo de FESABAL). HTML, CSS y JS sin dependencias.

## Cómo llenar las tarjetas

Edita solo `assets/js/jugadoras.js`: nombre, número, posición, frase, estadísticas (PJ, PPP, RPP, APP, ROP, TL%) y `foto` (imagen en `assets/fotos/`). Lo que quede en `null` se muestra como «—». Los nombres son del roster de FESABAL; estadísticas del LDU16F Clausura 2026 de FESABAL. Faltan posiciones y fotos.

Fotos: PNG con fondo transparente en `assets/fotos/`. Usa solo imágenes con permiso de la jugadora y de sus padres o tutoras.

## Probar en local

```
python3 -m http.server 8000
```

## Cambios (registro)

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
