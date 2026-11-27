# Capitalinas BC · U16 Femenino

Página con tarjetas tipo NBA para las jugadoras de Capitalinas BC (Liga de Desarrollo de FESABAL). HTML, CSS y JS sin dependencias; diseño basado en el proyecto [67](https://github.com/chuzin29/67) con los colores del club.

## Cómo llenar las tarjetas

Edita solo `assets/js/jugadoras.js`: nombre, número, posición, frase, estadísticas (PJ, PPP, RPP, APP, ROP, TL%) y `foto` (imagen en `assets/fotos/`). Lo que quede en `null` se muestra como «—». Los nombres son del roster de FESABAL; estadísticas del LDU16F Clausura 2026 de FESABAL. Faltan posiciones y fotos.

Fotos: usa solo imágenes con permiso de la jugadora y de sus padres o tutoras.

## Probar en local

```
python3 -m http.server 8000
```

## Cambios (registro)

### 26/11/2026 · Primera versión (Brandon, con Claude)
- Estructura inicial: `index.html`, `assets/css/style.css`, `assets/js/app.js`, `assets/js/jugadoras.js`.
- Pendiente: roster real, estadísticas oficiales de FESABAL, fotos y frases.
