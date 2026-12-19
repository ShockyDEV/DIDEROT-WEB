export default {
  id: 'dominantes-secundarias',
  titulo: 'Tonicalización y dominantes secundarias',
  resumen: 'Cualquier acorde mayor o menor puede tener su propia dominante. Cómo se construyen las dominantes secundarias en los dos modos, cómo se enlazan y qué hacer con sus notas alteradas.',
  minutos: 35,
  bloques: [
    { t: 'p', h: 'La atracción entre dominante y tónica es tan fuerte que se puede trasladar a otros grados. Si antes de un {V} suena un acorde que es su propia dominante, ese {V} se oye por un instante como si fuera una tónica. No se ha cambiado de tonalidad: se ha iluminado uno de sus acordes.' },
    { t: 'definiciones', items: [
      ['Tonicalización', 'Tratar por un momento un grado distinto del {I} como si fuera la tónica, sin abandonar la tonalidad.'],
      ['Dominante secundaria', 'El acorde que lo consigue: la dominante de ese grado. Se cifra con una barra: {V7/V} se lee «quinto del quinto».'],
      ['Sensible secundaria', 'La nota, casi siempre alterada, que está un semitono por debajo de la fundamental tonicalizada.'],
    ] },
    { t: 'nota', tipo: 'clave', h: '<p>Solo se tonicalizan las tríadas <strong>mayores y menores</strong>. Una tríada disminuida no puede hacer de tónica, así que {viio} en mayor y {iio} en menor no tienen dominante secundaria.</p>' },

    { t: 'h2', h: 'En modo mayor' },
    { t: 'p', h: 'Para construir una, busca la quinta superior del acorde de destino y forma sobre ella una séptima de dominante: tríada mayor y séptima menor. Las alteraciones que hagan falta salen solas.' },
    { t: 'tabla', cabecera: ['Acorde', 'En Do mayor', 'Nota ajena a la escala'], filas: [
      ['{V7/V}', 'Re, Fa♯, La, Do', 'Fa♯, el 4.º grado elevado'],
      ['{V7/IV}', 'Do, Mi, Sol, Si♭', 'Si♭, el 7.º grado rebajado'],
      ['{V7/vi}', 'Mi, Sol♯, Si, Re', 'Sol♯, el 5.º grado elevado'],
      ['{V7/ii}', 'La, Do♯, Mi, Sol', 'Do♯, el 1.er grado elevado'],
      ['{V7/iii}', 'Si, Re♯, Fa♯, La', 'Re♯ y Fa♯'],
    ], pie: 'De la más frecuente a la más rara. Solo en {V7/IV} la nota alterada no es la sensible, sino la séptima.' },
    { t: 'ejemplo', tono: 'C', prog: 'I ii6 | V65/V V | I', pie: 'El bajo canta Fa, Fa♯, Sol: la sensible secundaria llega por semitono y resuelve por semitono.' },
    { t: 'p', h: 'La dominante de la dominante ocupa el lugar del {IV} o del {ii} antes de una cadencia, o se intercala entre ellos y el {V}. La de la subdominante aparece mucho al principio y al final de las piezas: basta con añadir a la tónica una séptima menor para que el {I} empuje hacia el {IV}.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V7/IV | IV V7 | I', pie: 'La tónica se queda en el bajo. El soprano añade Si♭, que baja a La.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V7/vi | vi V7/ii | ii V7 | I', pie: 'Dos tonicalizaciones seguidas: primero de La menor y luego de Re menor.' },
    { t: 'practica', gen: 'dominantes-secundarias', nivel: 'notas', n: 4, titulo: 'Construye la dominante secundaria' },

    { t: 'h2', h: 'Cómo se enlazan' },
    { t: 'p', h: 'La resolución es la de cualquier dominante: la sensible secundaria sube, la séptima baja y ninguna de las dos se duplica. La novedad está en la entrada, porque la nota alterada suele venir después de la misma nota sin alterar.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Si Fa suena en una voz y Fa♯ aparece en otra, se produce una <span class="termino">falsa relación cromática</span>: el oído espera que el cambio lo haga quien tenía la nota. La regla es sencilla: <strong>el semitono cromático lo canta una sola voz</strong>. Para facilitarlo, no dupliques esa nota en el acorde anterior.</p>' },

    { t: 'h2', h: 'En modo menor' },
    { t: 'p', h: 'El modo menor ofrece otros destinos: {III}, {iv}, {V}, {VI} y {VII}. Algunas de estas dominantes apenas necesitan alteraciones, porque el modo natural ya contiene las notas.' },
    { t: 'lista', items: [
      '{V7/iv} es la tónica con la tercera elevada y séptima. Es la más natural y refuerza la tonalidad.',
      '{V7/III} no tiene notas ajenas: es el acorde del 7.º grado natural. Si se insiste, la música se va a la tonalidad relativa.',
      '{V7/VI} añade el 2.º grado rebajado, y {V7/VII}, el 6.º elevado. Son menos comunes.',
      '{V7/V} necesita elevar el 4.º y el 6.º grado, y suele ceder su puesto a la séptima disminuida.',
    ] },
    { t: 'ejemplo', tono: 'Dm', prog: 'i V7/iv | iv V7 | i', pie: 'En Re menor, Fa sube a Fa♯ en el contralto y lleva a Sol.' },
    { t: 'pregunta', q: {
      enunciado: 'En Fa mayor, ¿qué notas forman {V7/V}?',
      opciones: ['Sol, Si, Re, Fa', 'Sol, Si♭, Re, Fa', 'Do, Mi, Sol, Si♭', 'Re, Fa♯, La, Do'],
      correcta: 'Sol, Si, Re, Fa',
      explicacion: 'La dominante de Fa mayor es Do. Su dominante está una quinta más arriba: Sol, con la tercera mayor (Si natural) como sensible de Do.',
    } },

    { t: 'h2', h: 'La séptima disminuida secundaria' },
    { t: 'p', h: 'También los acordes de sensible pueden tonicalizar. {viio7/V} reúne la sensible de la dominante y el 3.er grado menor, de modo que en modo mayor lleva dos alteraciones. Vale para cualquier destino, mayor o menor.' },
    { t: 'ejemplo', tono: 'G', prog: 'I viio7/V | V V7 | I', pie: 'En Sol mayor, el soprano baja Si, Si♭, La por semitonos mientras el bajo resuelve Do♯ en Re.' },
    { t: 'p', h: 'En modo menor es uno de los grandes recursos para un final solemne: subdominante, {viio7/V}, cuarta y sexta cadencial, {V7} y tónica.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i iiø65 | viio7/V i64 | V7 i', pie: 'Al pasar a {viio7/V}, el bajo sube de Re a Re♯ y después se instala en Mi durante dos acordes.' },

    { t: 'h2', h: 'En la secuencia' },
    { t: 'p', h: 'Si en la cadena de quintas descendentes se convierte cada acorde en dominante del siguiente, aparece una sucesión de séptimas de dominante. Entonces la sensible secundaria no sube: baja un semitono cromático y pasa a ser la séptima del acorde que viene.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V7/vi | V7/ii V7/V | V7 I', pie: 'En el tenor, Sol♯ baja a Sol y Fa♯ baja a Fa. En el soprano, Do♯ baja a Do. La tensión se aplaza hasta el {V7} final.' },
    { t: 'p', h: 'La otra secuencia clásica asciende: cada grado va precedido por su dominante en primera inversión, y el bajo sube por semitonos.' },
    { t: 'ejemplo', tono: 'C', prog: 'I IV | V65/ii ii | V65/iii iii | V65/IV IV | V7 I', pie: 'El bajo sube Do♯, Re, Re♯, Mi y sigue hasta Fa y Sol, aunque el Mi cambia de octava por comodidad.' },
    { t: 'nota', tipo: 'resumen', h: '<p>Una dominante secundaria tonicaliza un acorde mayor o menor sin cambiar de tonalidad. Su sensible sube, su séptima baja y la nota alterada se alcanza en la misma voz para evitar la falsa relación. {viio7/V} cumple el mismo papel con más tensión, y en las secuencias las sensibles bajan por semitono.</p>' },
  ],
  practica: [
    { gen: 'dominantes-secundarias', nivel: 'notas' },
    { gen: 'dominantes-secundarias', nivel: 'reconocer' },
    { gen: 'resoluciones', nivel: 'secundarias' },
    { gen: 'errores', nivel: 'todas' },
  ],
}
