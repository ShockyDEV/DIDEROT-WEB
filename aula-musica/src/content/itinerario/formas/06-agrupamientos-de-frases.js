export default {
  id: 'agrupamientos-de-frases',
  titulo: 'Agrupamientos de frases',
  resumen: 'Cuando el tema no cabe en ocho compases: períodos de tres y de cuatro frases, doble período y las mezclas entre período y sentence.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Antecedente y consecuente forman el grupo más pequeño, pero no el único. Muchos temas reúnen tres o cuatro frases, y la pregunta para entenderlos sigue siendo la misma: <strong>qué cadencias son abiertas, cuáles cerradas y qué frases se parecen</strong>. En esta lección, «ant.» significa antecedente (frase abierta) y «cons.», consecuente (frase que responde).' },

    { t: 'h2', h: 'Tres frases: período ternario' },
    { t: 'p', h: 'El <span class="termino">período ternario</span> añade una frase al par habitual. Según cuál de las dos se repita, hay dos modelos.' },
    { t: 'h3', h: 'ant. + ant. + cons.' },
    { t: 'p', h: 'Se pregunta dos veces y se responde una. Es un esquema muy antiguo: los trovadores alemanes lo usaban en sus canciones y se conoce también como <span class="termino">forma bar</span>. Abunda en la canción popular, porque la repetición ayuda a aprender la melodía.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=96
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:G
[V:1] "^~f:a"G2 GB | d2 B2 | c2 ec | A4 | "^~f:a"G2 GB | d2 B2 | c2 ec | A4 | "^~f:b"d2 cA | B2 G2 | c2 AF | G4 |]
[V:2] "_~I"G,,2 [D,G,B,]2 | G,,2 [D,G,B,]2 | "_~IV"C,2 [G,C]2 | "_~V""_~c:SC"D,2 [F,A,]2 | "_~I"G,,2 [D,G,B,]2 | G,,2 [D,G,B,]2 | "_~IV"C,2 [G,C]2 | "_~V""_~c:SC"D,2 [F,A,]2 | "_~V7"D,2 [F,C]2 | "_~I"G,,2 [D,B,]2 | "_~ii6"[C,E,A,]2 "_~V7"[D,A,C]2 | "_~I""_~c:CAP"[G,,D,G,B,]4 |]`, pie: 'Dos semicadencias seguidas y una sola respuesta: 4 + 4 + 4.' },
    { t: 'h3', h: 'ant. + cons. + cons.' },
    { t: 'p', h: 'Aquí se responde dos veces. Suele ocurrir porque la primera respuesta no convence: acaba en cadencia rota o imperfecta, y la segunda la corrige. Está muy cerca de la extensión precadencial; la diferencia es que ahora vuelve la frase entera.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:3/4
L:1/8
% tempo=120
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Dm
[V:1] "^~f:a"A2 d2 f2 | f4 d2 | g2 b2 g2 | a6 | "^~f:b"f3 g a2 | b3 a g2 | f4 e2 | d6 | "^~f:b'"f2 fg a2 | b2 ba g2 | f2 d2 ^c2 | d6 |]
[V:2] "_~i"D,2 [A,D]2 [A,D]2 | D,2 [A,D]2 [A,D]2 | "_~iv"G,,2 [D,G,B,]2 [D,G,B,]2 | "_~V""_~c:SC"A,,2 [E,A,^C]2 [E,A,^C]2 | "_~i"D,2 [F,A,]2 [F,A,]2 | "_~iv"G,,2 [D,G,B,]2 [D,G,B,]2 | "_~i64"A,,2 [D,F,]2 "_~V7"[A,,G,^C]2 | "_~VI""_~c:CR"[B,,F,D]6 | "_~i"D,2 [F,A,]2 [F,A,]2 | "_~iv"G,,2 [D,G,B,]2 [D,G,B,]2 | "_~i64"A,,2 [D,F,]2 "_~V7"[A,,E,G,]2 | "_~i""_~c:CAP"[D,F,A,]6 |]`, pie: 'El primer consecuente cae en {VI}; el segundo lo repite con el ritmo algo variado y alcanza la tónica.' },

    { t: 'h2', h: 'Cuatro frases: período cuaternario' },
    { t: 'p', h: 'Con cuatro frases, dieciséis compases en total, las combinaciones se multiplican. No hace falta memorizarlas: basta con saber leer el orden. Las tres más frecuentes en el <span class="termino">período cuaternario</span> son estas:' },
    { t: 'tabla', cabecera: ['Orden', 'Qué se oye'], filas: [
      ['ant. + ant. + cons. + cons.', 'dos preguntas, dos respuestas'],
      ['ant. + cons. + ant. + cons.', 'un período completo que se repite, igual o variado'],
      ['ant. 1 + cons. + ant. 2 + cons.', 'cambia la pregunta, vuelve la misma respuesta'],
    ] },
    { t: 'p', h: 'El tercero, llamado a veces <em>tipo lied</em>, es el de innumerables canciones. La frase que vuelve actúa como un pequeño estribillo, y la tercera aporta el contraste.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=92
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:A
[V:1] "^~f:a"E2 AB | c2 A2 | d2 cd | B4 | "^~f:b"c2 AE | F2 A2 | GG BG | A4 | "^~f:c"B2 eB | c2 e2 | f2 ^d2 | e4 | "^~f:b"c2 AE | F2 A2 | GG BG | A4 |]
[V:2] "_~I"A,,2 [C,E,A,]2 | A,,2 [C,E,A,]2 | "_~ii"B,,2 [F,B,D]2 | "_~V""_~c:SC"E,2 [G,B,]2 | "_~I"A,,2 [E,A,]2 | "_~IV"D,2 [F,A,]2 | "_~V7"E,2 [B,D]2 | "_~I""_~c:CAP"[A,,E,A,C]4 | "_~V"E,2 [G,B,]2 | "_~I"A,,2 [C,E,A,]2 | "_~V7/V"B,,2 [F,A,]2 | "_~V""_~c:SC"E,2 [G,B,]2 | "_~I"A,,2 [E,A,]2 | "_~IV"D,2 [F,A,]2 | "_~V7"E,2 [B,D]2 | "_~I""_~c:CAP"[A,,E,A,C]4 |]`, pie: 'Antecedentes distintos (a y c), consecuentes iguales (b). La frase c se apoya en la dominante y la refuerza con {V7/V}.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>La melodía completa de la <em>Oda a la alegría</em> sigue este plan. A las dos frases que puedes ver en la <a href="#/analisis/oda-a-la-alegria">sección Análisis</a> les sigue una tercera distinta, y después vuelve la segunda.</p>' },

    { t: 'h2', h: 'El doble período' },
    { t: 'p', h: 'En el período cuaternario cada pareja se cierra sola. En el <span class="termino">doble período</span>, no: la segunda frase termina abierta, normalmente en semicadencia, y hay que esperar a la cuarta para oír el punto final. Las dos primeras frases juntas hacen de gran antecedente; las dos últimas, de gran consecuente. La tercera empieza como la primera.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=108
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~f:a"G2 ce | g2 e2 | f2 ed | e4 | "^~f:b"a2 fa | g2 e2 | f2 dc | B4 | "^~f:a"G2 ce | g2 e2 | f2 ed | e4 | "^~f:b'"a2 fa | g2 e2 | f2 dB | c4 |]
[V:2] "_~I"C,2 [E,G,]2 | C,2 [E,G,]2 | "_~V7"G,,2 [F,B,]2 | "_~I""_~c:CAI"C,2 [G,C]2 | "_~IV"F,,2 [C,F,A,]2 | "_~I6"E,2 [G,C]2 | "_~ii"D,2 [F,A,]2 | "_~V""_~c:SC"G,,2 [D,G,]2 | "_~I"C,2 [E,G,]2 | C,2 [E,G,]2 | "_~V7"G,,2 [F,B,]2 | "_~I""_~c:CAI"C,2 [G,C]2 | "_~IV"F,,2 [C,F,A,]2 | "_~I6"E,2 [G,C]2 | "_~ii6"[F,,D,A,]2 "_~V7"[G,,D,F,]2 | "_~I""_~c:CAP"[C,E,G,]4 |]`, pie: 'Cadencias: imperfecta, semicadencia, imperfecta, perfecta. La más fuerte de las cuatro se reserva para el final.' },
    { t: 'tabla', cabecera: ['Frase', 'Período repetido', 'Doble período'], filas: [
      ['Primera', 'abierta', 'abierta o débil'],
      ['Segunda', '<strong>cerrada</strong>', '<strong>abierta</strong>'],
      ['Tercera', 'abierta', 'abierta o débil'],
      ['Cuarta', 'cerrada', 'cerrada'],
    ], pie: 'La diferencia está en la segunda frase.' },
    { t: 'pregunta', q: {
      enunciado: 'Un tema de dieciséis compases hace semicadencia en los compases 4, 8 y 12, y una auténtica perfecta en el 16. Los compases 9 a 12 repiten los compases 1 a 4. ¿Qué es?',
      opciones: ['Un doble período', 'Un período que se repite', 'Un período ternario', 'Una sentence'],
      correcta: 'Un doble período',
      explicacion: 'Si fuera un período repetido, la segunda frase (compás 8) terminaría cerrada. Aquí la primera mitad queda abierta y todo el peso recae en la cadencia del compás 16.',
    } },
    { t: 'practica', gen: 'cadencias', nivel: 'oir', n: 4, titulo: 'Distingue finales abiertos y cerrados' },

    { t: 'h2', h: 'Formas mixtas' },
    { t: 'p', h: 'Período y sentence son dos maneras de pensar, no dos cajones. Los compositores las combinan continuamente:' },
    { t: 'definiciones', items: [
      ['Período con frases tipo sentence', 'Antecedente y consecuente duran ocho compases, y cada uno está construido como (2 + 2) + 4. El primero acaba en semicadencia; el segundo, en auténtica.'],
      ['Sentence con presentación tipo período', 'La idea y su repetición son tan largas que forman una pregunta y una respuesta. La continuación llega después, con su fragmentación y su cadencia.'],
    ] },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=112
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:G
[V:1] "^~t:antecedente"B2 GB | d2 B2 | A2 FA | c2 A2 | B2 dB | c2 ec | d2 B2 | A4 | "^~t:consecuente"B2 GB | d2 B2 | A2 FA | c2 A2 | B2 dB | c2 ec | B2 AF | G4 |]
[V:2] "_~I"G,,2 [D,G,B,]2 | G,,2 [D,G,B,]2 | "_~V7"D,2 [A,C]2 | D,2 [A,C]2 | "_~I"G,,2 [D,B,]2 | "_~IV"C,2 [G,C]2 | "_~I6"B,,2 [D,G,]2 | "_~V""_~c:SC"D,2 [F,A,]2 | "_~I"G,,2 [D,G,B,]2 | G,,2 [D,G,B,]2 | "_~V7"D,2 [A,C]2 | D,2 [A,C]2 | "_~I"G,,2 [D,B,]2 | "_~IV"C,2 [G,C]2 | "_~I64"[D,G,B,]2 "_~V7"[D,A,C]2 | "_~I""_~c:CAP"[G,,D,G,B,]4 |]`, pie: 'Dentro de cada mitad hay idea, respuesta en la dominante, dos fragmentos de un compás y cadencia. Entre las dos mitades, la relación es la de un período paralelo: 8 + 8.' },
    { t: 'p', h: '¿Por qué mezclar? El período es claro, pero puede resultar previsible; la sentence tiene impulso, pero cuesta más recordarla entera. Una frase que se acelera por dentro y después vuelve a empezar ofrece las dos cosas: reconoces el regreso en el compás 9 y, a la vez, notas que cada mitad va hacia alguna parte.' },
    { t: 'nota', tipo: 'truco', h: '<p>Ante un tema largo, no empieces por el nombre. Haz una lista con las frases, sus letras y sus cadencias. El nombre sale solo de esa lista, y si no encaja en ninguno, la lista ya es un buen análisis.</p>' },
    { t: 'nota', tipo: 'resumen', h: '<p>El período ternario repite el antecedente o el consecuente; el cuaternario encadena cuatro frases, a menudo con consecuentes iguales. En el doble período la primera mitad queda abierta y la cadencia fuerte llega en la cuarta frase. Período y sentence pueden contenerse el uno al otro.</p>' },
  ],
  practica: [
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'progresiones-oido', nivel: 'menor' },
    { gen: 'cifrar', nivel: 'inversiones' },
    { gen: 'dominantes-secundarias', nivel: 'reconocer' },
  ],
}
