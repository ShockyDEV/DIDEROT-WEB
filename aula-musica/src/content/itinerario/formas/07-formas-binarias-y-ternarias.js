export default {
  id: 'formas-binarias-y-ternarias',
  titulo: 'Formas binarias y ternarias',
  resumen: 'De la frase a la pieza completa: dos secciones que van y vuelven, tres secciones con contraste y regreso, el minueto con su trío y la pareja de estribillo y copla.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Las frases se agrupan en períodos, y los períodos, en <span class="termino">secciones</span>. Para describir la forma de una pieza se pone una letra mayúscula a cada sección: si vuelve la misma música, vuelve la letra; si vuelve cambiada, se le añade una comilla (A\'); si llega algo nuevo, se pasa a la letra siguiente.' },
    { t: 'p', h: 'Dos datos deciden casi todo: <strong>qué material se repite</strong> y <strong>en qué tonalidad acaba cada sección</strong>. Una sección que termina en la tónica está cerrada y podría ser el final de la pieza; una que termina en otra tonalidad obliga a seguir.' },

    { t: 'h2', h: 'Forma binaria' },
    { t: 'p', h: 'La <span class="termino">forma binaria</span> tiene dos secciones, A y B, y cada una suele repetirse. Es la forma de casi todas las danzas de las suites barrocas. Más que un contraste entre dos melodías es un viaje de ida y vuelta: A sale de la tónica y llega a la dominante (o al relativo mayor, si la pieza está en menor), y B regresa.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:3/4
L:1/8
% tempo=126
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:D
[V:1] "^~t:A"d2 f2 a2 | a3 g f2 | g2 e2 c2 | d6 | e2 ^g2 b2 | a4 e2 | d2 f2 ^g2 | a6 || "^~t:B"a2 g2 e2 | f4 d2 | b2 g2 d2 | e4 A2 | f3 g a2 | b3 a g2 | f2 d2 c2 | d6 |]
[V:2] "_~I"D,2 [A,D]2 [A,D]2 | D,2 [A,D]2 [A,D]2 | "_~V7"A,,2 [G,E]2 [G,E]2 | "_~p:I|La M|IV"D,2 [F,A,]2 [F,A,]2 | "_~V7"E,2 [B,D]2 E,2 | "_~I"A,,2 [A,C]2 [A,C]2 | "_~ii6"D,2 [B,D]2 "_~V7"[E,B,D]2 | "_~I""_~c:CAP"[A,,E,A,]6 || "_~m:Re M|V7"A,,2 [E,C]2 [E,C]2 | "_~I"D,2 [A,D]2 [A,D]2 | "_~IV"G,,2 [D,B,]2 [D,B,]2 | "_~V""_~c:SC"A,,2 [E,A,]2 [E,A,]2 | "_~I"D,2 [F,A,]2 [F,A,]2 | "_~IV"G,,2 [D,B,]2 [D,B,]2 | "_~I64"A,,2 [F,D]2 "_~V7"[A,,E,G,]2 | "_~I""_~c:CAP"[D,F,A,]6 |]`, pie: 'Aire de minueto en Re mayor. La sección A termina en La mayor (observa los Sol♯); en el compás 9 el Sol natural convierte ese La en dominante y la música vuelve.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V65 | I vi=[G]ii | V7 I', pie: 'El camino de una sección A, reducido a acordes: se afirma la tónica, un acorde común abre la puerta y la cadencia cae en la dominante.' },

    { t: 'h3', h: 'Binaria con retorno' },
    { t: 'p', h: 'Si en la segunda mitad de B reaparece el comienzo de A en la tónica, la forma se llama <span class="termino">binaria con retorno</span> o redondeada. Se escribe A, B A\'. Sigue siendo binaria porque el regreso es solo una parte de la segunda sección y se repite con ella.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=100
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Bb
[V:1] "^~t:A"d2 fd | B2 d2 | c2 ec | A2 F2 | d2 fd | B2 d2 | ec cA | B4 || "^~t:B"c2 Ac | f2 e2 | d2 Bd | c4 | "^~t:A'"d2 fd | B2 d2 | ec cA | B4 |]
[V:2] "_~I"B,,2 [F,B,]2 | B,,2 [F,B,]2 | "_~ii6"E,2 [G,C]2 | "_~V""_~c:SC"F,,2 [C,F,]2 | "_~I"B,,2 [F,B,]2 | B,,2 [F,B,]2 | "_~ii6"[E,G,C]2 "_~V7"[F,,C,E,]2 | "_~I""_~c:CAP"[B,,D,F,]4 || "_~V"F,,2 [F,C]2 | "_~V7"F,,2 [C,A,]2 | "_~I"B,,2 [F,B,]2 | "_~V""_~c:SC"F,2 [A,C]2 | "_~I"B,,2 [F,B,]2 | B,,2 [F,B,]2 | "_~ii6"[E,G,C]2 "_~V7"[F,,C,E,]2 | "_~I""_~c:CAP"[B,,D,F,]4 |]`, pie: 'La segunda sección empieza con cuatro compases apoyados en la dominante y termina con la segunda frase de A: 8 + (4 + 4).' },

    { t: 'h2', h: 'Forma ternaria' },
    { t: 'p', h: 'En la <span class="termino">forma ternaria</span>, A B A, las tres secciones son independientes. A está cerrada en la tónica; B contrasta con otra melodía y, muchas veces, con otro modo o tonalidad; después vuelve A, igual o adornada. Aquí no se trata de viajar, sino de salir a un paisaje distinto y volver a casa.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:6/8
L:1/8
% tempo=96
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Am
[V:1] "^~t:A"e2c A2c | d2A F2A | B^GB d2B | A6 || "^~t:B"g2e c2e | a2f c2f | g2f d2B | c6 || "^~t:A"e2c A2c | d2A F2A | B^GB d2B | A6 |]
[V:2] "_~i"A,,3 [E,A,C]3 | "_~iv"D,3 [F,A,]3 | "_~V7"E,3 [E,D]3 | "_~i""_~c:CAP"[A,,E,A,C]6 || "_~m:Do M|I"C,3 [E,G,C]3 | "_~IV"F,,3 [C,F,A,]3 | "_~V7"G,,3 [D,F,]3 | "_~I""_~c:CAP"[C,E,G,]6 || "_~m:La m|i"A,,3 [E,A,C]3 | "_~iv"D,3 [F,A,]3 | "_~V7"E,3 [E,D]3 | "_~i""_~c:CAP"[A,,E,A,C]6 |]`, pie: 'Ternaria en miniatura. Las tres secciones acaban en cadencia perfecta; B pasa al relativo mayor y cambia de color, pero conserva el ritmo.' },
    { t: 'p', h: 'Cuando las secciones son breves, de uno o dos períodos, también se habla de <span class="termino">forma lied</span>, por su parecido con las canciones. Es frecuente en los movimientos lentos y en las piezas para piano del siglo XIX. No hay que confundirla con el <em>Lied</em>, la canción alemana para voz y piano, que puede tener formas muy diversas.' },

    { t: 'p', h: 'Binaria con retorno y ternaria se confunden con facilidad, porque en las dos se oye A, algo distinto y A. Estos tres datos las separan:' },
    { t: 'tabla', cabecera: ['', 'Binaria con retorno', 'Ternaria'], filas: [
      ['Final de A', 'a menudo en otra tonalidad', 'cerrado, en la tónica'],
      ['Parte central', 'breve, hecha con ideas de A', 'sección propia, con tema nuevo'],
      ['Regreso', 'parte de A', 'A completa'],
    ] },

    { t: 'h3', h: 'Minueto y trío' },
    { t: 'p', h: 'El <span class="termino">minueto</span> de las sinfonías y cuartetos clásicos es una forma dentro de otra: una gran ternaria cuyas secciones son, cada una, una pequeña binaria, casi siempre con retorno. El <span class="termino">trío</span>, más ligero, hace de B. Se llama así porque en su origen lo tocaban solo tres instrumentos.' },
    { t: 'tabla', cabecera: ['Sección', 'Contenido', 'Papel'], filas: [
      ['Minueto', '‖: a :‖: b a\' :‖', 'A'],
      ['Trío', '‖: c :‖: d c\' :‖', 'B'],
      ['Minueto <em>da capo</em>', 'a, b a\', sin repeticiones', 'A'],
    ], pie: 'La indicación <em>da capo</em>, «desde el principio», ahorra escribir otra vez la primera sección.' },
    { t: 'pregunta', q: {
      enunciado: 'Una pieza tiene dos secciones que se repiten. La primera acaba en la dominante; la segunda empieza con material nuevo y termina recuperando el comienzo en la tónica. ¿Qué forma es?',
      opciones: ['Binaria con retorno', 'Ternaria A B A', 'Binaria simple', 'Minueto y trío'],
      correcta: 'Binaria con retorno',
      explicacion: 'El comienzo vuelve, pero dentro de la segunda sección y sin separarse de ella. Además, A no está cerrada en la tónica, como exigiría una ternaria.',
    } },
    { t: 'practica', gen: 'compas-oido', nivel: 'unico', n: 4, titulo: 'Minueto, marcha o vals: reconoce el compás' },

    { t: 'h2', h: 'Estribillo y copla' },
    { t: 'p', h: 'La canción tradicional alterna dos secciones con papeles muy claros. El <span class="termino">estribillo</span> vuelve siempre con la misma letra y la misma música; la <span class="termino">copla</span> repite la música y cambia la letra. El estribillo suele cerrar; la copla, a menudo, queda abierta para que el coro entre. La copla suele cantarla un solista; el estribillo, todos. Así están hechos muchos villancicos.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=96
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Dm
[V:1] "^~t:estribillo"A2 dd | fe d2 | eg e^c | d4 || "^~t:copla"f2 ff | g2 fe | d2 B2 | A4 |]
[V:2] "_~i"D,2 [F,A,]2 | D,2 [F,A,]2 | "_~V7"A,,2 [E,G,]2 | "_~i""_~c:CAP"[D,F,A,]4 || "_~III"F,,2 [C,F,A,]2 | "_~VII"C,2 [G,C]2 | "_~iv"G,,2 [D,G,]2 | "_~V""_~c:SC"A,,2 [E,A,^C]2 |]`, pie: 'La copla se asoma al relativo mayor ({III}) y termina en la dominante: pide el estribillo.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>Analiza <a href="#/analisis/los-peces-en-el-rio"><em>Los peces en el río</em></a> con esta idea en la cabeza: cuatro frases de estribillo, dos de copla y vuelta a empezar.</p>' },
    { t: 'nota', tipo: 'resumen', h: '<p>Binaria: dos secciones, ida a otra tonalidad y vuelta; con retorno, si al final reaparece A. Ternaria: A cerrada, B en contraste y A otra vez. El minueto con trío es una ternaria hecha de binarias. Estribillo y copla son las dos secciones de la canción tradicional.</p>' },
  ],
  practica: [
    { gen: 'tonos-vecinos', nivel: 'vecinas' },
    { gen: 'tonos-vecinos', nivel: 'pivote' },
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'compas-oido', nivel: 'unico' },
  ],
}
