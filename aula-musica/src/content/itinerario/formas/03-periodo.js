export default {
  id: 'periodo',
  titulo: 'El período',
  resumen: 'Dos frases de cuatro compases que se necesitan: antecedente y consecuente. Sus tres tipos (paralelo, secuencial y contrastante) y qué ocurre cuando el segundo final cae en otra tonalidad.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Un <span class="termino">período</span> es la unión de un antecedente y un consecuente. Su medida típica es 4 + 4 compases, y su principio es el <strong>equilibrio</strong>: dos mitades de la misma longitud, una que deja la música abierta y otra que la cierra. Es la construcción preferida de las melodías que se recuerdan fácilmente. Si el tempo es rápido, cada frase puede ocupar ocho compases y el período, dieciséis: cambia la escritura, no la proporción.' },
    { t: 'tabla', cabecera: ['Compases', 'Frase', 'Qué hace', 'Cadencia habitual'], filas: [
      ['1 a 4', 'antecedente', 'presenta la idea y la deja en suspenso', 'semicadencia'],
      ['5 a 8', 'consecuente', 'retoma o responde, y concluye', 'auténtica perfecta'],
    ] },
    { t: 'p', h: 'La pareja de cadencias define el período. El <em>tipo</em> depende de otra cosa: de cómo empieza el consecuente en relación con el antecedente. Hay tres posibilidades.' },

    { t: 'h2', h: 'Período paralelo' },
    { t: 'p', h: 'En el <span class="termino">período paralelo</span> las dos frases empiezan igual. Es, con mucha diferencia, el más frecuente: al oír otra vez el comienzo, el oyente sabe que ha llegado la segunda mitad y espera un final distinto.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:3/4
L:1/8
% tempo=126
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Bb
[V:1] "^~f:a"F2 B2 d2 | d4 B2 | c2 e2 c2 | c6 | "^~f:a'"F2 B2 d2 | d4 B2 | c2 e2 A2 | B6 |]
[V:2] "_~I"B,,2 [F,B,D]2 [F,B,D]2 | B,,2 [F,B,D]2 [F,B,D]2 | "_~ii6"E,2 [G,C]2 [G,C]2 | "_~V""_~c:SC"F,2 [A,C]2 [A,C]2 | "_~I"B,,2 [F,B,D]2 [F,B,D]2 | B,,2 [F,B,D]2 [F,B,D]2 | "_~ii6"E,2 [G,C]2 "_~V7"[F,,C,E,]2 | "_~I""_~c:CAP"[B,,D,F,]6 |]`, pie: 'Los compases 5 y 6 repiten los compases 1 y 2. En el 7 basta con cambiar una nota, Do por La, para que la frase gire hacia la tónica.' },
    { t: 'p', h: 'El paralelismo admite grados. El consecuente puede ser:' },
    { t: 'lista', items: [
      '<strong>Casi literal</strong>: solo cambia lo necesario para la cadencia, como en el ejemplo.',
      '<strong>Octavado</strong>: la misma melodía, una octava más arriba o más abajo.',
      '<strong>Variado</strong>: con notas de adorno, otro acompañamiento u otros acordes.',
      '<strong>En la dominante</strong>: el motivo reaparece adaptado al {V} y desde allí vuelve a casa.',
    ] },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=84
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~f:a"e2 c2 | d2 B2 | c2 A2 | d4 | "^~f:a'"ef ec | de dB | cA dB | c4 |]
[V:2] "_~I"C,2 [E,G,]2 | "_~V6"B,,2 [D,G,]2 | "_~vi"A,,2 [C,E,A,]2 | "_~V""_~c:SC"G,,2 [D,G,B,]2 | "_~I"C,2 [E,G,]2 | "_~V6"B,,2 [D,G,]2 | "_~ii65"[F,A,D]2 "_~V7"[G,,D,F,]2 | "_~I""_~c:CAP"[C,E,G,]4 |]`, pie: 'Período paralelo variado. El consecuente llena las negras con notas vecinas, pero las notas principales, Mi, Do, Re, Si, Do, La, siguen en su sitio.' },

    { t: 'p', h: 'Escribir un período paralelo es más fácil de lo que parece:' },
    { t: 'lista', ordenada: true, items: [
      'Inventa cuatro compases que se detengan en {V}, con el 2.º grado en la melodía.',
      'Copia los dos primeros como compases 5 y 6.',
      'Rehaz el compás 7 para que pase por {V7}, con la sensible o el 2.º grado arriba.',
      'Termina en la tónica, en la melodía y en el bajo, para que la cadencia sea perfecta.',
    ] },

    { t: 'h2', h: 'Período secuencial' },
    { t: 'p', h: 'En el <span class="termino">período secuencial</span> el consecuente transporta el antecedente a otro grado, casi siempre una segunda más arriba o más abajo. El parecido se mantiene, aunque el comienzo suena ahora sobre otro acorde, con más impulso que en una repetición.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=100
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:G
[V:1] "^~f:a"G2 Bd | g2 d2 | e2 c2 | A4 | "^~f:a'"A2 ce | a2 e2 | f2 d2 | g4 |]
[V:2] "_~I"G,,2 [D,G,B,]2 | G,,2 [B,,D,G,]2 | "_~IV"C,2 [E,G,]2 | "_~V""_~c:SC"D,2 [F,A,]2 | "_~ii"A,,2 [E,A,C]2 | A,,2 [C,E,A,]2 | "_~V7"D,2 [A,C]2 | "_~I""_~c:CAP"[G,,D,G,B,]4 |]`, pie: 'Los compases 5 a 7 son los compases 1 a 3 un grado más arriba: la tónica se cambia por {ii}, y la subdominante, por {V7}.' },

    { t: 'h2', h: 'Período contrastante' },
    { t: 'p', h: 'En el <span class="termino">período contrastante</span> el consecuente trae una melodía nueva. Es el menos habitual, porque renuncia a la señal más clara. Para que las dos frases sigan sonando como pareja conviene que compartan algo: el compás, el acompañamiento, un ritmo. Y, sobre todo, que sus cadencias se respondan.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:6/8
L:1/8
% tempo=108
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] "^~f:a"c2A F2A | c3 A3 | d2B F2B | G6 | "^~f:b"GAB cde | f3 c3 | d2B G2E | F6 |]
[V:2] "_~I"F,,3 [C,F,A,]3 | F,,3 [C,F,A,]3 | "_~IV"B,,3 [D,F,B,]3 | "_~V""_~c:SC"C,3 [E,G,C]3 | "_~V7"C,3 [G,B,]3 | "_~I"F,3 [A,C]3 | "_~ii6"[B,,D,G,]3 "_~V7"[C,G,B,]3 | "_~I""_~c:CAP"[F,,C,F,A,]6 |]`, pie: 'La frase a se mece por arpegios; la b sube por grados. El ritmo de negra y corchea vuelve en el compás 7 y las une.' },
    { t: 'nota', tipo: 'truco', h: '<p>Para clasificar un período solo hay que comparar dos compases: el 1 y el 5. Si coinciden, es paralelo; si el 5 es el 1 transportado, secuencial; si no se parecen, contrastante. El resto de la frase importa menos.</p>' },

    { t: 'h2', h: 'Período modulante' },
    { t: 'p', h: 'Cualquiera de los tres puede ser además <span class="termino">modulante</span>: el consecuente cierra con una cadencia auténtica, pero en otra tonalidad. En modo mayor el destino más corriente es la dominante; en modo menor, el relativo mayor. La frase termina, y la pieza no: hará falta más música para volver.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:3/4
L:1/8
% tempo=112
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~f:a"e3 d c2 | f3 e d2 | e2 g2 e2 | d6 | "^~f:a'"e3 d c2 | c3 B A2 | A2 d2 ^F2 | G6 |]
[V:2] "_~I"C,2 [E,G,]2 [E,G,]2 | "_~V7"G,,2 [F,B,]2 [F,B,]2 | "_~I"C,2 [E,G,]2 [E,G,]2 | "_~V""_~c:SC"G,,2 [D,G,B,]2 [D,G,B,]2 | "_~I"C,2 [E,G,]2 [E,G,]2 | "_~p:vi|Sol M|ii"A,,2 [E,A,C]2 [E,A,C]2 | "_~V7"D,2 [A,C]2 [A,C]2 | "_~I""_~c:CAP"[G,,D,G,B,]6 |]`, pie: 'Paralelo y modulante. El acorde de La menor es {vi} en Do mayor y {ii} en Sol mayor; el Fa♯ del compás 7, sensible de Sol, confirma el cambio.' },
    { t: 'p', h: 'Compara el final de las dos frases: las dos acaban sobre un acorde de Sol mayor, pero no suenan igual. En el compás 4 Sol es una dominante que espera; en el 8, una tónica que descansa. La diferencia está en el acorde anterior.' },
    { t: 'pregunta', q: {
      enunciado: 'Un período en Re mayor hace semicadencia en el compás 4. El compás 5 repite el 1, y en el 8 hay una cadencia auténtica perfecta en La mayor. ¿Cómo se describe?',
      opciones: ['Paralelo y modulante', 'Secuencial y modulante', 'Paralelo, sin modulación', 'Contrastante y modulante'],
      correcta: 'Paralelo y modulante',
      explicacion: 'El consecuente empieza como el antecedente, así que es paralelo. Termina con una cadencia en La mayor, la dominante: modula.',
    } },
    { t: 'practica', gen: 'cadencias', nivel: 'ver', n: 4, titulo: 'Identifica la cadencia que cierra la frase' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>Dos períodos paralelos muy conocidos te esperan en la sección Análisis: el tema de la <a href="#/analisis/oda-a-la-alegria"><em>Oda a la alegría</em></a>, de Beethoven, y el de la <a href="#/analisis/sonata-k331">Sonata K. 331</a>, de Mozart. Compara en los dos el compás 1 con el 5, y el 4 con el 8.</p>' },
    { t: 'nota', tipo: 'resumen', h: '<p>Período es antecedente más consecuente, normalmente 4 + 4, con la segunda cadencia más fuerte que la primera. Según cómo empiece el consecuente es paralelo (igual), secuencial (transportado) o contrastante (distinto). Si acaba en otra tonalidad, es además modulante.</p>' },
  ],
  practica: [
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'progresiones-oido', nivel: 'mayor' },
    { gen: 'tonos-vecinos', nivel: 'pivote' },
    { gen: 'dictado-melodico', nivel: 'saltos' },
  ],
}
