export default {
  id: 'segunda-inversion',
  titulo: 'La segunda inversión: el acorde de cuarta y sexta',
  resumen: 'Por qué la tríada con la quinta en el bajo es inestable y los cuatro únicos usos en los que se escribe: cadencial, de paso, de floreo y arpegiada.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Queda una nota por llevar al bajo: la quinta. El resultado es la <span class="termino">segunda inversión</span>, que se cifra con las cifras 6 y 4 porque sobre el bajo hay una sexta y una cuarta. En Do mayor, {I64} es Sol en el bajo, con Do y Mi por encima.' },
    { t: 'acordes', tono: 'C', acordes: ['I', 'I6', 'I64'], pie: 'El mismo acorde en sus tres estados. Escúchalos seguidos: el primero descansa, el segundo avanza y el tercero queda en vilo.' },

    { t: 'h2', h: 'Un acorde que no se sostiene solo' },
    { t: 'p', h: 'Podría pensarse que, si {I6} es una versión ligera de {I}, la segunda inversión será otra más. No lo es. Una <span class="termino">cuarta</span> medida desde el bajo se ha tratado durante siglos como una disonancia: el oído tiende a tomar la nota grave por fundamental y la nota que está una cuarta más arriba le parece fuera de sitio, como si quisiera bajar a la tercera. Con Sol en el bajo, el Do pide ir a Si, y el Mi lo acompaña bajando a Re.' },
    { t: 'nota', tipo: 'clave', h: '<p>Una cuarta y sexta no se usa como acorde libre. Solo aparece en <strong>cuatro situaciones</strong>, y en todas el bajo se comporta de una manera muy precisa. Si no reconoces ninguna de las cuatro, cambia de acorde.</p>' },
    { t: 'p', h: 'En todas vale la misma regla de duplicación: <strong>se duplica el bajo</strong>, es decir, la quinta. Es la nota estable; las otras dos son las que se mueven.' },

    { t: 'h2', h: 'La cadencial' },
    { t: 'p', h: 'Es la más importante. Justo antes del {V} de una cadencia, sobre el mismo bajo, aparece {I64}. Sus dos notas móviles caen después por grado: la sexta baja a la quinta y la cuarta a la tercera del {V}. Es una dominante que se hace esperar.' },
    { t: 'ejemplo', tono: 'C', prog: 'I IV | I64 V | I', final: 'R', pie: 'El bajo llega a Sol y se queda. Encima, Do y Mi bajan a Si y Re: la tensión se afloja en dos pasos.' },
    { t: 'p', h: 'La colocación en el compás es esencial: {I64} va siempre en un tiempo <strong>más fuerte</strong> que el {V} al que resuelve. Al revés no funciona, porque el peso caería sobre la resolución y no sobre la tensión.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Aunque se cifre {I64}, este acorde no da reposo: pertenece a la dominante. Por eso muchos libros no le ponen un I, sino un V con las cifras 6-4 y 5-3 seguidas. Las dos maneras describen lo mismo.</p>' },

    { t: 'h2', h: 'La de paso' },
    { t: 'p', h: 'El bajo recorre tres notas seguidas de la escala y la del medio lleva la cuarta y sexta. Lo habitual es que una un acorde con su propia primera inversión: {V64} entre {I} e {I6}, o {I64} entre {IV} y {IV6}. Va en tiempo débil y apenas se percibe como acorde: es el resultado de unas voces que se mueven.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V64 | I6', pie: 'El bajo sube Do, Re, Mi mientras el soprano baja Mi, Re, Do: las dos voces se intercambian las notas. El contralto no se mueve y el tenor baja a la sensible y vuelve.' },
    { t: 'p', h: 'Hace el mismo trabajo que el {viio6} de la lección anterior. El {viio6} empuja un poco más hacia la tónica; el {V64} es más neutro.' },

    { t: 'h2', h: 'La de floreo' },
    { t: 'p', h: 'Aquí el bajo no se mueve. Dos de las voces superiores suben un grado y regresan, y en ese momento forman una cuarta y sexta sobre la nota tenida. También se la llama <span class="termino">de amplificación</span>, porque sirve para alargar un acorde dándole algo de vida: {I}–{IV64}–{I}, o {V}–{I64}–{V}.' },
    { t: 'ejemplo', tono: 'D', prog: 'I IV64 | I V | I', inicio: '3', pie: 'El bajo mantiene el Re durante tres acordes. El soprano y el tenor suben un grado y vuelven. La cadencia viene después.' },

    { t: 'h2', h: 'La arpegiada' },
    { t: 'p', h: 'La armonía no cambia, pero el bajo salta por las notas del acorde. Es el acompañamiento de los valses, las marchas y muchas canciones: fundamental en un compás, quinta en el siguiente. Como el oído ya ha escuchado la fundamental, la guarda en la memoria y la inversión no molesta.' },
    { t: 'partitura', ancho: 620, abc: `X:1
M:3/4
L:1/4
% tempo=126
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] e2 c | g2 e | d2 B | c3 |]
[V:2] "_~I"C, [E,G,] [E,G,] | "_~I64"G,, [E,G,] [E,G,] | "_~V"G,, [D,G,] [D,G,] | "_~I"C,3 |]`, pie: 'Un comienzo de vals. En el segundo compás el bajo toma el Sol, pero la armonía sigue siendo Do mayor.' },
    { t: 'pregunta', q: {
      enunciado: 'En Re mayor, ¿cómo se escribe la cuarta y sexta cadencial?',
      opciones: ['La en el bajo, y el La duplicado', 'Re en el bajo, y el Re duplicado', 'La en el bajo, y el Fa♯ duplicado', 'Fa♯ en el bajo, y el La duplicado'],
      correcta: 'La en el bajo, y el La duplicado',
      explicacion: 'Es {I64}: la tríada Re, Fa♯, La con la quinta en el bajo, que además se duplica. Después Re baja a Do♯ y Fa♯ baja a Mi, mientras el La se queda.',
    } },

    { t: 'h2', h: 'Las cuatro, de un vistazo' },
    { t: 'tabla', cabecera: ['Tipo', 'Qué hace el bajo', 'Dónde va'], filas: [
      ['Cadencial', 'se queda: pasa a ser la fundamental del {V}', 'tiempo fuerte'],
      ['De paso', 'sigue por grados en la misma dirección', 'tiempo débil'],
      ['De floreo', 'se mantiene antes, durante y después', 'tiempo débil'],
      ['Arpegiada', 'salta dentro del mismo acorde', 'cualquiera'],
    ] },
    { t: 'ejemplo', tono: 'Bb', prog: 'I IV64 | I V64 | I6 IV | I64 V | I', final: 'R', pie: 'Tres cuartas y sextas en una frase. Antes de leer el cifrado, intenta decir de qué tipo es cada una mirando solo el bajo.' },
    { t: 'practica', gen: 'cifrar', nivel: 'inversiones', n: 5, titulo: 'Cifra acordes invertidos' },
    { t: 'nota', tipo: 'resumen', h: '<p>La cuarta sobre el bajo hace inestable a la segunda inversión, que solo se usa en cuatro casos: cadencial, de paso, de floreo y arpegiada. Se duplica siempre el bajo. La cadencial va en tiempo fuerte, resuelve en {V} y forma parte de la dominante, no de la tónica.</p>' },
  ],
  practica: [
    { gen: 'cifrar', nivel: 'inversiones' },
    { gen: 'triadas', nivel: 'inversion' },
    { gen: 'cadencias', nivel: 'oir' },
  ],
}
