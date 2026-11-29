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
  { nombre: "Camila", apellido: "Espinoza", numero: 4, posicion: "Jugadora", ext: { mpj: "31:41", ast: 26, reb: 30, rec: 25, blq: 1, tri: 0, ef: 83, pm: 212, per: 1 }, foto: "assets/fotos/camila-espinoza-cut.png", accion: "assets/fotos/camila-espinoza-accion.jpg", modo: "foto", rol: "Capitana",
    frase: "Líder en asistencias del equipo: 3.71 por juego. Siempre ve a sus compañeras.",
    stats: { pj: 7, pts: 66, ppp: 9.43, rpp: 4.29, app: 3.71, rop: 3.57, tl: 47.62 } },
  { nombre: "Daniela", apellido: "Campos", numero: 23, posicion: "Jugadora", ext: { mpj: "23:08", ast: 14, reb: 8, rec: 15, blq: 2, tri: 2, ef: 37, pm: 147, per: 1 }, foto: "assets/fotos/daniela-campos.png", accion: "assets/fotos/daniela-campos-accion.jpg", modo: "foto",
    frase: "Su entrega en cada juego se siente en toda la cancha.",
    stats: { pj: 7, pts: 45, ppp: 6.43, rpp: 1.14, app: 2, rop: 2.14, tl: 16.67 } },
  { nombre: "Emily", apellido: "Mata", numero: 2, posicion: "Jugadora", ext: { mpj: "16:32", ast: 5, reb: 6, rec: 5, blq: 0, tri: 0, ef: 15, pm: 93, per: 1 }, foto: "assets/fotos/emily-mata-cut.png", accion: "assets/fotos/emily-mata-accion.jpg", modo: "foto",
    frase: "100% en tiros libres este Clausura. Pura puntería.",
    stats: { pj: 7, pts: 16, ppp: 2.29, rpp: 0.86, app: 0.71, rop: 0.71, tl: 100 } },
  { nombre: "Fátima", apellido: "Martínez", numero: 11, posicion: "Jugadora", ext: { mpj: "29:59", ast: 10, reb: 27, rec: 20, blq: 1, tri: 0, ef: 81, pm: 207, per: 0 }, foto: "assets/fotos/fatima-martinez.png", accion: "assets/fotos/fatima-martinez-accion.jpg", modo: "foto",
    frase: "Promedia 9.5 puntos y 4.5 rebotes por juego. Siempre presente.",
    stats: { pj: 6, pts: 57, ppp: 9.5, rpp: 4.5, app: 1.67, rop: 3.33, tl: 62.5 } },
  { nombre: "Fiorella", apellido: "Paredes", numero: 77, posicion: "Jugadora", ext: { mpj: "28:25", ast: 24, reb: 31, rec: 25, blq: 0, tri: 1, ef: 112, pm: 158, per: 1 }, foto: "assets/fotos/fiorella-paredes-cut.png", accion: "assets/fotos/fiorella-paredes-accion.jpg", modo: "foto",
    frase: "Máxima anotadora del equipo: 11.14 puntos por juego.",
    stats: { pj: 7, pts: 78, ppp: 11.14, rpp: 4.43, app: 3.43, rop: 3.57, tl: 50 } },
  { nombre: "Iris", apellido: "Morán", numero: 30, posicion: "Jugadora", ext: { mpj: "15:50", ast: 4, reb: 20, rec: 4, blq: 2, tri: 0, ef: 41, pm: 128, per: 1 }, foto: "assets/fotos/iris-moran-cut.png", accion: "assets/fotos/iris-moran-accion.jpg", modo: "foto",
    frase: "Pura garra: 2.86 rebotes por juego.",
    stats: { pj: 7, pts: 34, ppp: 4.86, rpp: 2.86, app: 0.57, rop: 0.57, tl: 33.33 } },
  { nombre: "Kenia", apellido: "Coreas", numero: 34, posicion: "Jugadora", ext: { mpj: "10:58", ast: 0, reb: 10, rec: 0, blq: 0, tri: 0, ef: 1, pm: 50, per: 1 }, foto: "assets/fotos/kenia-coreas.png",
    frase: "Cada juego es un paso más. Su camino apenas empieza.",
    stats: { pj: 7, pts: 7, ppp: 1, rpp: 1.43, app: 0, rop: 0, tl: 16.67 } },
  { nombre: "Melody", apellido: "Vanegas", numero: 7, posicion: "Jugadora", ext: { mpj: "20:07", ast: 6, reb: 39, rec: 14, blq: 2, tri: 0, ef: 77, pm: 146, per: 1 }, foto: "assets/fotos/melody-vanegas.png", accion: "assets/fotos/melody-vanegas-accion.jpg", modo: "foto",
    frase: "Reina de los rebotes: 5.57 por juego.",
    stats: { pj: 7, pts: 55, ppp: 7.86, rpp: 5.57, app: 0.86, rop: 2, tl: 30 } },
  { nombre: "Valeria", apellido: "Pérez", numero: 10, posicion: "Jugadora", ext: { mpj: "27:41", ast: 11, reb: 24, rec: 29, blq: 1, tri: 1, ef: 43, pm: 174, per: 1 }, foto: "assets/fotos/valeria-perez-cut.png", accion: "assets/fotos/valeria-perez-accion.jpg", modo: "foto",
    frase: "4.14 robadas por juego: nada se le escapa.",
    stats: { pj: 7, pts: 22, ppp: 3.14, rpp: 3.43, app: 1.57, rop: 4.14, tl: 42.86 } }
];

/* Jugadora de la semana (MVP del juego). Regla: mayor eficiencia (Ef) del juego; desempata más puntos. */
window.SEMANAS = [
  { juego: 6, mvp: 30, rival: "Fusalmo 16F", marcador: "29 - 20", linea: { pts: 8, reb: 2, ast: 0, rec: 0, ef: 10 }, podio: [{ num: 30, ef: 10 }, { num: 4, ef: 9 }, { num: 7, ef: 7 }] },
  { juego: 7, mvp: 4, rival: "On Fire 16F", marcador: "62 - 9", linea: { pts: 13, reb: 7, ast: 2, rec: 5, ef: 21 }, podio: [{ num: 4, ef: 21 }, { num: 77, ef: 17, linea: { pts: 14, reb: 5, ast: 1, rec: 2 } }, { num: 11, ef: 16, linea: { pts: 6, reb: 6, ast: 2, rec: 5 } }] }
];
