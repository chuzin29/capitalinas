# Capitalinas BC · U16 Femenino

Página con tarjetas tipo NBA para las jugadoras de Capitalinas BC (Liga de Desarrollo de FESABAL). HTML, CSS y JS sin dependencias; diseño basado en el proyecto [67](https://github.com/chuzin29/67) con los colores del club.

## Cómo llenar las tarjetas

Edita solo `assets/js/jugadoras.js`: nombre, número, posición, frase, estadísticas (PJ, PPP, RPP, APP, ROP, TL%) y `foto` (imagen en `assets/fotos/`). Lo que quede en `null` se muestra como «—». Los nombres son del roster de FESABAL; estadísticas del LDU16F Clausura 2026 de FESABAL. Faltan posiciones y fotos.

Fotos: PNG con fondo transparente en `assets/fotos/`. Usa solo imágenes con permiso de la jugadora y de sus padres o tutoras.

## Probar en local

```
python3 -m http.server 8000
```

## Cambios (registro)

### 26/11/2026 (noche) · Rediseño tipo Apple, fotos y tarjetas Upper Deck (Brandon, con Claude)
- Diseño más limpio (vidrio esmerilado, tipografía grande, revelado al hacer scroll, manchas animadas, cinta de nombres, números que cuentan, tarjetas de líderes).
- Tarjetas con marco blanco, barra lateral «CAPITALINAS» y barra de nombre; inclinación 3D con brillo (ratón y dedo), brillo ligado al scroll y visor a pantalla completa (voltear, flechas, deslizar).
- Botón symbiote de 67 (`assets/js/symbiote.js`) ahora también en pantallas táctiles: la mancha merodea sola y persigue el dedo.
- Fotos recortadas de las capturas de FESABAL en `assets/fotos/` (7 de 9; faltan Emily y Kenia, que no tienen foto en FESABAL).
- Pendiente: fotos de mayor calidad (las actuales son pequeñas) y posiciones.

### 26/11/2026 · Primera versión (Brandon, con Claude)
- Estructura inicial: `index.html`, `assets/css/style.css`, `assets/js/app.js`, `assets/js/jugadoras.js`.
- Pendiente: roster real, estadísticas oficiales de FESABAL, fotos y frases.
