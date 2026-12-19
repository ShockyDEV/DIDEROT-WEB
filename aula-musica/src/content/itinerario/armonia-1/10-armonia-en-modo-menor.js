export default {
  id: 'armonia-en-modo-menor',
  titulo: 'La armonía en modo menor',
  resumen: 'Los acordes del modo menor, por qué la dominante necesita una alteración, cómo evitar la segunda aumentada y qué es la tercera de picardía.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Todo lo que has aprendido en modo mayor vale también en menor: las funciones, las cadencias, las inversiones, las duplicaciones. Solo hay una cosa que el modo menor no trae de serie, y es justo la que hace funcionar la dominante: la <span class="termino">sensible</span>.' },
    { t: 'p', h: 'En la escala menor natural, el séptimo grado está a un tono de la tónica, no a un semitono. En La menor es Sol, y Sol no empuja hacia La. La solución es subirlo: Sol♯. La escala que resulta se llama <span class="termino">menor armónica</span>, porque nace de las necesidades de los acordes.' },
    { t: 'escala', tono: 'Am', forma: 'armonica', pie: 'La menor armónica. Entre el 6.º y el 7.º grado (Fa y Sol♯) queda un hueco de tono y medio: una segunda aumentada.' },

    { t: 'h2', h: 'Los acordes' },
    { t: 'acordes', tono: 'Am', acordes: ['i', 'iio', 'III', 'iv', 'V', 'VI', 'viio'], pie: 'Las tríadas de La menor. {i} y {iv} son menores; {III}, {V} y {VI}, mayores; {iio} y {viio}, disminuidas.' },
    { t: 'p', h: 'Las minúsculas y mayúsculas del cifrado siguen diciendo si el acorde es menor o mayor. La sensible no está en la armadura, así que <strong>hay que escribir la alteración cada vez</strong>. ¿En qué acordes? Solo en los de dominante:' },
    { t: 'lista', items: [
      'Con séptimo grado <strong>elevado</strong>: {V}, {V7} y sus inversiones, y {viio6}.',
      'Con séptimo grado <strong>natural</strong>: {III}, donde es la quinta y no tiene que subir a la tónica, y {VII}, una tríada mayor sobre ese séptimo grado que suele llevar a {III}.',
    ] },
    { t: 'nota', tipo: 'ojo', h: '<p>Olvidar la alteración es el error más repetido en este modo. Sin ella sale un {v} menor, que no tiene sensible ni tritono y no conduce a la tónica. Antes de dar por terminado un ejercicio, busca todas las dominantes y comprueba que llevan su sostenido o su becuadro.</p>' },
    { t: 'ejemplo', tono: 'Am', prog: 'i iio6 | i64 V7 | i', final: 'R', pie: 'Una cadencia completa en La menor. El {iio6} hace de subdominante: como es un acorde disminuido, va en primera inversión y con la tercera duplicada, igual que el {viio6}.' },
    { t: 'pregunta', q: {
      enunciado: '¿Qué notas forman el acorde {V} de Mi menor?',
      opciones: ['Si, Re♯, Fa♯', 'Si, Re, Fa♯', 'Si, Re♯, Fa', 'Mi, Sol, Si'],
      correcta: 'Si, Re♯, Fa♯',
      explicacion: 'La dominante de Mi es Si. La armadura da Fa♯, pero el Re hay que elevarlo: Re♯ es la sensible de Mi.',
    } },

    { t: 'h2', h: 'La segunda aumentada' },
    { t: 'p', h: 'El sexto grado y la sensible son vecinos en el pentagrama, pero están separados por tono y medio. Una voz que pase de uno a otro canta una <span class="termino">segunda aumentada</span>, uno de los saltos prohibidos: cuesta afinarlo y da un color exótico que aquí no buscamos. El peligro aparece cada vez que un acorde con sexto grado ({iv}, {iio6}, {VI}) precede a la dominante.' },
    { t: 'p', h: 'Se evita con una sola norma, que además respeta las tendencias de cada nota: <strong>el sexto grado baja a la quinta</strong> y <strong>a la sensible se llega desde otra nota</strong>, la tónica o el segundo grado.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i iv | V i', inicio: '3', pie: 'En el {iv}, el Fa está en el tenor y baja a Mi. La sensible la alcanza el contralto desde La: La, Sol♯, La.' },
    { t: 'p', h: 'El otro lugar delicado es la cadencia rota, {V}–{VI}. El bajo sube un semitono, la sensible sube con él, y las otras dos voces bajan. Como en el modo mayor, el {VI} queda con la tercera duplicada.' },
    { t: 'ejemplo', tono: 'Dm', prog: 'i iv | V VI | iio6 V7 | i', final: 'R', pie: 'Re menor, con sensible Do♯. Sigue el tenor en el segundo compás: Do♯ sube a Re aunque el final se aplace.' },

    { t: 'h3', h: 'Cuando la melodía sube y cuando baja' },
    { t: 'p', h: 'Si una voz tiene que recorrer la escala de la quinta a la tónica, se suben los dos grados, el sexto y el séptimo, y el hueco desaparece. Al bajar ya no hace falta la sensible, y se vuelve a las notas naturales. Es la escala <span class="termino">menor melódica</span>.' },
    { t: 'partitura', ancho: 560, abc: `X:1
M:4/4
L:1/4
% tempo=96
K:Am clef=treble
"^~t:al subir"E ^F ^G A | "^~t:al bajar"A =G =F E |]`, pie: 'De Mi a La y vuelta. Ni al subir ni al bajar hay segundas aumentadas.' },
    { t: 'p', h: 'En el bajo, ese descenso es una de las líneas más conocidas de la historia: de la tónica a la dominante por grados, con el séptimo natural. Ahí sí tiene sentido el {v} menor, en primera inversión y como acorde de paso.' },
    { t: 'ejemplo', tono: 'Dm', prog: 'i v6 | iv6 V', pie: 'El bajo baja Re, Do, Si♭, La. El Do es natural porque la voz desciende; la sensible, Do♯, espera al último acorde. La frase acaba en semicadencia.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>Ese bajo descendente se asoció en el Barroco a los lamentos: es el que se repite, con notas cromáticas intercaladas, en el «Lamento de Dido» de Purcell. En el flamenco la misma línea lleva acordes en estado fundamental, {i}–{VII}–{VI}–{V}: es la cadencia andaluza.</p>' },
    { t: 'practica', gen: 'cifrar', nivel: 'menor', n: 5, titulo: 'Cifra acordes en modo menor' },

    { t: 'h2', h: 'La tercera de picardía' },
    { t: 'p', h: 'Una pieza en modo menor puede terminar con un acorde de tónica <strong>mayor</strong>. Basta con subir un semitono la tercera del último {i}. Esa nota se llama <span class="termino">tercera de picardía</span>, y su efecto es el de una luz que se enciende en el último momento.' },
    { t: 'ejemplo', tono: 'Gm', prog: 'i iio6 | V7 I', final: 'R', pie: 'Sol menor con final en Sol mayor. El tenor baja de Do a Si natural, en lugar de Si♭.' },
    { t: 'p', h: 'Fue muy habitual en el Renacimiento y en el Barroco, y muchos corales de Bach en modo menor acaban así. No cambia la tonalidad de la pieza: es un color del acorde final.' },
    { t: 'nota', tipo: 'resumen', h: '<p>En menor, los acordes de dominante llevan el séptimo grado elevado, y esa alteración se escribe siempre. El sexto grado baja y a la sensible se llega desde la tónica o el segundo grado, para evitar la segunda aumentada. Al descender se usa el séptimo natural. La tercera de picardía convierte en mayor el último acorde.</p>' },
  ],
  practica: [
    { gen: 'cifrar', nivel: 'menor' },
    { gen: 'escalas', nivel: 'ver' },
    { gen: 'progresiones-oido', nivel: 'menor' },
    { gen: 'funciones', nivel: 'unico' },
  ],
}
