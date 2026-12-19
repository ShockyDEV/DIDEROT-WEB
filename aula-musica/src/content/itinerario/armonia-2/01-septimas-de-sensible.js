export default {
  id: 'septimas-de-sensible',
  titulo: 'Las séptimas de sensible',
  resumen: 'Sobre el séptimo grado se forman dos acordes de séptima con función de dominante: el disminuido y el semidisminuido. Cómo son, cómo resuelven y dónde usarlos.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Hasta ahora la dominante tenía dos caras: la tríada {V} y la séptima de dominante {V7}. Hay una tercera, más tensa, que prescinde de la fundamental de la dominante y se apoya directamente en la <span class="termino">sensible</span>. Sobre el séptimo grado se pueden formar dos acordes de séptima, y los dos comparten la misma tríada disminuida; lo que los distingue es la séptima.' },
    { t: 'definiciones', items: [
      ['{viio7}', 'Séptima de sensible <strong>disminuida</strong>: tríada disminuida con séptima disminuida. Es propia del modo menor, pero se usa también en mayor.'],
      ['{viiø7}', 'Séptima de sensible <strong>semidisminuida</strong>: tríada disminuida con séptima menor. Solo existe en el modo mayor.'],
    ] },

    { t: 'h2', h: 'La séptima disminuida' },
    { t: 'p', h: 'En La menor, la escala armónica da sobre la sensible las notas Sol♯, Si, Re y Fa: tres terceras menores apiladas. Entre la fundamental y la séptima hay una <span class="termino">séptima disminuida</span>, que da nombre al acorde, y dentro de él caben dos tritonos (Sol♯–Re y Si–Fa). De ahí su tensión.' },
    { t: 'acordes', tono: 'Am', acordes: ['V7', 'viio7', 'V9'], cerca: 52, pie: 'La séptima disminuida comparte tres notas con el {V7}. En realidad es una novena de dominante ({V9}) a la que se le ha quitado la fundamental.' },
    { t: 'nota', tipo: 'clave', h: '<p>Las dos séptimas de sensible tienen <strong>función de dominante</strong>: contienen la sensible y el cuarto grado, igual que el {V7}, y resuelven en la tónica.</p>' },
    { t: 'p', h: 'En modo mayor el acorde necesita una alteración: su séptima es el sexto grado rebajado. En Do mayor, Si, Re, Fa y La♭. Esa nota prestada del modo menor oscurece el color del acorde y anuncia lo que más adelante llamaremos intercambio modal.' },

    { t: 'h3', h: 'Cómo resuelve' },
    { t: 'p', h: 'Cada nota tiene un camino natural, y entre todas forman la tónica:' },
    { t: 'lista', items: [
      'La <strong>fundamental</strong> (la sensible) sube un semitono a la tónica.',
      'La <strong>séptima</strong> baja por grado a la quinta de la tónica.',
      'La <strong>quinta</strong> (el cuarto grado) baja a la tercera de la tónica.',
      'La <strong>tercera</strong> (el segundo grado) sube a la tercera o baja a la tónica.',
    ] },
    { t: 'ejemplo', tono: 'Am', prog: 'i viio7 | i', pie: 'Resolución natural de {viio7} en La menor. Lo habitual es que la tónica quede con la tercera duplicada.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Las cuatro notas del acorde tienen resolución obligada, así que <strong>no se duplica ni se suprime ninguna</strong>: a cuatro voces el acorde va siempre completo.</p>' },

    { t: 'h3', h: 'Sus inversiones' },
    { t: 'p', h: 'Como todas sus notas están a la misma distancia, el acorde suena casi igual en cualquier estado. Lo que cambia es el bajo, y con él adónde conviene ir:' },
    { t: 'tabla', cabecera: ['Cifrado', 'Bajo', 'Resuelve en'], filas: [
      ['{viio7}', 'la sensible', '{i}, en estado fundamental'],
      ['{viio65}', 'el 2.º grado', '{i6}: el bajo sube por grado'],
      ['{viio43}', 'el 4.º grado', '{i6}: el bajo baja por grado'],
      ['{viio42}', 'el 6.º grado', '{V7} o {i64}: el bajo baja un semitono'],
    ] },
    { t: 'ejemplo', tono: 'Am', prog: 'i viio65 | i6 viio43 | i6 iiø65 | V7 i', pie: 'Las inversiones sirven de acordes de paso: aquí el bajo camina por grados de la tónica a su primera inversión y vuelve.' },
    { t: 'pregunta', q: {
      enunciado: 'En Re menor, ¿qué notas forman el acorde {viio7}?',
      opciones: ['Do♯, Mi, Sol, Si♭', 'Do, Mi, Sol, Si♭', 'Do♯, Mi, Sol, Si', 'Mi, Sol, Si♭, Re'],
      correcta: 'Do♯, Mi, Sol, Si♭',
      explicacion: 'La sensible de Re menor es Do♯. Sobre ella, tres terceras menores: Mi, Sol y Si♭. La séptima (Si♭) es el 6.º grado de la escala.',
    } },

    { t: 'h2', h: 'La séptima semidisminuida' },
    { t: 'p', h: 'En modo mayor, el séptimo grado da de forma natural una séptima más suave: Si, Re, Fa y La en Do mayor. La séptima es menor, no disminuida, y el acorde solo tiene un tritono. Es una novena mayor de dominante sin su fundamental.' },
    { t: 'ejemplo', tono: 'C', prog: 'I viiø7 | I', pie: 'Resolución de {viiø7} en Do mayor: la sensible sube, la séptima baja.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Entre la tercera y la séptima del acorde (Re–La) hay una quinta justa. Si la tercera queda por debajo y las dos bajan por grado, aparecen <strong>quintas paralelas</strong> con Do–Sol. Hay dos remedios: que la tercera suba (y se duplique la tercera de la tónica) o colocar la séptima por debajo de la tercera.</p>' },
    { t: 'p', h: 'Por eso este acorde se usa sobre todo en estado fundamental y con la séptima en la voz superior, donde se oye bien su descenso.' },

    { t: 'h2', h: 'La resolución anticipada' },
    { t: 'p', h: 'La séptima puede bajar antes que las demás. Si solo se mueve ella, el acorde se convierte en una séptima de dominante en primera inversión, que resuelve después con normalidad. Es una manera de alargar la dominante cambiando su color.' },
    { t: 'ejemplo', tono: 'C', prog: 'I viiø7 | V65 I', pie: 'La séptima (La) baja a Sol mientras las demás voces esperan: {viiø7} se transforma en {V65}.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i viio42 | V7 i', pie: 'Lo mismo con el bajo: en {viio42} la séptima está abajo y resuelve en la fundamental del {V7}.' },

    { t: 'h2', h: 'Dónde usarlas' },
    { t: 'lista', items: [
      'Como <strong>dominante</strong> antes de la tónica, cuando se quiere más tensión que con el {V7}.',
      'Como <strong>acorde de paso o de floreo</strong> entre dos estados de la tónica: {i}, {viio65}, {i6}.',
      'Al <strong>armonizar una melodía</strong>, cuando la nota es el 2.º, el 4.º o el 6.º grado y el momento pide dominante.',
    ] },
    { t: 'nota', tipo: 'historia', h: '<p>La séptima disminuida es uno de los acordes preferidos del Barroco: Bach la usa a menudo en los momentos de mayor dramatismo de sus Pasiones. En el siglo XIX se convirtió en el acorde de la tormenta, la sorpresa y el suspense.</p>' },
    { t: 'nota', tipo: 'resumen', h: '<p>Dos acordes sobre la sensible, los dos con función de dominante. {viio7} vale para ambos modos y va siempre completo; {viiø7} es solo del modo mayor y pide cuidado con las quintas. En los dos, la sensible sube y la séptima baja.</p>' },
    { t: 'practica', gen: 'resoluciones', nivel: 'sensible', n: 4, titulo: 'Elige la resolución correcta' },
  ],
  practica: [
    { gen: 'cifrar', nivel: 'septimas' },
    { gen: 'septimas', nivel: 'ver' },
    { gen: 'septimas', nivel: 'oir' },
    { gen: 'resoluciones', nivel: 'sensible' },
  ],
}
