export default {
  id: 'cuatro-voces',
  titulo: 'Las cuatro voces',
  resumen: 'Cómo se reparte un acorde entre soprano, contralto, tenor y bajo: hasta dónde llega cada voz, cuánto pueden separarse y qué nota conviene duplicar.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'La armonía se aprende escribiendo para cuatro voces, como las de un coro: <span class="termino">soprano</span>, <span class="termino">contralto</span>, <span class="termino">tenor</span> y <span class="termino">bajo</span>. No es un capricho escolar. Con cuatro voces caben las tres notas de una tríada y sobra una para reforzarla, y como cada línea tiene que poder cantarse, te obliga a pensar los acordes como melodías que suenan a la vez y no como bloques sueltos. Lo que aprendas aquí sirve después para un piano, una guitarra o una orquesta.' },

    { t: 'h2', h: 'Hasta dónde llega cada voz' },
    { t: 'p', h: 'La <span class="termino">tesitura</span> es la franja en la que una voz canta con comodidad. Estas son las que usaremos en todo el curso. El número indica la octava: Do4 es el Do central del piano.' },
    { t: 'tabla', cabecera: ['Voz', 'Tesitura', 'Pentagrama', 'Plicas'], filas: [
      ['Soprano', 'Do4 a La5', 'clave de sol', 'hacia arriba'],
      ['Contralto', 'Sol3 a Re5', 'clave de sol', 'hacia abajo'],
      ['Tenor', 'Do3 a La4', 'clave de fa', 'hacia arriba'],
      ['Bajo', 'Mi2 a Re4', 'clave de fa', 'hacia abajo'],
    ] },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=150
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~t:soprano"C2 a2 | "^~t:contralto"G,2 d2 | z4 | z4 |]
[V:2] z4 | z4 | "^~t:tenor"C,2 A2 | "^~t:bajo"E,,2 D2 |]`, pie: 'La nota más grave y la más aguda de cada voz. Los extremos se reservan para momentos concretos: lo normal es moverse por el centro.' },
    { t: 'p', h: 'Las cuatro voces se escriben en dos pentagramas, dos en cada uno. La dirección de la plica dice de quién es cada nota: hacia arriba, la voz aguda del pentagrama; hacia abajo, la grave.' },

    { t: 'h3', h: 'Cuánto pueden separarse' },
    { t: 'lista', items: [
      'Entre soprano y contralto, como mucho una octava.',
      'Entre contralto y tenor, como mucho una octava.',
      'Entre tenor y bajo se admite más: hasta dos octavas.',
    ] },
    { t: 'p', h: 'El motivo está en cómo oímos. En el registro agudo, un hueco grande parte el acorde en dos y la voz de arriba se queda sola. En el grave ocurre lo contrario: las notas muy juntas suenan turbias, y un bajo separado da claridad.' },

    { t: 'h2', h: 'Disposición cerrada y abierta' },
    { t: 'p', h: 'Con las mismas notas y el mismo bajo, un acorde puede estar más apretado o más desplegado. Se mira solo a las tres voces superiores:' },
    { t: 'definiciones', items: [
      ['Cerrada', 'Entre soprano, contralto y tenor no cabe ninguna otra nota del acorde. Del tenor al soprano hay menos de una octava.'],
      ['Abierta', 'Entre esas voces quedan huecos en los que cabría otra nota del acorde. Del tenor al soprano hay una octava o más.'],
    ] },
    { t: 'partitura', ancho: 460, abc: `X:1
M:4/4
L:1/4
% tempo=210
%%score {(S A) | (T B)}
V:S clef=treble stem=up
V:A clef=treble stem=down
V:T clef=bass stem=up
V:B clef=bass stem=down
K:C
[V:S] "^~t:cerrada"c4 | "^~t:abierta"c4 |]
[V:A] G4 | E4 |]
[V:T] E4 | G,4 |]
[V:B] "_~I"C,4 | "_~I"C,4 |]`, pie: 'El mismo acorde de Do mayor, con el mismo bajo y el mismo soprano. Las dos voces interiores se han cambiado las notas: en el primero el contralto canta Sol y el tenor Mi; en el segundo, al revés.' },
    { t: 'p', h: 'La cerrada suena compacta y brillante; la abierta, más amplia y equilibrada. Ninguna es mejor. Se elige la que deja cada voz en su zona cómoda, y se puede pasar de una a otra durante la frase, sobre todo cuando un acorde se repite.' },

    { t: 'h3', h: 'Sin cruces' },
    { t: 'p', h: 'Las voces mantienen siempre su orden: el tenor no sube por encima del contralto, ni el contralto por encima del soprano. Cuando eso pasa hay un <span class="termino">cruce</span>. El oído toma por melodía la nota más aguda, así que un cruce cambia la melodía sin que lo hayas querido.' },
    { t: 'partitura', ancho: 460, abc: `X:1
M:4/4
L:1/4
% tempo=126
%%score {(S A) | (T B)}
V:S clef=treble stem=up
V:A clef=treble stem=down
V:T clef=bass stem=up
V:B clef=bass stem=down
K:C
[V:S] "^~t:en orden"c2 c2 | "^~t:con cruce"c2 G2 |]
[V:A] G2 G2 | G2 c2 |]
[V:T] E2 E2 | E2 E2 |]
[V:B] C,2 C,2 | C,2 C,2 |]`, pie: 'En el segundo compás el soprano baja a Sol y el contralto sube a Do. Suena igual que el primero: nadie oirá que el soprano ha bajado.' },
    { t: 'pregunta', q: {
      enunciado: 'Un acorde de Do mayor tiene Do3 en el bajo, Sol3 en el tenor, Mi4 en el contralto y Sol5 en el soprano. ¿Qué le pasa?',
      opciones: ['Hay más de una octava entre soprano y contralto', 'El tenor se sale de su tesitura', 'Le falta la tercera', 'Hay un cruce de voces'],
      correcta: 'Hay más de una octava entre soprano y contralto',
      explicacion: 'De Mi4 a Sol5 hay una décima, dos notas más que la octava permitida. Basta con que el soprano cante Do5: el acorde queda completo, con la fundamental duplicada.',
    } },

    { t: 'h2', h: 'Qué nota duplicar' },
    { t: 'p', h: 'Una tríada tiene tres notas y hay cuatro voces, así que una se repite: se <span class="termino">duplica</span>. En estado fundamental, este es el orden de preferencia:' },
    { t: 'lista', ordenada: true, items: [
      'La <strong>fundamental</strong>. Es la que da nombre al acorde y al reforzarla gana estabilidad.',
      'La <strong>quinta</strong>. Es neutra: no estorba, pero tampoco aporta mucho.',
      'La <strong>tercera</strong>. Es la nota que decide si el acorde es mayor o menor y se oye mucho; duplicada en un acorde mayor, destaca demasiado. En los menores molesta menos.',
    ] },
    { t: 'ejemplo', tono: 'C', prog: 'I I | I', soprano: 'E4 G4 C5', pie: 'Tres posiciones de la misma tríada. El soprano lleva primero la tercera, luego la quinta y por último la fundamental; la nota duplicada es siempre el Do.' },
    { t: 'nota', tipo: 'ojo', h: '<p>La <span class="termino">sensible</span> (el séptimo grado de la escala) <strong>no se duplica nunca</strong>. Tiende a subir a la tónica, y si la llevan dos voces, las dos querrán hacer lo mismo a la vez. En la tríada de {V} la sensible es la tercera: en Do mayor, el Si.</p>' },
    { t: 'p', h: 'También puede ocurrir que falte una nota. La única prescindible es la quinta: se calla y la fundamental aparece tres veces. La tercera no falta nunca, porque sin ella el acorde queda hueco y no se sabe de qué modo es.' },
    { t: 'ejemplo', tono: 'G', prog: 'I |', inicio: 'R', pie: 'Sol mayor completo, con la fundamental duplicada y en el soprano. Busca qué voz lleva la tercera y cuál la quinta.' },
    { t: 'practica', gen: 'escribir-triada', nivel: 'unico', n: 4, titulo: 'Escribe la tríada' },

    { t: 'h2', h: 'Antes de dar por bueno un acorde' },
    { t: 'p', h: 'Repasa siempre estas cinco cosas. Al principio cuesta; en pocas semanas se hace de un vistazo.' },
    { t: 'lista', items: [
      'Las cuatro notas pertenecen al acorde y el bajo lleva la que pide el cifrado.',
      'Cada voz está dentro de su tesitura.',
      'Las voces no se cruzan ni se alejan más de lo permitido.',
      'Está la tercera.',
      'La nota duplicada es una buena elección, y desde luego no es la sensible.',
    ] },
    { t: 'nota', tipo: 'resumen', h: '<p>Cuatro voces, cada una en su tesitura y sin cruzarse. Las tres superiores pueden ir en disposición cerrada o abierta, con una octava como máximo entre vecinas; el bajo puede quedar más lejos. En una tríada en estado fundamental se duplica la fundamental, la tercera no falta y la sensible no se repite.</p>' },
  ],
  practica: [
    { gen: 'escribir-triada', nivel: 'unico' },
    { gen: 'triadas', nivel: 'especie' },
    { gen: 'leer-notas', nivel: 'mezcla' },
  ],
}
