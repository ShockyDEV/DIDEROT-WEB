export default {
  id: 'intercambio-modal',
  titulo: 'El intercambio modal',
  resumen: 'El modo mayor toma prestados acordes de su homónimo menor. Qué acordes son, qué color aportan, cómo se conducen sus notas rebajadas y cómo funciona la cadencia ♭VI, ♭VII, I.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Do mayor y Do menor tienen la misma tónica y la misma dominante. Son tonalidades <span class="termino">homónimas</span>, y comparten tanto que una puede usar acordes de la otra sin cambiar de centro. A ese préstamo se le llama <span class="termino">intercambio modal</span>, y a los acordes resultantes, acordes prestados o mixtos.' },
    { t: 'p', h: 'El préstamo más común va del menor al mayor. Las notas que viajan son tres: el 3.er, el 6.º y el 7.º grado rebajados. Ya conoces un caso, la séptima disminuida de sensible, que en modo mayor lleva el 6.º grado del menor.' },
    { t: 'acordes', tono: 'C', acordes: ['i', 'iiø7', 'bIII', 'iv', 'bVI', 'bVII'], pie: 'Acordes prestados en Do mayor. El bemol delante del número indica que la fundamental está rebajada.' },
    { t: 'nota', tipo: 'clave', h: '<p>Un acorde prestado conserva la <strong>función</strong> de aquel al que sustituye. {iv} sigue siendo subdominante y {i} sigue siendo tónica. Lo que cambia es la luz: el mismo camino, pero en sombra.</p>' },

    { t: 'h2', h: 'La subdominante menor' },
    { t: 'p', h: '{iv} y {iiø7} son los préstamos más usados. Los dos contienen el 6.º grado rebajado (La♭ en Do mayor), una nota con una tendencia muy marcada: está a un semitono del 5.º grado y quiere bajar a él. Es una especie de sensible invertida.' },
    { t: 'p', h: 'La forma más expresiva de introducirla es por semitono, desde el 6.º grado natural y en la misma voz.' },
    { t: 'ejemplo', tono: 'C', prog: 'I ii65 | iiø65 V7 | I', pie: 'El soprano baja La, La♭, Sol. Las demás voces esperan quietas en el paso de {ii65} a {iiø65}.' },
    { t: 'p', h: 'El mismo giro transforma la cadencia plagal. Con {IV}, {iv}, {I} el final se vuelve nostálgico, y por eso lo adoptaron los compositores románticos y, después, la canción popular.' },
    { t: 'ejemplo', tono: 'D', prog: 'I IV | iv I', pie: 'Cadencia plagal con la subdominante oscurecida: Si, Si♭, La en el soprano.' },
    { t: 'nota', tipo: 'ojo', h: '<p>No dupliques el 6.º grado rebajado en {iv} ni en {iiø7}: al tener una sola salida, las dos voces bajarían en octavas. En {bVI}, donde es la fundamental, sí se puede duplicar.</p>' },

    { t: 'h2', h: 'La tónica menor' },
    { t: 'p', h: '{i} suele aparecer después de {I}, como una nube que pasa: la tercera baja un semitono y todo lo demás sigue en su sitio. Puede volver enseguida al mayor o abrir la puerta a otros acordes prestados.' },
    { t: 'ejemplo', tono: 'C', prog: 'I i | iv V | I', pie: 'El soprano baja de Mi a Mi♭ sobre la tónica. El final en mayor suena como un regreso de la luz.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>El <em>Cuarteto en Sol mayor</em> D. 887 de Schubert empieza con un acorde de Sol mayor que se convierte en Sol menor. El cambio de modo es la idea de la que parte la obra.</p>' },

    { t: 'h2', h: 'El sexto grado rebajado' },
    { t: 'p', h: '{bVI} es un acorde mayor, pero ajeno a la escala: sorprende sin sonar agrio. Comparte la tónica con {I}, y esa nota común sirve de bisagra. Suele continuar hacia otra subdominante menor, con la que comparte dos notas.' },
    { t: 'ejemplo', tono: 'G', prog: 'I bVI | iiø65 V7 | I', pie: 'En Sol mayor, {bVI} es Mi♭ mayor. El contralto mantiene Sol y el soprano baja de Si a Si♭.' },
    { t: 'p', h: 'Su otro gran papel es la <strong>cadencia rota</strong>. Si tras la dominante se espera {I} y suena {bVI}, la sorpresa es mayor que con {vi}, porque ninguna de las dos alteraciones estaba prevista. Aquí se suele duplicar la tercera del acorde, que es la tónica, para que la sensible pueda subir.' },
    { t: 'ejemplo', tono: 'C', prog: 'I IV | V bVI | iv V7 | I', pie: 'Cadencia rota en {bVI}: la tónica está duplicada, en el soprano y en el tenor. La frase se recupera con {iv} y cierra en mayor.' },
    { t: 'pregunta', q: {
      enunciado: 'En Fa mayor, ¿qué notas forman {bVI}?',
      opciones: ['Re♭, Fa, La♭', 'Re, Fa, La', 'Re♭, Fa, La', 'Si♭, Re♭, Fa'],
      correcta: 'Re♭, Fa, La♭',
      explicacion: 'El 6.º grado de Fa mayor es Re; rebajado, Re♭. Sobre él, una tríada mayor. Es el mismo acorde que el {VI} de Fa menor. El acorde Si♭, Re♭, Fa es {iv}.',
    } },

    { t: 'h2', h: 'El séptimo grado rebajado' },
    { t: 'p', h: '{bVII} renuncia a la sensible, así que no empuja hacia la tónica como una dominante. Por eso es raro en la música clásica y corriente en el rock y el pop, que no siempre quieren esa urgencia. Su giro típico es {I}, {bVII}, {IV}, {I}: una cadena de cuartas en la que {bVII} es la subdominante de la subdominante.' },
    { t: 'ejemplo', tono: 'C', prog: 'I bVII | IV I', pie: 'El Si♭ del soprano baja a La y después a Sol.' },

    { t: 'h3', h: 'La cadencia {bVI}, {bVII}, {I}' },
    { t: 'p', h: 'Dos acordes mayores suben por tonos hasta la tónica, también mayor. No hay dominante, pero el ascenso del bajo, 6.º, 7.º y 8.º grado, resulta tan decidido que funciona como final. Se oye en bandas sonoras, en videojuegos y en muchas canciones.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Son tres tríadas paralelas en estado fundamental: si las voces suben con el bajo, habrá quintas y octavas en cadena. El remedio es el <strong>movimiento contrario</strong>: mientras el bajo sube, las demás bajan.</p>' },
    { t: 'ejemplo', tono: 'A', prog: 'I bVI | bVII I', pie: 'En La mayor: Fa, Sol, La en el bajo, y las tres voces superiores en descenso.' },

    { t: 'h2', h: 'Usarlo con medida' },
    { t: 'p', h: 'Un acorde prestado llama la atención, y su efecto se gasta si se repite. Conviene reservarlo para un lugar con sentido: el final de una frase, la repetición de un pasaje que antes sonó en mayor, una palabra del texto que pida sombra. Como las melodías en modo mayor rara vez contienen los grados rebajados, lo normal es colocarlos en las voces interiores o en el bajo.' },
    { t: 'practica', gen: 'progresiones-oido', nivel: 'mayor', n: 4, titulo: 'Afina el oído con progresiones en mayor' },
    { t: 'nota', tipo: 'resumen', h: '<p>El modo mayor toma del menor homónimo {i}, {iiø7}, {iv}, {bVI} y {bVII}. Conservan su función y cambian el color. El 6.º grado rebajado baja al 5.º, mejor si llega por semitono en la misma voz. {bVI} sirve de cadencia rota, y la sucesión {bVI}, {bVII}, {I} es una cadencia sin dominante.</p>' },
  ],
  practica: [
    { gen: 'progresiones-oido', nivel: 'mayor' },
    { gen: 'progresiones-oido', nivel: 'menor' },
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'errores', nivel: 'paralelas' },
  ],
}
