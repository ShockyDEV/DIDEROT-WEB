export default {
  id: 'rondo-variaciones-y-sonata',
  titulo: 'Rondó, variaciones y sonata',
  resumen: 'Tres maneras de construir un movimiento largo: volver una y otra vez al mismo tema, transformarlo sin abandonarlo o enfrentar dos tonalidades y reconciliarlas.',
  minutos: 35,
  bloques: [
    { t: 'p', h: 'Cuanto más dura una pieza, más falta hace un plan que impida perderse. Las tres formas de esta lección resuelven el problema de manera distinta, y las tres dependen de algo que ya conoces: reconocer un tema cuando vuelve y saber en qué tonalidad lo hace.' },

    { t: 'h2', h: 'El rondó' },
    { t: 'p', h: 'En el <span class="termino">rondó</span> un tema principal, el <strong>estribillo</strong>, vuelve siempre en la tónica y alterna con <strong>episodios</strong> diferentes, que suelen ir a tonalidades vecinas. El estribillo está cerrado: es un período o una frase con cadencia perfecta, de modo que cada regreso suena a llegada. Por su claridad se usa mucho en los movimientos finales de sonatas y conciertos.' },
    { t: 'tabla', cabecera: ['Esquema', 'Tonalidades habituales (en Do mayor)'], filas: [
      ['A B A C A', 'Do, Sol, Do, La menor o Fa, Do'],
      ['A B A C A B A', 'Do, Sol, Do, La menor o Do menor, Do, Do, Do'],
    ] },
    { t: 'partitura', ajustar: true, abc: `X:1
M:6/8
L:1/8
% tempo=120
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:G
[V:1] "^~t:A (estribillo)"G2B d2B | g2d B2d | c2e A2F | G6 || "^~t:B (episodio)"e2g b2g | f2^d B2d | e2g f2^d | e6 || "^~t:A (estribillo)"G2B d2B | g2d B2d | c2e A2F | G6 |]
[V:2] "_~I"G,,3 [D,G,B,]3 | G,,3 [B,,D,G,]3 | "_~ii6"[C,E,A,]3 "_~V7"[D,A,C]3 | "_~I""_~c:CAP"[G,,D,G,B,]6 || "_~m:Mi m|i"E,,3 [B,,E,G,]3 | "_~V"B,,3 [F,B,]3 | "_~i"[E,G,B,]3 "_~V7"[B,,F,A,]3 | "_~i""_~c:CAP"[E,,B,,E,G,]6 || "_~m:Sol M|I"G,,3 [D,G,B,]3 | G,,3 [B,,D,G,]3 | "_~ii6"[C,E,A,]3 "_~V7"[D,A,C]3 | "_~I""_~c:CAP"[G,,D,G,B,]6 |]`, pie: 'Comienzo de un rondó en miniatura. Para completarlo bastaría con otro episodio, C, y un último estribillo.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p><em>Para Elisa</em>, de Beethoven, es un rondó A B A C A. Su estribillo está en La menor y vuelve dos veces sin cambios: por eso se recuerda tan bien.</p>' },

    { t: 'h2', h: 'Tema con variaciones' },
    { t: 'p', h: 'Aquí el tema no se marcha: se queda y cambia de ropa. En el <span class="termino">tema con variaciones</span> se presenta primero una melodía sencilla, a menudo una pequeña binaria, y después se repite varias veces, modificando en cada una algún elemento y conservando otros. Lo que casi nunca cambia es el esqueleto: el número de compases, las cadencias y los acordes principales. Se puede variar:' },
    { t: 'lista', items: [
      'la <strong>melodía</strong>, llenándola de adornos o dejando solo sus notas esenciales;',
      'el <strong>modo</strong> o la armonía, por ejemplo con una variación en menor;',
      'el <strong>ritmo</strong>, el compás o el tempo;',
      'la <strong>textura</strong>: la melodía pasa al bajo, se dobla o se reparte entre varias voces.',
    ] },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=72
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~t:tema"g2 e2 | a2 f2 | e2 d2 | c4 || "^~t:var. 1: adornos"g/a/g/f/ e2 | a/b/a/g/ f2 | e/f/e/c/ d/e/d/B/ | c4 || "^~t:var. 2: modo menor"g2 _e2 | _a2 f2 | _e2 d2 | c4 || "^~t:var. 3: arpegios"ge cG | af cA | ec dB | c4 |]
[V:2] "_~I"C,2 [G,C]2 | "_~IV"F,,2 [C,F,A,]2 | "_~I64"[G,,C,E,]2 "_~V7"[G,,D,F,]2 | "_~I""_~c:CAP"[C,E,G,]4 || "_~I"C,2 [G,C]2 | "_~IV"F,,2 [C,F,A,]2 | "_~I64"[G,,C,E,]2 "_~V7"[G,,D,F,]2 | "_~I""_~c:CAP"[C,E,G,]4 || "_~m:Do m|i"C,2 [G,C]2 | "_~iv"F,,2 [C,F,_A,]2 | "_~i64"[G,,C,_E,]2 "_~V7"[G,,D,F,]2 | "_~i""_~c:CAP"[C,_E,G,]4 || "_~m:Do M|I"C,2 [G,C]2 | "_~IV"F,,2 [C,F,A,]2 | "_~I64"[G,,C,E,]2 "_~V7"[G,,D,F,]2 | "_~I""_~c:CAP"[C,E,G,]4 |]`, pie: 'Un tema de cuatro compases y tres variaciones. Busca en cada una las notas del tema: Sol, Mi, La, Fa, Mi, Re, Do.' },
    { t: 'p', h: 'El primer movimiento de la Sonata K. 331 de Mozart es un tema con seis variaciones. Su tema está en la <a href="#/analisis/sonata-k331">sección Análisis</a>. Si te preguntan por su forma, no digas «forma sonata» solo porque pertenezca a una sonata.' },

    { t: 'h2', h: 'La forma sonata' },
    { t: 'p', h: 'La <span class="termino">forma sonata</span> es la forma de un movimiento, normalmente el primero, no la de la obra entera. Funciona como un argumento teatral: se plantea un conflicto entre dos tonalidades, se complica y se resuelve.' },
    { t: 'tabla', cabecera: ['Sección', 'Qué contiene', 'Modo mayor', 'Modo menor'], filas: [
      ['Exposición', 'primer tema', '{I}', '{i}'],
      ['', 'puente', 'modula', 'modula'],
      ['', 'segundo tema y cierre', '{V}', '{III}'],
      ['Desarrollo', 'fragmentos de los temas', 'varias; acaba en {V}', 'varias; acaba en {V}'],
      ['Reexposición', 'primer tema, puente retocado, segundo tema y cierre', '{I} de principio a fin', '{i}, a veces {I} al final'],
    ], pie: 'Puede haber una introducción lenta antes y una coda después.' },

    { t: 'h3', h: 'Exposición y desarrollo' },
    { t: 'p', h: 'La <span class="termino">exposición</span> presenta los dos temas. Entre ellos, el <span class="termino">puente</span> o transición abandona la tónica y prepara la tonalidad nueva, muchas veces deteniéndose en la dominante de esa tonalidad:' },
    { t: 'ejemplo', tono: 'C', prog: 'I vi=[G]ii | V65 I | ii65 V', pie: 'El armazón de un puente: sale de Do mayor y se para en Re mayor, dominante de Sol. El segundo tema entrará en Sol mayor.' },
    { t: 'p', h: 'El <span class="termino">desarrollo</span> toma motivos ya conocidos y los somete a todo lo que viste en la primera lección: secuencia, fragmentación, cambios de intervalo. Es la parte más inestable, y termina en un compás de espera sobre la dominante.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:4/4
L:1/8
% tempo=132
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~t:primer tema"G2 EG c4 | G2 FG d4 | f2 df B2 dB | c4 z4 || "^~t:desarrollo"A2 EA c4 | G2 EG ^c4 | A2 FA d4 | G2 DG B4 |]
[V:2] "_~I"C,2 [E,G,]2 [E,G,]2 [E,G,]2 | "_~V7"G,,2 [F,B,]2 [F,B,]2 [F,B,]2 | "_~ii6"[F,,D,A,]4 "_~V7"[G,,D,F,]4 | "_~I""_~c:CAP"[C,E,G,]4 z4 || "_~vi"A,,2 [E,A,]2 [E,A,]2 [E,A,]2 | "_~V7/ii"A,,2 [E,G,]2 [E,G,]2 [E,G,]2 | "_~ii"D,2 [A,D]2 [A,D]2 [A,D]2 | "_~V""_~c:SC"G,,2 [D,G,]2 [D,G,]2 [D,G,]2 |]`, pie: 'El primer compás del tema basta para el desarrollo: pasa por cuatro acordes y se detiene en la dominante, lista para la reexposición.' },

    { t: 'h3', h: 'Reexposición' },
    { t: 'p', h: 'En la <span class="termino">reexposición</span> vuelve todo, pero con un cambio decisivo: el segundo tema, que se oyó en la dominante, suena ahora en la tónica. El conflicto ha terminado.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:4/4
L:1/8
% tempo=120
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~t:2.º tema, exposición"d4 B2 G2 | A2 c2 e4 | d2 c2 A2 ^F2 | G8 || "^~t:2.º tema, reexposición"g4 e2 c2 | d2 f2 a4 | g2 f2 d2 B2 | c8 |]
[V:2] "_~m:Sol M|I"G,,2 [D,B,]2 [D,B,]2 [D,B,]2 | "_~ii6"C,2 [A,C]2 [A,C]2 [A,C]2 | "_~V7"D,2 [A,C]2 [A,C]2 [A,C]2 | "_~I""_~c:CAP"[G,,D,G,B,]8 || "_~m:Do M|I"C,2 [G,E]2 [G,E]2 [G,E]2 | "_~ii6"F,,2 [D,F,]2 [D,F,]2 [D,F,]2 | "_~V7"G,,2 [D,F,]2 [D,F,]2 [D,F,]2 | "_~I""_~c:CAP"[C,E,G,]8 |]`, pie: 'La misma melodía en Sol mayor y en Do mayor. Los cifrados no cambian; cambia la casa en la que se toca.' },
    { t: 'nota', tipo: 'truco', h: '<p>Para orientarte al escuchar un primer movimiento clásico, no persigas cada detalle. Busca un solo momento: aquel en que el comienzo vuelve, entero y en su tonalidad, después de un pasaje agitado. Ahí empieza la reexposición; lo demás se ordena a su alrededor.</p>' },
    { t: 'pregunta', q: {
      enunciado: 'En un movimiento en forma sonata en Re mayor, el segundo tema aparece dos veces. ¿En qué tonalidades lo esperas?',
      opciones: ['La mayor en la exposición y Re mayor en la reexposición', 'Re mayor las dos veces', 'La mayor las dos veces', 'Si menor en la exposición y La mayor en la reexposición'],
      correcta: 'La mayor en la exposición y Re mayor en la reexposición',
      explicacion: 'En modo mayor el segundo tema se expone en la dominante, La mayor, y se reexpone en la tónica. Ese traslado es el corazón de la forma.',
    } },
    { t: 'practica', gen: 'tonos-vecinos', nivel: 'vecinas', n: 4, titulo: 'Encuentra los tonos vecinos' },
    { t: 'nota', tipo: 'resumen', h: '<p>Rondó: un estribillo en la tónica que alterna con episodios (A B A C A). Variaciones: un mismo esqueleto con distinta superficie. Forma sonata: exposición con dos temas en dos tonalidades, desarrollo inestable y reexposición en la que ambos temas comparten la tónica.</p>' },
  ],
  practica: [
    { gen: 'tonos-vecinos', nivel: 'vecinas' },
    { gen: 'tonos-vecinos', nivel: 'pivote' },
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'armaduras', nivel: 'todas' },
  ],
}
