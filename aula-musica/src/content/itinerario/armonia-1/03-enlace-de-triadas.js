export default {
  id: 'enlace-de-triadas',
  titulo: 'El enlace de I, IV y V',
  resumen: 'Cómo pasar de un acorde a otro con las tres tríadas principales en estado fundamental: la nota común, el movimiento contrario al bajo y el enlace más delicado, el de IV con V.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Con tres acordes se puede armonizar una cantidad enorme de música: la tónica {I}, la subdominante {IV} y la dominante {V}. Son las <span class="termino">tríadas principales</span> de la tonalidad. En modo mayor las tres son mayores y entre todas reúnen las siete notas de la escala, de modo que siempre hay alguna que encaja con la melodía.' },
    { t: 'acordes', tono: 'C', acordes: ['I', 'IV', 'V'], pie: 'Las tríadas principales de Do mayor. {I} y {IV} comparten el Do; {I} y {V}, el Sol; {IV} y {V} no comparten ninguna nota.' },
    { t: 'p', h: 'Esa última observación es la clave de la lección. Enlazar dos acordes consiste en llevar cada voz a la nota más cercana del siguiente, y lo primero que hay que mirar es si tienen alguna <span class="termino">nota común</span>.' },

    { t: 'h2', h: 'Cuando hay nota común' },
    { t: 'p', h: 'Ocurre entre {I} y {IV} y entre {I} y {V}, en los dos sentidos: sus fundamentales están a distancia de cuarta o de quinta. El enlace tiene dos pasos:' },
    { t: 'lista', ordenada: true, items: [
      'La nota común <strong>se queda en la misma voz</strong>.',
      'Las otras dos voces superiores se mueven por grado conjunto, las dos en la misma dirección.',
    ] },
    { t: 'p', h: 'Al ir del {I} al {IV} esas dos voces suben un grado; al volver, bajan.' },
    { t: 'ejemplo', tono: 'C', prog: 'I IV | I', inicio: '3', pie: 'El Do del tenor es la nota común y no se mueve. Soprano y contralto suben a Fa y La, y regresan.' },
    { t: 'p', h: 'Del {I} al {V} pasa lo contrario: la nota común es la quinta de la tónica y las otras dos voces bajan. Al volver, suben.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V | I', inicio: 'R', pie: 'Ahora el contralto mantiene el Sol. El soprano baja de Do a Si, la sensible, y vuelve a la tónica.' },
    { t: 'nota', tipo: 'clave', h: '<p>En el enlace {V}–{I}, la <strong>sensible sube a la tónica</strong>. En el soprano y en el bajo es obligado, porque ahí se oye con toda claridad. En una voz interior se tolera alguna vez que baje a la quinta del {I}, para que el acorde quede completo.</p>' },
    { t: 'p', h: 'La nota común no es una cadena. Si el soprano tiene que cantar una melodía concreta, las demás voces se adaptan. Cuando el soprano baja por grados del 3.º al 1.º, por ejemplo, las voces no pueden quedarse todas en su sitio, y el último acorde suele perder la quinta:' },
    { t: 'ejemplo', tono: 'F', prog: 'I V | I', soprano: 'A4 G4 F4', pie: 'El soprano canta La, Sol, Fa. En el acorde final hay tres Fa y un La: falta la quinta (Do), la única nota de la que se puede prescindir.' },
    { t: 'pregunta', q: {
      enunciado: 'En Re mayor, ¿qué nota tienen en común el {I} y el {V}?',
      opciones: ['La', 'Re', 'Fa♯', 'Mi'],
      correcta: 'La',
      explicacion: 'El {I} de Re mayor es Re, Fa♯, La, y el {V} es La, Do♯, Mi. La nota común es la quinta del primero y la fundamental del segundo.',
    } },

    { t: 'h2', h: 'Cuando no la hay: de IV a V' },
    { t: 'p', h: 'Las fundamentales del {IV} y del {V} son vecinas, y sus tríadas no comparten nada. La tentación es subirlo todo un grado, pero ya sabes qué ocurre: aparecen quintas y octavas paralelas con el bajo. El remedio es el <strong>movimiento contrario</strong>: si el bajo sube, las tres voces superiores bajan, cada una a la nota más cercana del acorde nuevo.' },
    { t: 'ejemplo', tono: 'C', prog: 'I IV | V I', inicio: 'R', pie: 'Entre {IV} y {V} el bajo sube de Fa a Sol y las otras tres voces bajan: Do a Si, La a Sol, Fa a Re.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Dos de las tres voces bajan un grado y la otra baja una tercera. Si la que baja una tercera intenta hacerlo por grado, caerá en una nota ajena al acorde. Cuenta las notas del {V} antes de escribirlo.</p>' },
    { t: 'p', h: 'El camino contrario, de {V} a {IV}, apenas se usa en este estilo: la dominante crea una tensión que pide la tónica, y volver a la subdominante la deshace sin resolverla. En el blues y en el rock, en cambio, es de lo más corriente.' },

    { t: 'h2', h: 'Resumen de los enlaces' },
    { t: 'tabla', cabecera: ['Enlace', 'Nota común', 'Las demás voces superiores'], filas: [
      ['{I} a {IV}', 'la fundamental del {I}', 'suben por grado'],
      ['{IV} a {I}', 'la quinta del {IV}', 'bajan por grado'],
      ['{I} a {V}', 'la quinta del {I}', 'bajan por grado'],
      ['{V} a {I}', 'la fundamental del {V}', 'suben por grado'],
      ['{IV} a {V}', 'ninguna', 'bajan las tres, contra el bajo'],
    ], pie: 'Es el comportamiento más sencillo. La melodía puede pedir otro, siempre que no aparezcan faltas.' },

    { t: 'h3', h: 'Un método de trabajo' },
    { t: 'lista', ordenada: true, items: [
      'Escribe el bajo entero con las fundamentales. Como puede subir o bajar a cada una, elige el camino que no se salga de la tesitura y no salte siempre en la misma dirección.',
      'Coloca el primer acorde completo, con la fundamental duplicada.',
      'Para cada enlace, busca la nota común y déjala quieta.',
      'Lleva las otras voces a la nota más cercana. Si no hay nota común, muévelas contra el bajo.',
      'Revisa quintas, octavas y la sensible antes de pasar al acorde siguiente.',
    ] },
    { t: 'ejemplo', tono: 'D', prog: 'I IV | I V | IV V | I', inicio: '3', pie: 'Los tres enlaces juntos en Re mayor. Sigue el tenor con la vista: no hace más que ir de La a Si y volver.' },
    { t: 'practica', gen: 'cifrar', nivel: 'mayor', n: 5, titulo: 'Reconoce los grados' },
    { t: 'nota', tipo: 'resumen', h: '<p>Si los acordes comparten una nota, esa nota no se mueve y las demás van por grado. Si no la comparten, como {IV} y {V}, las voces superiores van contra el bajo. La sensible sube a la tónica, y siempre gana el camino más corto que no cometa faltas.</p>' },
  ],
  practica: [
    { gen: 'cifrar', nivel: 'mayor' },
    { gen: 'errores', nivel: 'paralelas' },
    { gen: 'escribir-triada', nivel: 'unico' },
  ],
}
