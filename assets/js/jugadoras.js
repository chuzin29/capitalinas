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
  { nombre: "Camila", apellido: "Espinoza", numero: 4, posicion: "Jugadora", ext: { mpj: "32:51", ast: 34, reb: 44, rec: 33, blq: 1, tri: 1, ef: 113, pm: 199, per: 2 }, foto: "assets/fotos/camila-espinoza-cut.png", accion: "assets/fotos/camila-espinoza-accion.jpg", modo: "foto", rol: "Capitana",
    frase: "Máxima anotadora del equipo: 10.33 puntos y 3.78 asistencias por juego.",
    stats: { pj: 9, pts: 93, ppp: 10.33, rpp: 4.89, app: 3.78, rop: 3.67, tl: 55.56 } },
  { nombre: "Daniela", apellido: "Campos", numero: 23, posicion: "Jugadora", ext: { mpj: "25:33", ast: 19, reb: 11, rec: 18, blq: 5, tri: 2, ef: 33, pm: 128, per: 2 }, foto: "assets/fotos/daniela-campos.png", accion: "assets/fotos/daniela-campos-accion.jpg", modo: "foto",
    frase: "Su entrega en cada juego se siente en toda la cancha.",
    stats: { pj: 9, pts: 49, ppp: 5.44, rpp: 1.22, app: 2.11, rop: 2.0, tl: 25 } },
  { nombre: "Emily", apellido: "Mata", numero: 2, posicion: "Jugadora", ext: { mpj: "14:38", ast: 5, reb: 6, rec: 5, blq: 0, tri: 0, ef: 15, pm: 93, per: 1 }, foto: "assets/fotos/emily-mata-cut.png", accion: "assets/fotos/emily-mata-accion.jpg", modo: "foto",
    frase: "100% en tiros libres este Clausura. Pura puntería.",
    stats: { pj: 8, pts: 16, ppp: 2.0, rpp: 0.75, app: 0.63, rop: 0.63, tl: 100 } },
  { nombre: "Fátima", apellido: "Martínez", numero: 11, posicion: "Jugadora", ext: { mpj: "32:29", ast: 14, reb: 35, rec: 25, blq: 3, tri: 1, ef: 111, pm: 190, per: 1 }, foto: "assets/fotos/fatima-martinez.png", accion: "assets/fotos/fatima-martinez-accion.jpg", modo: "foto",
    frase: "Promedia 10 puntos y 4.38 rebotes por juego. Siempre presente.",
    stats: { pj: 8, pts: 80, ppp: 10.0, rpp: 4.38, app: 1.75, rop: 3.13, tl: 70 } },
  { nombre: "Fiorella", apellido: "Paredes", numero: 77, posicion: "Jugadora", ext: { mpj: "29:54", ast: 28, reb: 34, rec: 28, blq: 2, tri: 1, ef: 119, pm: 146, per: 2 }, foto: "assets/fotos/fiorella-paredes-cut.png", accion: "assets/fotos/fiorella-paredes-accion.jpg", modo: "foto",
    frase: "10 puntos por juego. Siempre lista para anotar.",
    stats: { pj: 9, pts: 90, ppp: 10.0, rpp: 3.78, app: 3.11, rop: 3.11, tl: 50 } },
  { nombre: "Iris", apellido: "Morán", numero: 30, posicion: "Jugadora", ext: { mpj: "16:09", ast: 6, reb: 26, rec: 5, blq: 2, tri: 0, ef: 51, pm: 115, per: 2 }, foto: "assets/fotos/iris-moran-cut.png", accion: "assets/fotos/iris-moran-accion.jpg", modo: "foto",
    frase: "Pura garra: 2.89 rebotes por juego.",
    stats: { pj: 9, pts: 43, ppp: 4.78, rpp: 2.89, app: 0.67, rop: 0.56, tl: 40 } },
  { nombre: "Kenia", apellido: "Coreas", numero: 34, posicion: "Jugadora", ext: { mpj: "09:18", ast: 1, reb: 11, rec: 1, blq: 0, tri: 0, ef: 4, pm: 44, per: 2 }, foto: "assets/fotos/kenia-coreas.png",
    frase: "Cada juego es un paso más. Su camino apenas empieza.",
    stats: { pj: 9, pts: 7, ppp: 0.78, rpp: 1.22, app: 0.11, rop: 0.11, tl: 16.67 } },
  { nombre: "Melody", apellido: "Vanegas", numero: 7, posicion: "Jugadora", ext: { mpj: "20:20", ast: 8, reb: 49, rec: 16, blq: 4, tri: 0, ef: 88, pm: 142, per: 2 }, foto: "assets/fotos/melody-vanegas.png", accion: "assets/fotos/melody-vanegas-accion.jpg", modo: "foto",
    frase: "Reina de los rebotes: 5.44 por juego.",
    stats: { pj: 9, pts: 67, ppp: 7.44, rpp: 5.44, app: 0.89, rop: 1.78, tl: 30.77 } },
  { nombre: "Valeria", apellido: "Pérez", numero: 10, posicion: "Jugadora", ext: { mpj: "24:07", ast: 12, reb: 24, rec: 29, blq: 1, tri: 1, ef: 45, pm: 173, per: 2 }, foto: "assets/fotos/valeria-perez-cut.png", accion: "assets/fotos/valeria-perez-accion.jpg", modo: "foto",
    frase: "3.22 robadas por juego: nada se le escapa.",
    stats: { pj: 9, pts: 24, ppp: 2.67, rpp: 2.67, app: 1.33, rop: 3.22, tl: 42.86 } }
];

/* Jugadora de la semana (MVP del juego). Regla: mayor eficiencia (Ef) del juego; desempata más puntos. */
window.SEMANAS = [
  { juego: 1, mvp: 11, rival: "Santanecos 16F", marcador: "67 - 14", linea: { pts: 14, reb: 7, ast: 3, rec: 5, ef: 22 }, podio: [{ num: 11, ef: 22 }, { num: 77, ef: 17, linea: { pts: 14, reb: 3, ast: 3, rec: 5 } }, { num: 4, ef: 15, linea: { pts: 6, reb: 3, ast: 4, rec: 7 } }] },
  { juego: 2, mvp: 77, rival: "Col. San Fco de Asís 16F", marcador: "56 - 13", linea: { pts: 13, reb: 2, ast: 5, rec: 6, ef: 19 }, podio: [{ num: 77, ef: 19 }, { num: 23, ef: 13, linea: { pts: 11, reb: 2, ast: 1, rec: 3 } }, { num: 11, ef: 9, linea: { pts: 8, reb: 7, ast: 0, rec: 1 } }] },
  { juego: 3, mvp: 7, rival: "Sivar Sports Academy 16F", marcador: "26 - 27", linea: { pts: 8, reb: 9, ast: 0, rec: 1, ef: 13 }, podio: [{ num: 7, ef: 13 }, { num: 77, ef: 7, linea: { pts: 6, reb: 8, ast: 1, rec: 1 } }, { num: 30, ef: 3, linea: { pts: 2, reb: 3, ast: 1, rec: 0 } }] },
  { juego: 4, mvp: 77, rival: "Santa Tecla Imdels 16F", marcador: "57 - 22", linea: { pts: 10, reb: 5, ast: 5, rec: 3, ef: 20 }, podio: [{ num: 77, ef: 20 }, { num: 7, ef: 14, linea: { pts: 11, reb: 2, ast: 0, rec: 4 } }, { num: 30, ef: 12, linea: { pts: 6, reb: 4, ast: 2, rec: 1 } }] },
  { juego: 5, mvp: 11, rival: "Caps 16F", marcador: "87 - 16", linea: { pts: 18, reb: 2, ast: 3, rec: 7, ef: 28 }, podio: [{ num: 11, ef: 28 }, { num: 77, ef: 28, linea: { pts: 17, reb: 2, ast: 8, rec: 5 } }, { num: 4, ef: 27, linea: { pts: 18, reb: 4, ast: 7, rec: 6 } }] },
  { juego: 6, mvp: 30, rival: "Fusalmo 16F", marcador: "29 - 20", linea: { pts: 8, reb: 2, ast: 0, rec: 0, ef: 10 }, podio: [{ num: 30, ef: 10 }, { num: 4, ef: 9 }, { num: 7, ef: 7 }] },
  { juego: 7, mvp: 4, rival: "On Fire 16F", marcador: "62 - 9", linea: { pts: 13, reb: 7, ast: 2, rec: 5, ef: 21 }, podio: [{ num: 4, ef: 21 }, { num: 77, ef: 17, linea: { pts: 14, reb: 5, ast: 1, rec: 2 } }, { num: 11, ef: 16, linea: { pts: 6, reb: 6, ast: 2, rec: 5 } }] },
  { juego: 8, mvp: 4, rival: "Masferrer 16F", marcador: "48 - 57", linea: { pts: 14, reb: 6, ast: 5, rec: 4, ef: 16 }, podio: [{ num: 4, ef: 16 }, { num: 11, ef: 12, linea: { pts: 10, reb: 3, ast: 3, rec: 3 } }, { num: 30, ef: 8, linea: { pts: 7, reb: 2, ast: 1, rec: 1 } }] },
  { juego: 9, mvp: 11, rival: "Gorillaz 16F", marcador: "41 - 49", linea: { pts: 13, reb: 5, ast: 1, rec: 2, ef: 18 }, podio: [{ num: 11, ef: 18 }, { num: 4, ef: 14, linea: { pts: 13, reb: 8, ast: 3, rec: 4 } }, { num: 7, ef: 9, linea: { pts: 7, reb: 5, ast: 1, rec: 1 } }] }
];

/* Calendario del Clausura. Los puntos van siempre "nosotras primero". */
window.CALENDARIO = [
  { juego: 1, fecha: "2026-10-10", rival: "Santanecos", a: 67, b: 14, local: true },
  { juego: 2, fecha: "2026-10-17", rival: "Col. San Fco de Asís", a: 56, b: 13 },
  { juego: 3, fecha: "2026-10-25", rival: "Sivar Sports Academy", a: 26, b: 27 },
  { juego: 4, fecha: "2026-11-07", rival: "Santa Tecla Imdels", a: 57, b: 22, local: true },
  { juego: 5, fecha: "2026-11-15", rival: "Caps", a: 87, b: 16 },
  { juego: 6, fecha: "2026-11-22", rival: "Fusalmo", a: 29, b: 20, local: true },
  { juego: 7, fecha: "2026-11-29", rival: "On Fire", a: 62, b: 9, local: true },
  { juego: 8, fecha: "2026-12-06", rival: "Masferrer", a: 48, b: 57, def: true, local: true },
  { juego: 9, fecha: "2026-12-12", rival: "Gorillaz", a: 41, b: 49, local: true }
];
