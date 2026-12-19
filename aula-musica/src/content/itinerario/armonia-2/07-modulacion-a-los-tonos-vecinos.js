export default {
  id: 'modulacion-a-los-tonos-vecinos',
  titulo: 'Modular al resto de tonos vecinos',
  resumen: 'Un mismo método para llegar a cualquier tonalidad vecina, en mayor y en menor: buscar la nota que cambia, elegir el pivote y confirmar con una cadencia.',
  minutos: 35,
  bloques: [
    { t: 'p', h: 'La dominante y la relativa mayor son los destinos más visitados, pero cada tonalidad tiene otras cuatro vecinas. No hacen falta reglas nuevas para llegar a ellas. Lo que sirve es un método que funcione siempre.' },
    { t: 'lista', ordenada: true, items: [
      '<strong>Compara</strong> las dos tonalidades: qué notas cambian y cuál es la nueva sensible.',
      '<strong>Elige el pivote</strong>: un acorde sin esas notas, mejor si en la llegada es subdominante ({ii}, {IV}, {iv} o {VI}).',
      '<strong>Presenta la nueva dominante</strong>, con su sensible bien audible.',
      '<strong>Confirma</strong> con una cadencia auténtica, a ser posible precedida de subdominante.',
    ] },
    { t: 'p', h: 'Si no hay un pivote que convenza, queda la vía cromática: una voz sube un semitono y forma la sensible del nuevo tono.' },

    { t: 'h2', h: 'Desde el modo mayor' },
    { t: 'tabla', cabecera: ['Destino', 'Desde Do mayor', 'Notas nuevas', 'Pivotes'], filas: [
      ['{vi}', 'La menor', 'Sol♯', '{vi} es {i}, {ii} es {iv}, {IV} es {VI}'],
      ['{IV}', 'Fa mayor', 'Si♭', '{I} es {V}, {ii} es {vi}, {IV} es {I}'],
      ['{ii}', 'Re menor', 'Do♯ y Si♭', '{ii} es {i}, {IV} es {III}'],
      ['{iii}', 'Mi menor', 'Re♯ y Fa♯', '{I} es {VI}, {vi} es {iv}, {iii} es {i}'],
    ], pie: 'Por orden aproximado de frecuencia. La primera nota nueva es la sensible del destino, salvo en Fa mayor, cuya sensible (Mi) ya estaba.' },

    { t: 'h3', h: 'A la relativa menor' },
    { t: 'p', h: 'Es la vecina sin cambio de armadura: solo aparece la sensible, que es el 5.º grado elevado del tono de partida. {ii} y {IV} son los mejores pivotes, porque ya eran subdominantes y lo siguen siendo.' },
    { t: 'ejemplo', tono: 'G', prog: 'I V65 | I ii=[Em]iv | V7 i', final: 'R', pie: 'De Sol mayor a Mi menor. El Re♯ del soprano confirma el cambio.' },

    { t: 'h3', h: 'A la subdominante' },
    { t: 'p', h: 'Aquí la propia tónica se convierte en dominante: basta con añadirle una séptima menor. Es tan fácil que hay que tener cuidado con el efecto contrario, que suene a un simple {V7/IV}. La cadencia posterior decide.' },
    { t: 'ejemplo', tono: 'D', prog: 'I V7 | I [G]V42 | I6 V7 | I', final: 'R', pie: 'De Re mayor a Sol mayor. El bajo baja de Re a Do natural y anuncia el cambio.' },

    { t: 'h3', h: 'A la supertónica' },
    { t: 'p', h: 'Cambian dos notas, una hacia arriba (la sensible) y otra hacia abajo (el 6.º grado menor). La vía cromática resulta muy directa: en el bajo, la tónica sube un semitono y se transforma en la sensible.' },
    { t: 'ejemplo', tono: 'Bb', prog: 'I V | I [Cm]V65 | i iiø65 | V7 i', final: 'R', pie: 'De Si♭ mayor a Do menor. El bajo sube Si♭, Si natural, Do. Después, {iiø65} aporta el La♭ y confirma el modo menor.' },

    { t: 'h3', h: 'A la mediante' },
    { t: 'p', h: 'Es la menos frecuente y la que más sorprende, porque su sensible (el 2.º grado elevado) queda lejos del tono inicial. Conviene prepararla con calma, por ejemplo con la tónica reinterpretada como {VI}.' },
    { t: 'ejemplo', tono: 'G', prog: 'I V65 | I=[Bm]VI iiø65 | i64 V7 | i', final: 'R', pie: 'De Sol mayor a Si menor. La cuarta y sexta cadencial da tiempo a aceptar el La♯.' },
    { t: 'pregunta', q: {
      enunciado: 'Una pieza en Re mayor empieza a usar La♯ con insistencia y ese La♯ sube siempre a Si. ¿Hacia dónde va?',
      opciones: ['Si menor', 'Mi menor', 'La mayor', 'Sol mayor'],
      correcta: 'Si menor',
      explicacion: 'La♯ es la sensible de Si. Entre las vecinas de Re mayor está Si menor, su relativa, el {vi}.',
    } },

    { t: 'h2', h: 'Desde el modo menor' },
    { t: 'tabla', cabecera: ['Destino', 'Desde La menor', 'Notas nuevas', 'Pivotes'], filas: [
      ['{v}', 'Mi menor', 'Re♯ y Fa♯', '{i} es {iv}, {III} es {VI}'],
      ['{iv}', 'Re menor', 'Do♯ y Si♭', '{iv} es {i}, {VI} es {III}'],
      ['{VI}', 'Fa mayor', 'Si♭', '{VI} es {I}, {iv} es {vi}, {i} es {iii}'],
      ['{VII}', 'Sol mayor', 'Fa♯', '{i} es {ii}, {III} es {IV}'],
    ], pie: 'En los destinos mayores hay que retirar además la sensible de partida, Sol♯.' },
    { t: 'nota', tipo: 'ojo', h: '<p>La vecina del 5.º grado es la dominante <strong>menor</strong>. Desde La menor se modula a Mi menor, no a Mi mayor, que tiene cuatro sostenidos y queda lejos. El acorde {V} es mayor, pero la tonalidad de ese grado es menor.</p>' },

    { t: 'h3', h: 'A la dominante menor' },
    { t: 'p', h: 'La tónica pasa a ser {iv}. En primera inversión, el bajo queda justo un semitono por encima de la nueva dominante, y ese descenso recuerda a una semicadencia.' },
    { t: 'ejemplo', tono: 'Dm', prog: 'i V7 | i i6=[Am]iv6 | V7 i', final: 'R', pie: 'De Re menor a La menor. El bajo baja de Fa a Mi y cae en La.' },

    { t: 'h3', h: 'A la subdominante' },
    { t: 'p', h: 'Igual que en el modo mayor, la tónica se vuelve dominante, pero aquí necesita dos retoques: la tercera sube un semitono y se añade la séptima.' },
    { t: 'ejemplo', tono: 'Em', prog: 'i V7 | i [Am]V7 | i iiø65 | V7 i', final: 'R', pie: 'De Mi menor a La menor. En el soprano, Sol sube a Sol♯ y resuelve en La.' },

    { t: 'h3', h: 'A la submediante' },
    { t: 'p', h: 'La cadencia rota abre la puerta: se llega al {VI} y, en vez de retroceder, se toma como nueva tónica.' },
    { t: 'ejemplo', tono: 'Bm', prog: 'i V7 | VI=[G]I ii65 | V7 I', final: 'R', pie: 'De Si menor a Sol mayor. La♯ desaparece y entra el Do natural.' },

    { t: 'h3', h: 'A la subtónica' },
    { t: 'p', h: 'La tónica menor es {ii} del tono que está un grado más abajo, así que la cadencia {ii}, {V7}, {I} sale sola.' },
    { t: 'ejemplo', tono: 'Cm', prog: 'i V7 | i=[Bb]ii I64 | V7 I', final: 'R', pie: 'De Do menor a Si♭ mayor. El Si natural se convierte en Si♭, la nueva tónica.' },

    { t: 'h2', h: 'Cómo reconocerlas' },
    { t: 'p', h: 'Al analizar, no te fíes de una alteración suelta, que puede ser un adorno o una dominante secundaria. Busca tres indicios juntos: una alteración que se repite, una cadencia y un reposo en la nueva tónica. Los corales de Bach son un buen campo de pruebas, porque cada frase acaba en una cadencia y muchas de ellas están en un tono vecino distinto.' },
    { t: 'practica', gen: 'tonos-vecinos', nivel: 'pivote', n: 5, titulo: 'El acorde pivote, en cualquier dirección' },
    { t: 'nota', tipo: 'resumen', h: '<p>Para cualquier destino: localiza la nueva sensible, entra por un acorde común que sea subdominante en la llegada y confirma con una cadencia. Desde el modo mayor se va a {vi}, {IV}, {ii} y {iii}; desde el menor, a {v}, {iv}, {VI} y {VII}, además de los destinos ya estudiados.</p>' },
  ],
  practica: [
    { gen: 'tonos-vecinos', nivel: 'pivote' },
    { gen: 'tonos-vecinos', nivel: 'vecinas' },
    { gen: 'cadencias', nivel: 'ver' },
    { gen: 'cifrar', nivel: 'voces' },
  ],
}
