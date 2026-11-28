/* Datos de las jugadoras. Edita SOLO este archivo.
   Datos de FESABAL, LDU16F Clausura 2026 (PPJ puntos, RPJ rebotes, APJ asistencias, ROB robadas por juego, TL% tiros libres).
   - Deja una estadística en null si aún no la tienes: se mostrará "—".
   - accion: foto de acción (JPG vertical): se usa de fondo en gris. foto: recorte PNG de la jugadora. modo: "foto" usa la foto de acción completa. rol: texto bajo el número (ej. "Capitana").
   - foto: PNG con fondo transparente en assets/fotos/ (ej. "assets/fotos/maria.png"); si no hay, la tarjeta muestra sus iniciales.
   - Usa fotos con permiso de la jugadora y de sus padres o tutoras. */
window.EQUIPO = {
  nombre: "Capitalinas BC",
  lema: "Juventud · Pasión · Talento",
  categoria: "U16 Femenino · Liga de Desarrollo FESABAL",
  instagram: "https://www.instagram.com/capitalinasbc/",
  temporada: "Clausura 2026"
};

window.JUGADORAS = [
  { nombre: "Camila", apellido: "Espinoza", numero: 4, posicion: "Jugadora", foto: "assets/fotos/camila-espinoza-cut.png", accion: "assets/fotos/camila-espinoza-accion.jpg", modo: "foto", rol: "Capitana",
    frase: "Líder en asistencias del equipo: 4 por juego. Siempre ve a sus compañeras.",
    stats: { pj: 6, pts: 53, ppp: 8.83, rpp: 3.83, app: 4, rop: 3.33, tl: 41.18 } },
  { nombre: "Daniela", apellido: "Campos", numero: 23, posicion: "Jugadora", foto: "assets/fotos/daniela-campos.png", accion: "assets/fotos/daniela-campos-accion.jpg", modo: "foto",
    frase: "Su entrega en cada juego se siente en toda la cancha.",
    stats: { pj: 6, pts: 30, ppp: 5, rpp: 1.33, app: 2, rop: 1.83, tl: 25 } },
  { nombre: "Emily", apellido: "Mata", numero: 2, posicion: "Jugadora", foto: "assets/fotos/emily-mata-cut.png", accion: "assets/fotos/emily-mata-accion.jpg", modo: "foto",
    frase: "100% en tiros libres este Clausura. Pura puntería.",
    stats: { pj: 6, pts: 14, ppp: 2.33, rpp: 0.67, app: 0.67, rop: 0.67, tl: 100 } },
  { nombre: "Fátima", apellido: "Martínez", numero: 11, posicion: "Jugadora", foto: "assets/fotos/fatima-martinez.png", accion: "assets/fotos/fatima-martinez-accion.jpg", modo: "foto",
    frase: "Más de 10 puntos por juego. ¡Qué manera de anotar!",
    stats: { pj: 5, pts: 51, ppp: 10.2, rpp: 4.2, app: 1.6, rop: 3, tl: 62.5 } },
  { nombre: "Fiorella", apellido: "Paredes", numero: 77, posicion: "Jugadora", foto: "assets/fotos/fiorella-paredes-cut.png", accion: "assets/fotos/fiorella-paredes-accion.jpg", modo: "foto",
    frase: "Máxima anotadora del equipo: 10.67 puntos por juego.",
    stats: { pj: 6, pts: 64, ppp: 10.67, rpp: 4.33, app: 3.83, rop: 3.83, tl: 37.5 } },
  { nombre: "Iris", apellido: "Morán", numero: 30, posicion: "Jugadora", foto: "assets/fotos/iris-moran-cut.png", accion: "assets/fotos/iris-moran-accion.jpg", modo: "foto",
    frase: "100% en tiros libres y 3.17 rebotes por juego. ¡Pura garra!",
    stats: { pj: 6, pts: 30, ppp: 5, rpp: 3.17, app: 0.67, rop: 0.5, tl: 100 } },
  { nombre: "Kenia", apellido: "Coreas", numero: 34, posicion: "Jugadora", foto: "assets/fotos/kenia-coreas.png",
    frase: "Cada juego es un paso más. Su camino apenas empieza.",
    stats: { pj: 6, pts: 5, ppp: 0.83, rpp: 1.33, app: 0, rop: 0, tl: 16.67 } },
  { nombre: "Melody", apellido: "Vanegas", numero: 7, posicion: "Jugadora", foto: "assets/fotos/melody-vanegas.png", accion: "assets/fotos/melody-vanegas-accion.jpg", modo: "foto",
    frase: "Reina de los rebotes: 6 por juego.",
    stats: { pj: 6, pts: 49, ppp: 8.17, rpp: 6, app: 0.67, rop: 1.67, tl: 37.5 } },
  { nombre: "Valeria", apellido: "Pérez", numero: 10, posicion: "Jugadora", foto: "assets/fotos/valeria-perez-cut.png", accion: "assets/fotos/valeria-perez-accion.jpg", modo: "foto",
    frase: "3.5 robadas por juego: nada se le escapa.",
    stats: { pj: 6, pts: 22, ppp: 3.67, rpp: 3.5, app: 1.17, rop: 3.5, tl: 42.86 } }
];
