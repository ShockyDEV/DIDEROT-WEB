export default {
  id: 'sexta-napolitana',
  titulo: 'La sexta napolitana',
  resumen: 'Una tríada mayor sobre el segundo grado rebajado, casi siempre en primera inversión, que prepara la dominante con un color inconfundible.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'En el modo menor, la tríada del 2.º grado es disminuida: útil, pero áspera. Si su fundamental baja un semitono, se convierte en un acorde <strong>mayor</strong>, cálido y a la vez muy dramático. Es el <span class="termino">acorde napolitano</span>. Como casi siempre va en primera inversión, se conoce como sexta napolitana y se cifra {N6}.' },
    { t: 'acordes', tono: 'Am', acordes: ['iv', 'iio6', 'N6'], pie: 'Tres acordes con Re en el bajo, en La menor. La napolitana tiene Re, Fa y Si♭: solo cambia una nota respecto a cada uno de los otros dos.' },
    { t: 'p', h: 'Al tener el 4.º grado en el bajo, pertenece a la misma familia que {iv} y {iio6}: su función es de <strong>subdominante</strong>. No inventa un camino nuevo, sino que cambia el color de uno muy transitado, el que va a la dominante.' },
    { t: 'p', h: 'En modo mayor también se usa, como acorde prestado, y allí necesita dos alteraciones: el 2.º y el 6.º grado rebajados. En Do mayor, Fa, La♭ y Re♭.' },

    { t: 'h2', h: 'Cómo se escribe' },
    { t: 'lista', items: [
      'Se duplica el <strong>bajo</strong>, que es el 4.º grado y la nota más estable del acorde.',
      'El 2.º grado rebajado tiende a bajar. Su meta es la sensible, a la que llega directamente o pasando por la tónica.',
      'El 6.º grado baja al 5.º, como en cualquier subdominante menor.',
    ] },
    { t: 'nota', tipo: 'clave', h: '<p>Entre el 2.º grado rebajado y la sensible hay una <strong>tercera disminuida</strong> (Si♭–Sol♯ en La menor). Es un intervalo melódico extraño y muy expresivo: rodea la tónica por arriba y por abajo, un semitono a cada lado, sin tocarla.</p>' },

    { t: 'h2', h: 'El enlace con la dominante' },
    { t: 'h3', h: 'Paso directo' },
    { t: 'p', h: 'El problema está en la quinta de la dominante, que es el 2.º grado natural. Si suena en una voz justo después del 2.º rebajado de otra, hay falsa relación. En el repertorio se tolera a menudo, pero se evita con facilidad usando un {V7} sin quinta.' },
    { t: 'ejemplo', tono: 'Cm', prog: 'i VI | N6 V7 | i', pie: 'En Do menor, el soprano canta Do, Re♭, Si, Do. El {V7} no lleva Re, de modo que no hay falsa relación.' },
    { t: 'h3', h: 'Con la cuarta y sexta cadencial' },
    { t: 'p', h: 'Es la solución más suave. La tónica aparece entre las dos notas extremas, y la tercera disminuida se convierte en dos semitonos seguidos.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i N6 | i64 V7 | i', pie: 'En el contralto, Si♭ baja a La y a Sol♯ antes de volver a La. El bajo sube del 4.º al 5.º grado y espera.' },
    { t: 'h3', h: 'A través de la dominante de la dominante' },
    { t: 'p', h: 'Entre {N6} y {V} cabe un {viio7/V}. El bajo asciende por semitonos y la tensión crece en cada paso.' },
    { t: 'ejemplo', tono: 'Em', prog: 'i N6 | viio7/V V | i', pie: 'En Mi menor, el bajo sube La, La♯, Si, mientras el contralto baja Fa, Mi, Re♯.' },
    { t: 'pregunta', q: {
      enunciado: 'En Si menor, ¿qué notas forman {N6}, empezando por el bajo?',
      opciones: ['Mi, Sol, Do', 'Mi, Sol, Do♯', 'Do, Mi, Sol', 'Mi, Sol♯, Do♯'],
      correcta: 'Mi, Sol, Do',
      explicacion: 'El 2.º grado de Si menor es Do♯; rebajado, Do natural. La tríada mayor es Do, Mi, Sol, y en primera inversión lleva Mi, el 4.º grado, en el bajo. Con Do♯ sería {iio6}.',
    } },

    { t: 'h3', h: 'En modo mayor' },
    { t: 'p', h: 'La conducción es la misma. El contraste es mayor, porque dos notas rebajadas irrumpen en un ambiente claro y desaparecen enseguida.' },
    { t: 'ejemplo', tono: 'G', prog: 'I N6 | I64 V7 | I', pie: 'En Sol mayor, {N6} es La♭ mayor con Do en el bajo. El soprano dibuja Sol, La♭, Sol, Fa♯, Sol.' },

    { t: 'h2', h: 'De dónde viene' },
    { t: 'nota', tipo: 'historia', h: '<p>El nombre recuerda a los compositores de ópera de Nápoles de finales del siglo XVII, que la usaron en arias de lamento. No la inventaron ellos: ya sonaba en la música italiana de mediados del siglo. Nació como adorno, con una nota que sustituía por un momento a la quinta del {iv}, y acabó siendo un acorde con vida propia.</p>' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>En el comienzo de la <em>Sonata op. 27 n.º 2</em> de Beethoven, llamada «Claro de luna», la napolitana aparece ya en el tercer compás, precedida por {VI}. En la <em>Appassionata</em>, op. 57, la idea se amplía: el tema inicial, en Fa menor, se repite enseguida en Sol♭ mayor, la región napolitana.</p>' },

    { t: 'h2', h: 'Ampliaciones románticas' },
    { t: 'p', h: 'En el siglo XIX el acorde se emancipa en dos direcciones. Por un lado, aparece en <strong>estado fundamental</strong>, {N}, con más peso y un salto de tritono en el bajo hasta la dominante.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i VI | N V7 | i', pie: 'El bajo va de Fa a Si♭ y de ahí a Mi. La napolitana suena casi como otra tonalidad.' },
    { t: 'p', h: 'Por otro, se puede <strong>tonicalizar</strong>. Su dominante es muy accesible en el modo menor: el {VI} con séptima menor. En La menor, Fa, La, Do, Mi♭, que se cifra {V7/bII}.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i V42/bII | N6 i64 | V7 i', pie: 'Con la séptima (Mi♭) en el bajo, la resolución lleva directamente a {N6}. Después, el final habitual.' },

    { t: 'h2', h: 'Cuándo usarla en una melodía' },
    { t: 'p', h: 'La ocasión evidente es que la propia melodía traiga el 2.º grado rebajado. Pero también encaja bajo un 4.º o un 6.º grado que vaya hacia la dominante, en el lugar donde pondrías {iv} o {iio6}. Guárdala para la cadencia más importante: es un acorde que pide atención.' },
    { t: 'practica', gen: 'acordes-cromaticos', nivel: 'unico', n: 4, titulo: 'Encuentra la napolitana y sus compañeras' },
    { t: 'nota', tipo: 'resumen', h: '<p>{N6} es una tríada mayor sobre el 2.º grado rebajado, con el 4.º en el bajo y duplicado. Es subdominante y va a la dominante: directamente a un {V7} sin quinta, por la cuarta y sexta cadencial o a través de {viio7/V}. El 2.º grado rebajado baja siempre. En el Romanticismo se usa también en estado fundamental y con su propia dominante.</p>' },
  ],
  practica: [
    { gen: 'acordes-cromaticos', nivel: 'unico' },
    { gen: 'progresiones-oido', nivel: 'menor' },
    { gen: 'cadencias', nivel: 'ver' },
    { gen: 'cifrar', nivel: 'voces' },
  ],
}
