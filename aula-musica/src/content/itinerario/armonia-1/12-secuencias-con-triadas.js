export default {
  id: 'secuencias-con-triadas',
  titulo: 'Secuencias con tríadas',
  resumen: 'Un modelo que se repite más arriba o más abajo sin salir de la tonalidad: cómo se construye una secuencia, la de quintas descendentes, la ascendente y la del canon de Pachelbel.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Di una frase, repítela un poco más grave y otra vez más grave aún. Quien te escuche ya sabe lo que viene, y querrá oírlo. Ese es el mecanismo de la <span class="termino">secuencia</span>, también llamada progresión: un fragmento breve, el <span class="termino">modelo</span>, se repite a otra altura dos o tres veces. Es una de las formas más eficaces de hacer avanzar la música.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/8
% tempo=92
K:C clef=treble
"^~t:modelo"e f g e c2 d2 | "^~t:1.ª repetición"d e f d B2 c2 | "^~t:2.ª repetición"c d e c A2 B2 | "^~t:cierre"B c d B c4 |]`, pie: 'Una secuencia melódica. El modelo dura un compás y cada repetición empieza un grado más abajo.' },
    { t: 'p', h: 'Para describir una secuencia hacen falta tres datos: qué modelo se repite, a qué <strong>intervalo</strong> se traslada cada vez y cuántas veces aparece. Lo habitual es enunciarlo y repetirlo dos veces. A la tercera, el oído empieza a cansarse y conviene romper el patrón y cadenciar.' },
    { t: 'nota', tipo: 'clave', h: '<p>Aquí trabajamos secuencias <strong>no modulantes</strong>: todas las notas son de la escala. Al trasladar el modelo, los intervalos se ajustan solos (en el ejemplo, Mi–Fa es un semitono y Re–Mi, un tono) y los acordes cambian de especie: donde había uno mayor puede salir uno menor o el disminuido.</p>' },

    { t: 'h2', h: 'Quintas descendentes' },
    { t: 'p', h: 'Es la más usada. Recuerda que el movimiento de fundamentales más fuerte es el de cuarta ascendente, que equivale a una quinta descendente. Encadenándolo se recorren los siete acordes de la tonalidad y se vuelve al punto de partida: {I}, {IV}, {viio}, {iii}, {vi}, {ii}, {V}, {I}.' },
    { t: 'ejemplo', tono: 'C', prog: 'I IV | viio iii | vi ii | V I', soprano: 'E5 F5 D5 E5 C5 D5 B4 C5', pie: 'El modelo son dos acordes y cada compás lo repite un grado más abajo. Síguelo en el soprano: Mi–Fa, Re–Mi, Do–Re, Si–Do.' },
    { t: 'p', h: 'Fíjate en lo que ocurre a mitad de camino. El {viio} aparece en estado fundamental, el bajo salta una quinta disminuida (de Fa a Si) y el {iii}, tan raro en otros contextos, suena con toda naturalidad. Fuera de una secuencia serían decisiones discutibles; dentro, la lógica del dibujo <strong>pesa más</strong> que la función de cada acorde. El oído no escucha siete acordes, sino un patrón que baja.' },
    { t: 'p', h: 'Ese dibujo se puede suavizar alternando inversiones. Si uno de cada dos acordes va en primera inversión, el bajo deja de saltar tanto y todas las voces descienden casi por grados:' },
    { t: 'ejemplo', tono: 'C', prog: 'I6 IV | viio6 iii | vi6 ii | V6 I', pie: 'La misma secuencia con acordes de sexta. El bajo hace Mi–Fa, Re–Mi, Do–Re, Si–Do, la línea que antes cantaba el soprano.' },
    { t: 'p', h: 'En modo menor funciona igual, con un detalle: durante la secuencia se usa el séptimo grado natural, en {VII} y {III}, y la sensible se guarda para el {V} del final.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i iv | VII III | VI iio | V i', soprano: 'C5 D5 B4 C5 A4 B4 G#4 A4', pie: 'Quintas descendentes en La menor. El Sol es natural en el segundo compás y sostenido en el cuarto, donde ya es sensible.' },
    { t: 'pregunta', q: {
      enunciado: 'Una secuencia en Fa mayor tiene como modelo {I}–{IV} (Fa mayor, Si♭ mayor) y baja un grado en cada repetición. ¿Cuál es la primera repetición?',
      opciones: ['{viio}–{iii}: Mi disminuido, La menor', '{V}–{I}: Do mayor, Fa mayor', '{ii}–{V}: Sol menor, Do mayor', '{vi}–{ii}: Re menor, Sol menor'],
      correcta: '{viio}–{iii}: Mi disminuido, La menor',
      explicacion: 'Un grado por debajo de Fa está Mi, y un grado por debajo de Si♭, La. Con las notas de la escala de Fa mayor, sobre Mi sale un acorde disminuido y sobre La, uno menor. La segunda repetición será {vi}–{ii}.',
    } },

    { t: 'h2', h: 'Una secuencia que sube' },
    { t: 'p', h: 'Si las que bajan relajan, las que suben acumulan energía. Una muy común traslada el modelo {I}–{IV} un grado <strong>hacia arriba</strong>: las fundamentales suben una cuarta, bajan una tercera y vuelven a empezar.' },
    { t: 'ejemplo', tono: 'G', prog: 'I IV | ii V | iii vi | IV V7 | I', final: 'R', pie: 'Modelo y dos repeticiones ascendentes; en el cuarto compás el patrón se abandona para cadenciar. Las voces superiores suben por grados desde el principio hasta el {IV}.' },

    { t: 'h2', h: 'La del canon de Pachelbel' },
    { t: 'p', h: 'El «Canon en Re» de Johann Pachelbel repite de principio a fin un bajo de ocho notas: Re, La, Si, Fa♯, Sol, Re, Sol, La. Las seis primeras forman una secuencia. El modelo es {I}–{V}, con la fundamental bajando una cuarta, y cada repetición empieza <strong>una tercera más abajo</strong>: {vi}–{iii}, {IV}–{I}.' },
    { t: 'ejemplo', tono: 'D', prog: 'I V | vi iii | IV I | IV V | I', soprano: 'F#5 E5 D5 C#5 B4 A4 B4 C#5 D5', pie: 'El soprano desciende la escala, como en la primera entrada de los violines. Los dos últimos acordes rompen el patrón y devuelven la música al {I}.' },
    { t: 'p', h: 'Su atractivo está en la combinación: un bajo que da saltos regulares y una melodía que baja por grados, en perfecta calma. La misma sucesión, entera o en parte, se reconoce en muchísimas canciones populares.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Una secuencia no te libra de las reglas. Si el modelo tiene unas quintas paralelas, las repeticiones también las tendrán; y si el final del modelo no enlaza bien con el principio de la primera copia, el fallo volverá en todas. Trabaja con cuidado <strong>el modelo y su primer enlace</strong>: lo demás es copiar.</p>' },
    { t: 'practica', gen: 'progresiones-oido', nivel: 'mayor', n: 4, titulo: 'Reconoce la progresión' },

    { t: 'h2', h: 'Cómo escribir una' },
    { t: 'lista', ordenada: true, items: [
      'Escribe el modelo: dos acordes bien enlazados, con un soprano y un bajo que tengan dibujo propio.',
      'Decide el intervalo. Un grado hacia abajo o hacia arriba, o una tercera hacia abajo, son los más seguros.',
      'Copia cada voz a la nueva altura, respetando la escala, y revisa el enlace entre copias.',
      'Tras dos repeticiones, sal del patrón hacia una subdominante y cierra con una cadencia.',
    ] },
    { t: 'nota', tipo: 'resumen', h: '<p>Una secuencia repite un modelo a otra altura, con las notas de la escala. La de quintas descendentes recorre toda la tonalidad; la de Pachelbel baja por terceras; las ascendentes suman tensión. Dentro de ellas el patrón manda sobre la función, y bastan el modelo y dos repeticiones.</p>' },
  ],
  practica: [
    { gen: 'progresiones-oido', nivel: 'mayor' },
    { gen: 'progresiones-oido', nivel: 'menor' },
    { gen: 'cifrar', nivel: 'inversiones' },
    { gen: 'errores', nivel: 'paralelas' },
  ],
}
