export default {
  id: 'primera-inversion',
  titulo: 'La primera inversión: el acorde de sexta',
  resumen: 'Qué cambia cuando la tercera pasa al bajo, qué nota duplicar, por qué el viiº se usa casi siempre así y cómo convertir el bajo en una melodía.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Con todos los acordes en estado fundamental, el bajo no tiene elección: salta de fundamental en fundamental, de cuarta en quinta. La <span class="termino">primera inversión</span> lo libera. El acorde es el mismo, pero en el bajo está la tercera, y esa pequeña diferencia abre caminos por grados conjuntos.' },
    { t: 'p', h: 'Se llama también <span class="termino">acorde de sexta</span> porque, contando desde el bajo, la nota que lo caracteriza está a una sexta: en {I6} de Do mayor, de Mi a Do. De ahí el 6 del cifrado.' },
    { t: 'acordes', tono: 'C', acordes: ['I', 'I6', 'IV', 'IV6', 'V', 'V6'], pie: 'Cada tríada principal en estado fundamental y en primera inversión. Las notas son las mismas; cambia la que está abajo.' },

    { t: 'h2', h: 'Cómo suena y para qué sirve' },
    { t: 'p', h: 'Un acorde sobre su fundamental es un pie bien plantado. Sobre su tercera es ese mismo pie en movimiento: estable, pero ligero, y con ganas de seguir. Por eso la primera inversión es ideal en mitad de la frase y poco adecuada para terminarla. Tiene tres usos principales:' },
    { t: 'lista', items: [
      'Dar al bajo una línea más melódica.',
      'Variar un acorde que se repite, pasando de {I} a {I6} sin cambiar de armonía.',
      'Debilitar un final que no queremos que cierre del todo: si en la cadencia hay un {V6} o un {I6}, la auténtica es imperfecta.',
    ] },
    { t: 'ejemplo', tono: 'C', prog: 'I V6 | I', pie: 'El bajo hace Do, Si, Do: baja a la nota vecina y regresa. Como esa nota es la sensible, tiene que volver a subir.' },
    { t: 'ejemplo', tono: 'C', prog: 'I I6 | IV V | I', pie: 'Entre {I} e {I6} la armonía no cambia, pero el bajo avanza y llega a Fa por semitono. Ya no hay ningún salto entre Mi, Fa y Sol.' },

    { t: 'h2', h: 'Qué nota duplicar' },
    { t: 'p', h: 'En primera inversión el acorde va <strong>completo</strong>, con sus tres notas. Para la cuarta voz:' },
    { t: 'lista', items: [
      'Lo mejor es duplicar la <strong>fundamental</strong> o la <strong>quinta</strong>, la que facilite el enlace.',
      'Se evita duplicar el bajo, que es la tercera: ya se oye mucho por estar en un extremo. Solo se hace si a cambio las voces se mueven mucho mejor.',
      'En {V6} no hay excepción posible: el bajo es la sensible y <strong>no se duplica</strong>.',
    ] },
    { t: 'nota', tipo: 'ojo', h: '<p>Las inversiones no protegen de las paralelas. Cuando dos acordes de sexta van seguidos y todas las voces se mueven a la vez, vuelve a mirar las parejas que forman quinta u octava. Lo más seguro es que los acordes vecinos no dupliquen la misma parte: en uno la fundamental, en el siguiente la quinta.</p>' },
    { t: 'ejemplo', tono: 'D', prog: 'I I6 | IV6 V6 | I', pie: 'Dos acordes de sexta seguidos, {IV6} y {V6}. Gracias a ellos el bajo termina por grados: Si, Do♯, Re.' },
    { t: 'pregunta', q: {
      enunciado: 'En Fa mayor, ¿qué nota del acorde {V6} no se puede duplicar?',
      opciones: ['Mi, que está en el bajo', 'Do, la fundamental', 'Sol, la quinta', 'Se puede duplicar cualquiera'],
      correcta: 'Mi, que está en el bajo',
      explicacion: 'El {V} de Fa mayor es Do, Mi, Sol. En primera inversión el bajo lleva Mi, que es la sensible, una nota con resolución obligada.',
    } },

    { t: 'h2', h: 'El acorde de sensible: viiº6' },
    { t: 'p', h: 'Sobre el séptimo grado se forma una tríada <span class="termino">disminuida</span>: en Do mayor, Si, Re y Fa. Entre Si y Fa hay una quinta disminuida, un intervalo inestable, y en estado fundamental esa tensión recae sobre el bajo. En primera inversión el bajo es Re, que forma con las otras dos notas una tercera y una sexta, las dos consonantes. El acorde se vuelve manejable, y por eso <strong>{viio6} es su forma habitual</strong>.' },
    { t: 'p', h: 'Contiene la sensible y otras dos notas que tiran hacia la tónica, así que hace de dominante, más ligera que el {V}. Aquí la duplicación se invierte: lo mejor es repetir <strong>la tercera</strong>, es decir, el bajo, porque es la única nota que no participa en la quinta disminuida.' },
    { t: 'p', h: 'Su papel más común es el de <span class="termino">acorde de paso</span> entre {I} e {I6}. El bajo sube 1, 2, 3 mientras el soprano, a menudo, baja 3, 2, 1.' },
    { t: 'ejemplo', tono: 'F', prog: 'I viio6 | I6 IV | V I', final: 'R', pie: 'El bajo sube cinco notas de la escala, de Fa a Do, sin un solo salto. El soprano empieza bajando La, Sol, Fa: movimiento contrario perfecto.' },

    { t: 'h2', h: 'El bajo como melodía' },
    { t: 'p', h: 'Con las inversiones ya se puede pedir al bajo lo mismo que al soprano: que se deje cantar. Compara estas dos versiones de una frase en Sol mayor. Antes de mirar los acordes, escucha solo la voz grave.' },
    { t: 'ejemplo', tono: 'G', prog: 'I V | I IV | V | I', final: 'R', pie: 'Todo en estado fundamental: el bajo es sólido, pero va a saltos.' },
    { t: 'ejemplo', tono: 'G', prog: 'I V6 | I I6 | IV V | I', final: 'R', pie: 'Las mismas funciones con inversiones: Sol, Fa♯, Sol, Si, Do, Re, Sol. El salto queda para la cadencia, que es donde más fuerza tiene.' },
    { t: 'nota', tipo: 'truco', h: '<p>Al armonizar, escribe el soprano y el bajo antes que las voces interiores y cántalos a la vez (uno con la voz, otro al piano). Si esa pareja funciona sola, el resto será fácil de completar.</p>' },
    { t: 'practica', gen: 'triadas', nivel: 'inversion', n: 5, titulo: '¿Estado fundamental o inversión?' },
    { t: 'nota', tipo: 'resumen', h: '<p>En la primera inversión la tercera está en el bajo. Se duplica la fundamental o la quinta, nunca la sensible; en {viio6}, la tercera. El acorde de sexta aligera la armonía y permite al bajo moverse por grados, pero para los finales firmes se reserva el estado fundamental.</p>' },
  ],
  practica: [
    { gen: 'triadas', nivel: 'inversion' },
    { gen: 'cadencias', nivel: 'ver' },
    { gen: 'errores', nivel: 'paralelas' },
  ],
}
