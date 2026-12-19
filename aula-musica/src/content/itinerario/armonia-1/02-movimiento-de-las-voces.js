export default {
  id: 'movimiento-de-las-voces',
  titulo: 'El movimiento de las voces',
  resumen: 'Cómo se mueven dos voces entre sí, por qué se evitan las quintas y las octavas paralelas y directas, y qué saltos puede cantar cada voz.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Un acorde bien colocado es solo el punto de partida. Lo que se oye como música es el paso de un acorde al siguiente: cuatro melodías que avanzan a la vez. Para que el oído las distinga, cada una tiene que conservar su independencia. Casi todas las reglas de esta lección salen de ahí.' },

    { t: 'h2', h: 'Tres maneras de moverse' },
    { t: 'p', h: 'Cuando dos voces pasan de un acorde a otro, solo hay tres posibilidades:' },
    { t: 'definiciones', items: [
      ['Directo', 'Las dos voces van en la misma dirección. Si además mantienen la misma distancia entre ellas, el movimiento directo es <strong>paralelo</strong>.'],
      ['Contrario', 'Una sube y la otra baja.'],
      ['Oblicuo', 'Una se mueve y la otra se queda en su nota.'],
    ] },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=126
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~t:directo"G2 c2 | "^~t:paralelo"e2 f2 | "^~t:contrario"e2 d2 | "^~t:oblicuo"G2 A2 |]
[V:2] C,2 E,2 | C,2 D,2 | C,2 G,2 | C,2 C,2 |]`, pie: 'Soprano y bajo en los tres movimientos. El segundo compás es un caso particular del primero: las dos voces suben un grado y siguen a la misma distancia, una décima.' },
    { t: 'p', h: 'El movimiento contrario y el oblicuo son los que mejor separan las voces, y por eso conviene buscarlos, sobre todo entre el bajo y el soprano, que son las que más se oyen. El directo no está prohibido: las terceras y las sextas paralelas suenan muy bien. Hay que vigilarlo cuando aparecen quintas y octavas.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V | I', inicio: '3', pie: 'Mientras el bajo sube de Do a Sol, el soprano y el tenor bajan un grado (movimiento contrario) y el contralto repite su nota (movimiento oblicuo).' },

    { t: 'h2', h: 'Quintas y octavas paralelas' },
    { t: 'p', h: 'Hay <span class="termino">quintas paralelas</span> cuando dos voces que forman una quinta justa se mueven y vuelven a formar otra quinta justa. Lo mismo vale para las <span class="termino">octavas paralelas</span> y para los unísonos. En este estilo se evitan siempre, entre cualquier pareja de voces.' },
    { t: 'p', h: 'El porqué es acústico. La octava y la quinta son los intervalos más consonantes, los que mejor se funden: dos voces en octavas se oyen como una sola reforzada, y dos en quintas, casi igual. Si ocurre en mitad de una frase a cuatro voces, durante un momento solo quedan tres, y el oído nota el hueco.' },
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
[V:S] "^~t:mal enlazado"A2 B2 |]
[V:A] F2 G2 |]
[V:T] C2 D2 |]
[V:B] "_~IV"F,2 "_~V"G,2 |]`, pie: 'Las cuatro voces suben un grado. Entre bajo y tenor hay dos quintas paralelas (Fa–Do y Sol–Re); entre bajo y contralto, dos octavas (Fa–Fa y Sol–Sol).' },
    { t: 'ejemplo', tono: 'C', prog: 'IV V', inicio: '3', pie: 'El mismo enlace bien resuelto: las tres voces superiores bajan mientras el bajo sube.' },
    { t: 'lista', items: [
      'Si las dos voces <strong>repiten</strong> su nota no hay paralelas: nadie se ha movido.',
      'Una quinta justa seguida de una disminuida, como Do–Sol y Si–Fa, se tolera, porque la segunda no se funde igual.',
      'Cambiar una de las voces de octava no lo arregla: una quinta seguida de una duodécima, o una octava seguida de un unísono, también son faltas, aunque las voces vayan en dirección contraria.',
    ] },
    { t: 'nota', tipo: 'truco', h: '<p>Para revisar un enlace no hace falta mirarlo todo. Busca en el <strong>primer</strong> acorde las parejas de voces que forman quinta u octava (suelen ser dos o tres) y comprueba solo adónde van esas.</p>' },
    { t: 'nota', tipo: 'historia', h: '<p>Las quintas paralelas no siempre fueron una falta: el <em>organum</em> medieval consistía precisamente en acompañar una melodía a la quinta o a la cuarta. La norma de evitarlas se asentó cuando los compositores quisieron voces independientes, y volvieron a usarse como color en la música de Debussy.</p>' },
    { t: 'pregunta', q: {
      enunciado: 'El bajo canta Do3 y el soprano Sol4. En el acorde siguiente, el bajo repite Do3 y el soprano repite Sol4. ¿Hay quintas paralelas?',
      opciones: ['No, porque ninguna de las dos voces se mueve', 'Sí, porque hay dos quintas seguidas', 'Sí, porque son las voces extremas', 'No, porque entre bajo y soprano se permiten'],
      correcta: 'No, porque ninguna de las dos voces se mueve',
      explicacion: 'Para que haya paralelas las dos voces tienen que moverse. Repetir la misma quinta es mantener la armonía, no desplazarla.',
    } },
    { t: 'practica', gen: 'errores', nivel: 'paralelas', n: 4, titulo: 'Busca las quintas y las octavas' },

    { t: 'h2', h: 'Quintas y octavas directas' },
    { t: 'p', h: 'Hay otra manera, más discreta, de que el oído perciba ese hueco: que dos voces <strong>lleguen</strong> a una quinta o a una octava moviéndose en la misma dirección, aunque vengan de otro intervalo. Son las quintas y octavas <span class="termino">directas</span>. Solo preocupan entre el bajo y el soprano, y solo si el soprano llega <strong>saltando</strong>. Si llega por grado conjunto, son correctas.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=126
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~t:quinta directa"G2 c2 | "^~t:octava directa"e2 g2 | "^~t:correcta"B2 c2 |]
[V:2] E,2 F,2 | C,2 G,2 | G,,2 C,2 |]`, pie: 'En los dos primeros compases el soprano salta hacia la quinta y hacia la octava en la misma dirección que el bajo. En el tercero llega a la octava por grado: es el final de innumerables frases.' },

    { t: 'h2', h: 'Qué puede cantar cada voz' },
    { t: 'p', h: 'Además de mirar las voces por parejas, hay que mirarlas una a una. Una buena línea se mueve sobre todo por grados conjuntos y notas repetidas, con algún salto.' },
    { t: 'lista', items: [
      '<strong>Se puede saltar</strong> de tercera, cuarta justa, quinta justa, sexta y octava. Después de un salto grande, lo natural es volver hacia dentro por grados.',
      '<strong>No se salta</strong> de séptima, ni más de una octava, ni ningún intervalo aumentado: la segunda aumentada y la cuarta aumentada son difíciles de entonar.',
      'Los <strong>intervalos disminuidos</strong> se admiten, mejor en el bajo, si la voz vuelve enseguida hacia dentro.',
      'El <strong>bajo</strong> tiene más libertad: es quien lleva las fundamentales, y los saltos de cuarta, quinta y octava le son propios. Las voces interiores son las que menos saltan.',
    ] },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=126
K:C clef=treble
"^~t:4.ª aumentada: no"F2 B2 | "^~t:5.ª disminuida: sí"F2 B,2 | C4 | "^~t:7.ª: no"C2 B2 | "^~t:8.ª: sí"C2 c2 |]`, pie: 'De Fa a Si hacia arriba hay una cuarta aumentada. Hacia abajo, el mismo par de notas forma una quinta disminuida, y al volver a Do la voz queda en su sitio.' },
    { t: 'nota', tipo: 'resumen', h: '<p>Dos voces pueden moverse por movimiento directo, contrario u oblicuo; los dos últimos las hacen más independientes. Se evitan las quintas y octavas paralelas entre todas las voces, y las directas entre bajo y soprano cuando este salta. Cada voz prefiere los grados conjuntos y no hace saltos aumentados ni de séptima.</p>' },
  ],
  practica: [
    { gen: 'errores', nivel: 'paralelas' },
    { gen: 'intervalos', nivel: 'especie' },
    { gen: 'intervalos-oido', nivel: 'medio' },
  ],
}
