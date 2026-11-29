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
  { nombre: "Camila", apellido: "Espinoza", numero: 4, posicion: "Jugadora", ext: { mpj: "31:51", ast: 24, reb: 23, rec: 20, blq: 1, tri: 0, ef: 62, pm: 168, per: 1 }, foto: "assets/fotos/camila-espinoza-cut.png", accion: "assets/fotos/camila-espinoza-accion.jpg", modo: "foto", rol: "Capitana",
    frase: "Líder en asistencias del equipo: 4 por juego. Siempre ve a sus compañeras.",
    stats: { pj: 6, pts: 53, ppp: 8.83, rpp: 3.83, app: 4, rop: 3.33, tl: 41.18 } },
  { nombre: "Daniela", apellido: "Campos", numero: 23, posicion: "Jugadora", ext: { mpj: "22:32", ast: 12, reb: 8, rec: 11, blq: 2, tri: 1, ef: 25, pm: 115, per: 1 }, foto: "assets/fotos/daniela-campos.png", accion: "assets/fotos/daniela-campos-accion.jpg", modo: "foto",
    frase: "Su entrega en cada juego se siente en toda la cancha.",
    stats: { pj: 6, pts: 30, ppp: 5, rpp: 1.33, app: 2, rop: 1.83, tl: 25 } },
  { nombre: "Emily", apellido: "Mata", numero: 2, posicion: "Jugadora", ext: { mpj: "16:39", ast: 4, reb: 4, rec: 4, blq: 0, tri: 0, ef: 11, pm: 72, per: 1 }, foto: "assets/fotos/emily-mata-cut.png", accion: "assets/fotos/emily-mata-accion.jpg", modo: "foto",
    frase: "100% en tiros libres este Clausura. Pura puntería.",
    stats: { pj: 6, pts: 14, ppp: 2.33, rpp: 0.67, app: 0.67, rop: 0.67, tl: 100 } },
  { nombre: "Fátima", apellido: "Martínez", numero: 11, posicion: "Jugadora", ext: { mpj: "30:34", ast: 8, reb: 21, rec: 15, blq: 1, tri: 0, ef: 65, pm: 170, per: 0 }, foto: "assets/fotos/fatima-martinez.png", accion: "assets/fotos/fatima-martinez-accion.jpg", modo: "foto",
    frase: "Más de 10 puntos por juego. ¡Qué manera de anotar!",
    stats: { pj: 5, pts: 51, ppp: 10.2, rpp: 4.2, app: 1.6, rop: 3, tl: 62.5 } },
  { nombre: "Fiorella", apellido: "Paredes", numero: 77, posicion: "Jugadora", ext: { mpj: "29:15", ast: 23, reb: 26, rec: 23, blq: 0, tri: 1, ef: 95, pm: 133, per: 1 }, foto: "assets/fotos/fiorella-paredes-cut.png", accion: "assets/fotos/fiorella-paredes-accion.jpg", modo: "foto",
    frase: "Máxima anotadora del equipo: 10.67 puntos por juego.",
    stats: { pj: 6, pts: 64, ppp: 10.67, rpp: 4.33, app: 3.83, rop: 3.83, tl: 37.5 } },
  { nombre: "Iris", apellido: "Morán", numero: 30, posicion: "Jugadora", ext: { mpj: "15:44", ast: 4, reb: 19, rec: 3, blq: 1, tri: 0, ef: 40, pm: 103, per: 1 }, foto: "assets/fotos/iris-moran-cut.png", accion: "assets/fotos/iris-moran-accion.jpg", modo: "foto",
    frase: "100% en tiros libres y 3.17 rebotes por juego. ¡Pura garra!",
    stats: { pj: 6, pts: 30, ppp: 5, rpp: 3.17, app: 0.67, rop: 0.5, tl: 100 } },
  { nombre: "Kenia", apellido: "Coreas", numero: 34, posicion: "Jugadora", ext: { mpj: "10:40", ast: 0, reb: 8, rec: 0, blq: 0, tri: 0, ef: -1, pm: 30, per: 1 }, foto: "assets/fotos/kenia-coreas.png",
    frase: "Cada juego es un paso más. Su camino apenas empieza.",
    stats: { pj: 6, pts: 5, ppp: 0.83, rpp: 1.33, app: 0, rop: 0, tl: 16.67 } },
  { nombre: "Melody", apellido: "Vanegas", numero: 7, posicion: "Jugadora", ext: { mpj: "20:45", ast: 4, reb: 36, rec: 10, blq: 1, tri: 0, ef: 69, pm: 126, per: 1 }, foto: "assets/fotos/melody-vanegas.png", accion: "assets/fotos/melody-vanegas-accion.jpg", modo: "foto",
    frase: "Reina de los rebotes: 6 por juego.",
    stats: { pj: 6, pts: 49, ppp: 8.17, rpp: 6, app: 0.67, rop: 1.67, tl: 37.5 } },
  { nombre: "Valeria", apellido: "Pérez", numero: 10, posicion: "Jugadora", ext: { mpj: "27:09", ast: 7, reb: 21, rec: 21, blq: 0, tri: 1, ef: 32, pm: 133, per: 1 }, foto: "assets/fotos/valeria-perez-cut.png", accion: "assets/fotos/valeria-perez-accion.jpg", modo: "foto",
    frase: "3.5 robadas por juego: nada se le escapa.",
    stats: { pj: 6, pts: 22, ppp: 3.67, rpp: 3.5, app: 1.17, rop: 3.5, tl: 42.86 } }
];

/* Jugadora de la semana (MVP del juego). Regla: mayor eficiencia (Ef) del juego; desempata más puntos. */
window.SEMANAS = [
  { juego: 6, mvp: 30, rival: "Fusalmo 16F", marcador: "29 - 20", linea: { pts: 8, reb: 2, ast: 0, rec: 0, ef: 10 }, podio: [{ num: 30, ef: 10 }, { num: 4, ef: 9 }, { num: 7, ef: 7 }] },
  { juego: 7, mvp: 4, rival: "On Fire 16F", marcador: "62 - 9", linea: { pts: 13, reb: 7, ast: 2, rec: 5, ef: 21 }, podio: [{ num: 4, ef: 21 }, { num: 77, ef: 17 }, { num: 11, ef: 16 }] }
];
