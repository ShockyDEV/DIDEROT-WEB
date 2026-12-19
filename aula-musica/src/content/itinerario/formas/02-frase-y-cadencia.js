export default {
  id: 'frase-y-cadencia',
  titulo: 'La frase y la cadencia',
  resumen: 'Cómo se reconoce una frase musical, en qué partes se divide y por qué la cadencia funciona como los signos de puntuación. Antecedente y consecuente: preguntar y responder.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Un motivo es una palabra; con varias se forma una oración. En música la llamamos <span class="termino">frase</span>: una unidad con sentido propio que camina hacia un punto de reposo. Ese reposo, la cadencia, es lo que la delimita. Para encontrar las frases de una pieza no se cuentan compases: se buscan cadencias.' },
    { t: 'p', h: 'Dicho esto, en la música clásica y en la tradicional la medida más corriente es de <strong>cuatro compases</strong>, u ocho si el tempo es rápido. Viene del baile y del canto: es más o menos lo que dura una respiración.' },

    { t: 'h2', h: 'Frase y semifrase' },
    { t: 'p', h: 'La frase suele partirse en dos mitades, las <span class="termino">semifrases</span>. La primera plantea un gesto; la segunda lo completa y conduce a la cadencia. Entre ambas hay a menudo una pequeña respiración, pero no una cadencia: si cantas solo la primera mitad, notarás que falta algo.' },
    { t: 'partitura', abc: `X:1
M:3/4
L:1/8
% tempo=108
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:G
[V:1] "^~t:1.ª semifrase"B3 c d2 | e3 d c2 | "^~t:2.ª semifrase"B2 d2 G2 | A6 |]
[V:2] "_~I"G,,2 [D,G,B,]2 [D,G,B,]2 | "_~IV"C,2 [E,G,]2 [E,G,]2 | "_~I6"B,,2 [G,D]2 [G,D]2 | "_~V""_~c:SC"D,2 [F,A,]2 [F,A,]2 |]`, pie: 'Una frase de cuatro compases en Sol mayor. La línea sube hasta el Mi, su nota más aguda, y baja hasta detenerse en el La, sobre la dominante.' },
    { t: 'p', h: 'Fíjate en el dibujo. Muchas frases tienen forma de arco: suben hacia un <span class="termino">punto culminante</span> y descienden hacia la cadencia. Ese punto suele aparecer una sola vez, y casi nunca al principio.' },

    { t: 'p', h: 'Para localizar las frases de una partitura, sigue este orden:' },
    { t: 'lista', ordenada: true, items: [
      'Canta la melodía y apunta dónde respirarías.',
      'Comprueba si ahí hay una nota larga, un silencio o un cambio de dibujo.',
      'Mira los dos últimos acordes. Si forman una cadencia, has encontrado el final de una frase; si no, seguramente es el de una semifrase.',
    ] },

    { t: 'h3', h: 'La frase no empieza en la barra' },
    { t: 'p', h: 'Las barras de compás miden el tiempo, no las frases. Si la melodía entra en anacrusa, es normal que todas las unidades siguientes también lo hagan, y el corte caerá en mitad del compás.' },
    { t: 'partitura', abc: `X:1
M:2/4
L:1/8
% tempo=92
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] "^~t:1.ª"C2 | F2 AF | E2 "^~t:2.ª"C2 | A2 cA | G2 |]
[V:2] z2 | "_~I"F,,2 [C,F,A,]2 | "_~V7"C,2 [G,B,]2 | "_~I"F,,2 [C,F,A,]2 | "_~V""_~c:SC"[C,G,]2 |]`, pie: 'Las dos semifrases empiezan en la segunda parte del compás, con el mismo Do. El último compás queda incompleto porque la anacrusa le ha tomado un tiempo prestado.' },

    { t: 'h2', h: 'La cadencia como puntuación' },
    { t: 'p', h: 'No todas las frases terminan con la misma fuerza. Igual que en un texto, hay comas, puntos y puntos suspensivos, y quien los decide es la armonía junto con la última nota de la melodía.' },
    { t: 'tabla', cabecera: ['Cadencia', 'Signo', 'Efecto'], filas: [
      ['Semicadencia: se para en {V}', 'coma', 'queda abierta; pide continuación'],
      ['Rota: {V}–{vi}', 'puntos suspensivos', 'el final se aplaza'],
      ['Auténtica imperfecta: {V}–{I} sin la tónica en la melodía', 'punto y seguido', 'reposa, pero admite más'],
      ['Auténtica perfecta: {V}–{I} con la tónica en la melodía', 'punto y aparte', 'cierra'],
    ] },
    { t: 'partitura', ajustar: true, abc: `X:1
M:4/4
L:1/8
% tempo=104
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:D
[V:1] F2 A2 d2 B2 | c8 | B2 d2 c4 | d8 | B2 d2 c2 e2 | f8 | B2 d2 c4 | d8 |]
[V:2] "_~I"D,2 [F,A,]2 "_~IV6"[B,,G,D]4 | "_~V""_~c:SC"[A,,E,A,]8 | "_~IV"[G,,D,B,]4 "_~V7"[A,,G,]4 | "_~vi""_~c:CR"[B,,F,]8 | "_~IV"[G,,D,B,]4 "_~V7"[A,,G,]4 | "_~I""_~c:CAI"[D,F,A,]8 | "_~IV"[G,,D,B,]4 "_~V7"[A,,G,]4 | "_~I""_~c:CAP"[D,F,A,]8 |]`, pie: 'Cuatro finales seguidos. En los compases 4 y 8 la melodía es idéntica: solo el bajo decide si la música sigue en el aire o termina.' },
    { t: 'p', h: 'Cantar la última nota ayuda a distinguirlas. El 2.º y el 7.º grado dejan la frase en el aire; el 3.º y el 5.º descansan a medias; la tónica cierra del todo, pero solo si el bajo también ha llegado a ella.' },
    { t: 'pregunta', q: {
      enunciado: 'Una frase en Si♭ mayor descansa en un acorde de Fa mayor, sin alteraciones nuevas. ¿Qué signo de puntuación le corresponde?',
      opciones: ['Una coma: es una semicadencia', 'Un punto: es una cadencia auténtica', 'Puntos suspensivos: es una cadencia rota', 'Ninguno: ahí no acaba una frase'],
      correcta: 'Una coma: es una semicadencia',
      explicacion: 'Fa mayor es la dominante de Si♭ mayor. Si la música se detiene en ella, la frase queda abierta, a la espera de la tónica.',
    } },
    { t: 'practica', gen: 'cadencias', nivel: 'oir', n: 4, titulo: 'Reconoce la cadencia de oído' },

    { t: 'h2', h: 'Pregunta y respuesta' },
    { t: 'p', h: 'Una coma promete algo más. Por eso, después de una frase que acaba en semicadencia, lo natural es que llegue otra que acabe en auténtica. La primera se llama <span class="termino">antecedente</span>, y la segunda, <span class="termino">consecuente</span>. Vamos a responder a la frase del principio:' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:3/4
L:1/8
% tempo=108
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:G
[V:1] "^~t:antecedente"B3 c d2 | e3 d c2 | B2 d2 G2 | A6 | "^~t:consecuente"B3 c d2 | e3 d c2 | B4 A2 | G6 |]
[V:2] "_~I"G,,2 [D,G,B,]2 [D,G,B,]2 | "_~IV"C,2 [E,G,]2 [E,G,]2 | "_~I6"B,,2 [G,D]2 [G,D]2 | "_~V""_~c:SC"D,2 [F,A,]2 [F,A,]2 | "_~I"G,,2 [D,G,B,]2 [D,G,B,]2 | "_~IV"C,2 [E,G,]2 [E,G,]2 | "_~I64"D,2 [G,B,]2 "_~V7"[D,F,C]2 | "_~I""_~c:CAP"[G,,D,G,B,]6 |]`, pie: 'Seis compases casi iguales y dos finales distintos: La sobre la dominante, Sol sobre la tónica. La melodía del consecuente baja el peldaño que había quedado pendiente.' },
    { t: 'nota', tipo: 'clave', h: '<p>Lo que hace que dos frases sean antecedente y consecuente no es el parecido entre sus melodías, sino la <strong>relación entre sus cadencias</strong>: la segunda tiene que ser más conclusiva que la primera.</p>' },
    { t: 'p', h: 'La pareja no siempre es semicadencia y auténtica perfecta. También funciona una imperfecta seguida de una perfecta, porque la segunda sigue siendo más fuerte:' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=88
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Am
[V:1] "^~t:antecedente"e2 ce | d2 Ad | B2 ^GB | c4 | "^~t:consecuente"e2 ce | f2 df | ed cB | A4 |]
[V:2] "_~i"A,,2 [A,C]2 | "_~iv"D,2 [F,A,]2 | "_~V7"E,2 [B,D]2 | "_~i""_~c:CAI"A,,2 [E,A,]2 | "_~i"A,,2 [A,C]2 | "_~iv"D,2 [A,D]2 | "_~V7"E,2 [^G,D]2 | "_~i""_~c:CAP"[A,,E,A,]4 |]`, pie: 'Las dos frases acaban en la tónica, pero la primera deja la melodía en Do, la tercera del acorde. Solo la segunda llega al La.' },
    { t: 'p', h: 'Lo que no funciona es el orden contrario: después de un punto y aparte, una coma suena a comienzo de otra cosa.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>En la <a href="#/analisis/los-peces-en-el-rio">sección Análisis</a> tienes <em>Los peces en el río</em>: sus frases de cuatro compases se emparejan así, pregunta en la dominante y respuesta en la tónica. Es un buen lugar para practicar lo que acabas de leer.</p>' },
    { t: 'nota', tipo: 'resumen', h: '<p>Una frase es una idea musical completa, y lo que la delimita es su cadencia; suele durar cuatro compases y dividirse en dos semifrases. La semicadencia es una coma y la auténtica perfecta, un punto. Cuando una frase abierta recibe la respuesta de otra cerrada, tenemos antecedente y consecuente.</p>' },
  ],
  practica: [
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'cadencias', nivel: 'ver' },
    { gen: 'progresiones-oido', nivel: 'mayor' },
  ],
}
