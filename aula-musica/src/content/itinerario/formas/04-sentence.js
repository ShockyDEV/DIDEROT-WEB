export default {
  id: 'sentence',
  titulo: 'La sentence',
  resumen: 'La otra gran manera de organizar ocho compases: una idea breve, su repetición y un tramo final que la trocea y acelera hacia la cadencia. Esquema: (2 + 2) + 4.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'El período busca el equilibrio entre dos mitades. La <span class="termino">sentence</span> hace lo contrario: toma impulso y se lanza hacia el final. Se usa el nombre inglés porque la traducción directa, «frase», ya está ocupada y crearía confusión. Su esquema es (2 + 2) + 4: dos compases de idea, otros dos que la repiten y cuatro que la llevan a la cadencia.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=104
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:D
[V:1] "^~t:idea"d2 Ad | f2 d2 | "^~t:repetición"e2 Ae | g2 e2 | "^~t:fragmentación"f2 df | g2 eg | "^~t:cadencia"f2 ec | d4 |]
[V:2] "_~I"D,2 [F,A,]2 | D,2 [F,A,]2 | "_~V7"A,,2 [G,C]2 | A,,2 [G,C]2 | "_~I"D,2 [A,D]2 | "_~ii6"G,2 [B,E]2 | "_~I64"[A,,D,A,]2 "_~V7"[A,,E,G,]2 | "_~I""_~c:CAP"[D,F,A,]4 |]`, pie: 'La idea ocupa dos compases; en la fragmentación solo queda el primero de ellos, repetido a otra altura; en el compás 7 ya no queda ni eso.' },

    { t: 'nota', tipo: 'ojo', titulo: 'Los nombres', h: '<p>En los libros en alemán se llama <em>Satz</em>, y en algunas traducciones al español, simplemente «frase». Si lees que una «frase» de ocho compases se opone al período, el texto habla de la sentence.</p>' },

    { t: 'h2', h: 'Las dos partes' },
    { t: 'h3', h: 'Presentación (compases 1 a 4)' },
    { t: 'p', h: 'La <span class="termino">presentación</span> contiene la idea básica, de dos compases, y su repetición. Su tarea es que la recordemos, y por eso no lleva cadencia: la armonía se limita a confirmar la tonalidad. La repetición puede hacerse de tres maneras:' },
    { t: 'definiciones', items: [
      ['Literal', 'Las mismas notas, quizá con un pequeño cambio de ritmo. Es la más insistente.'],
      ['Sobre la misma armonía', 'El mismo dibujo desde otra nota del acorde, casi siempre más arriba. Gana tensión sin cambiar de acorde.'],
      ['Sobre la dominante', 'La idea en {I} recibe respuesta en {V} o {V7}, como en el primer ejemplo. Es la más habitual.'],
    ] },
    { t: 'partitura', ajustar: true, abc: `X:1
M:4/4
L:1/8
% tempo=132
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Em
[V:1] "^~t:idea"e2 B2 g2 e2 | f4 ^d4 | "^~t:repetición literal"e2 B2 g2 e2 | f4 ^d4 | "^~t:fragmentación"g2 e2 a2 f2 | b2 g2 a2 f2 | "^~t:cadencia"g4 f2 ^d2 | e8 |]
[V:2] "_~i"E,2 [G,B,]2 [G,B,]2 [G,B,]2 | "_~V"B,,2 [F,B,]2 [F,B,]2 [F,B,]2 | "_~i"E,2 [G,B,]2 [G,B,]2 [G,B,]2 | "_~V"B,,2 [F,B,]2 [F,B,]2 [F,B,]2 | "_~i"[E,G,B,]4 "_~iiø65"[A,,E,C]4 | "_~i6"[G,,E,B,]4 "_~V7"[B,,^D,A,]4 | "_~i64"[B,,E,G,]4 "_~V7"[B,,F,A,]4 | "_~i""_~c:CAP"[E,,B,,E,G,]8 |]`, pie: 'Repetición literal en Mi menor. Desde el compás 5 la unidad se reduce a medio compás, y los acordes pasan de uno por compás a dos.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=96
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:A
[V:1] "^~t:idea"A2 ce | e2 c2 | "^~t:repetición más aguda"c2 ea | a2 e2 | "^~t:fragmentación"f2 d2 | e2 c2 | "^~t:cadencia"dc BG | A4 |]
[V:2] "_~I"A,,2 [E,A,C]2 | A,,2 [E,A,C]2 | A,,2 [E,A,C]2 | A,,2 [E,A,C]2 | "_~IV"D,2 [F,A,]2 | "_~I6"C,2 [E,A,]2 | "_~V7"E,2 [B,D]2 | "_~I""_~c:CAP"[A,,E,A,C]4 |]`, pie: 'Cuatro compases sobre la tónica: la idea se repite desde el Do♯, otra nota del mismo acorde, y así alcanza el La agudo.' },

    { t: 'h3', h: 'Continuación (compases 5 a 8)' },
    { t: 'p', h: 'En la <span class="termino">continuación</span> la música se acelera sin que cambie el tempo. Intervienen tres recursos:' },
    { t: 'lista', items: [
      '<span class="termino">Fragmentación</span>: se toma solo un trozo de la idea y se repite. Las unidades pasan de dos compases a uno, o a medio.',
      '<strong>Ritmo armónico</strong> más rápido: los acordes cambian con más frecuencia.',
      '<span class="termino">Liquidación</span>: el motivo pierde poco a poco su personalidad y se disuelve en escalas, arpegios o notas de relleno que podrían estar en cualquier otra pieza.',
    ] },
    { t: 'p', h: 'Los tres conducen a la <strong>cadencia</strong>, que es la única de toda la sentence. La liquidación explica por qué los finales de muchas melodías se parecen tanto: cuando hay que cerrar, lo personal estorba.' },
    { t: 'p', h: 'En la tabla están las medidas habituales. Con un tempo rápido pueden duplicarse, (4 + 4) + 8, y la continuación se alarga o se acorta con facilidad. Lo que no cambia es el proceso: unidades cada vez más breves.' },
    { t: 'tabla', cabecera: ['Compases', 'Función', 'Longitud de las unidades'], filas: [
      ['1 y 2', 'idea básica', 'dos compases'],
      ['3 y 4', 'repetición', 'dos compases'],
      ['5 y 6', 'fragmentación', 'un compás o menos'],
      ['7 y 8', 'liquidación y cadencia', 'sin unidades reconocibles'],
    ] },

    { t: 'h2', h: 'La cadencia final' },
    { t: 'p', h: 'Lo normal es una auténtica perfecta, pero también puede ser una semicadencia, sobre todo cuando la sentence abre una obra larga y conviene dejar la puerta abierta. En ese caso suele seguir otra frase que la complete, o la misma sentence repetida con un final cerrado.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=108
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Cm
[V:1] "^~t:idea"c2 de | g4 | "^~t:repetición"=B2 cd | f4 | "^~t:fragmentación"e2 fg | f2 ga | "^~t:cadencia"a2 f2 | g4 |]
[V:2] "_~i"C,2 [G,E]2 | C,2 [G,E]2 | "_~V7"G,,2 [D,F,]2 | G,,2 [D,F,]2 | "_~i"C,2 [E,G,]2 | "_~iv"F,,2 [C,F,A,]2 | "_~iv6"A,,2 [C,F,]2 | "_~V""_~c:SC"[G,,D,=B,]4 |]`, pie: 'Sentence en Do menor que termina en semicadencia: el bajo baja del La♭ al Sol y la música se queda en la dominante.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>El modelo que citan casi todos los tratados es el comienzo de la Sonata para piano op. 2 n.º 1 de Beethoven, en Fa menor: idea en la tónica, respuesta en la dominante, fragmentos cada vez más cortos y semicadencia en el compás 8.</p>' },

    { t: 'h2', h: '¿Período o sentence?' },
    { t: 'p', h: 'Con el mismo material se puede construir cualquiera de los dos. Este es el motivo del primer ejemplo, ahora en forma de período. Escúchalos seguidos:' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=104
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:D
[V:1] "^~f:a"d2 Ad | f2 d2 | g2 e2 | c4 | "^~f:a'"d2 Ad | f2 d2 | g2 ec | d4 |]
[V:2] "_~I"D,2 [F,A,]2 | D,2 [A,D]2 | "_~ii6"G,2 [B,E]2 | "_~V""_~c:SC"A,,2 [E,A,]2 | "_~I"D,2 [F,A,]2 | D,2 [A,D]2 | "_~ii6"[G,,E,B,]2 "_~V7"[A,,E,G,]2 | "_~I""_~c:CAP"[D,F,A,]4 |]`, pie: 'La idea no vuelve en el compás 3, sino en el 5, después de una cadencia.' },
    { t: 'tabla', cabecera: ['', 'Período', 'Sentence'], filas: [
      ['Principio', 'equilibrio', 'empuje'],
      ['Esquema', '4 + 4', '(2 + 2) + 4'],
      ['Segunda mitad', 'vuelve a empezar', 'desarrolla lo anterior'],
      ['Ritmo armónico', 'parecido en las dos frases', 'se acelera hacia el final'],
    ] },
    { t: 'nota', tipo: 'clave', h: '<p>Dos preguntas bastan para distinguirlos. <strong>¿Cuándo vuelve la idea?</strong> En el compás 3, sentence; en el 5, período. <strong>¿Cuántas cadencias hay?</strong> Una al final, sentence; dos, período.</p>' },
    { t: 'pregunta', q: {
      enunciado: 'En un tema de ocho compases, los compases 3 y 4 repiten los compases 1 y 2 sobre {V7}. Los compases 5 y 6 usan solo el primer compás, y hay una única cadencia, en el 8. ¿Qué es?',
      opciones: ['Una sentence', 'Un período paralelo', 'Un período secuencial', 'Dos frases independientes'],
      correcta: 'Una sentence',
      explicacion: 'La idea se repite enseguida, después se fragmenta y solo hay una cadencia al final: (2 + 2) + 4.',
    } },
    { t: 'practica', gen: 'progresiones-oido', nivel: 'mayor', n: 4, titulo: 'Sigue la armonía hasta la cadencia' },
    { t: 'nota', tipo: 'resumen', h: '<p>La sentence presenta una idea de dos compases, la repite (igual, en otro nivel del acorde o sobre la dominante) y la continúa fragmentándola y liquidándola hasta una única cadencia. Si el período es equilibrio, la sentence es empuje.</p>' },
  ],
  practica: [
    { gen: 'progresiones-oido', nivel: 'menor' },
    { gen: 'cifrar', nivel: 'inversiones' },
    { gen: 'dictado-melodico', nivel: 'saltos' },
  ],
}
