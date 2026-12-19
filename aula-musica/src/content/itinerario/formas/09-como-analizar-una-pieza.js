export default {
  id: 'como-analizar-una-pieza',
  titulo: 'Cómo analizar una pieza',
  resumen: 'Un método ordenado para pasar de una partitura en blanco a una explicación: tonalidad, acordes, notas de adorno, cadencias, frases y forma, aplicado paso a paso a una pieza breve.',
  minutos: 35,
  bloques: [
    { t: 'p', h: 'Analizar no es poner etiquetas debajo de las notas. Es averiguar <strong>cómo está hecha la música y por qué produce el efecto que produce</strong>. Las etiquetas son el medio, y conviene colocarlas en un orden que evite errores, porque cada paso se apoya en el anterior:' },
    { t: 'lista', ordenada: true, items: [
      'Escuchar o tocar la pieza entera, sin escribir nada.',
      'Decidir la tonalidad.',
      'Cifrar los acordes, compás a compás.',
      'Explicar las notas que no pertenecen a los acordes.',
      'Localizar las cadencias y, con ellas, las frases.',
      'Comparar las frases y trazar el esquema de la forma.',
      'Contarlo en pocas líneas.',
    ] },
    { t: 'p', h: 'Trabajaremos con esta pieza. Escúchala un par de veces y apunta solo dos cosas: dónde respira y qué vuelve.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:3/4
L:1/8
% tempo=104
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] A3 B c2 | d4 B2 | c2 dc A2 | A2 G4 | A3 B c2 | d4 B2 | c2 A2 G2 | F6 | B3 A G2 | A4 c2 | d3 c =B2 | c6 | A3 B c2 | d4 B2 | c2 A2 G2 | F6 |]
[V:2] F,,2 [C,F,A,]2 [C,F,A,]2 | B,,2 [F,B,]2 [F,B,]2 | F,,2 [C,F,A,]2 [C,F,A,]2 | C,2 [E,G,]2 [E,G,]2 | F,,2 [C,F,A,]2 [C,F,A,]2 | B,,2 [F,B,]2 [F,B,]2 | C,2 [F,A,]2 [C,E,B,]2 | [F,,C,F,A,]6 | C,2 [E,G,]2 [E,G,]2 | F,,2 [C,F,A,]2 [C,F,A,]2 | G,,2 [D,F,]2 [D,F,]2 | C,2 [E,G,]2 [E,G,]2 | F,,2 [C,F,A,]2 [C,F,A,]2 | B,,2 [F,B,]2 [F,B,]2 | C,2 [F,A,]2 [C,E,B,]2 | [F,,C,F,A,]6 |]`, pie: 'La partitura sin analizar: dieciséis compases.' },

    { t: 'h2', h: 'La tonalidad' },
    { t: 'p', h: 'La armadura deja dos candidatas: una mayor y su relativa menor. Para elegir, mira tres sitios: el <strong>primer acorde</strong>, el <strong>último bajo</strong> y las <strong>alteraciones</strong> que no están en la armadura. Una sensible elevada que se repite delata el modo menor.' },
    { t: 'partitura', abc: `X:1
M:3/4
L:1/8
% tempo=96
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:G
[V:1] "^~t:Sol mayor"F2 A2 c2 | B6 || "^~t:Mi menor"^d2 f2 a2 | g6 |]
[V:2] "_~V7"D,2 [A,C]2 [A,C]2 | "_~I"[G,,D,G,]6 || "_~m:Mi m|V7"B,,2 [F,A,]2 [F,A,]2 | "_~i"[E,,B,,E,G,]6 |]`, pie: 'La misma armadura y dos tonalidades. El Re♯ es la sensible de Mi: basta esa nota para decidir.' },
    { t: 'p', h: 'Nuestra pieza tiene un bemol, empieza con un acorde de Fa mayor y termina en Fa. Está en Fa mayor. Hay una alteración, el Si natural del compás 11; la anotamos y seguimos, porque una sola nota no cambia la tonalidad de una pieza.' },

    { t: 'h2', h: 'Los acordes y lo que no es acorde' },
    { t: 'p', h: 'Para cifrar un compás, empieza siempre por el acompañamiento. Reúne sus notas, ordénalas por terceras y mira cuál está en el bajo. La melodía viene después: sus notas largas y las que caen en parte fuerte suelen confirmar el acorde; las que sobran son <span class="termino">notas de adorno</span>.' },
    { t: 'partitura', abc: `X:1
M:3/4
L:1/8
% tempo=104
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] A3 "^~t:paso"B c2 | d4 B2 | c2 "^~t:floreo"dc A2 | "^~t:apoyatura"A2 G4 |]
[V:2] "_~I"F,,2 [C,F,A,]2 [C,F,A,]2 | "_~IV"B,,2 [F,B,]2 [F,B,]2 | "_~I"F,,2 [C,F,A,]2 [C,F,A,]2 | "_~V"C,2 [E,G,]2 [E,G,]2 |]`, pie: 'Compases 1 a 4. Tres notas ajenas a su acorde: cada una entra o sale por grado, y por eso se entienden como adornos.' },
    { t: 'definiciones', items: [
      ['Nota de paso', 'une por grados dos notas distintas del acorde.'],
      ['Floreo', 'sale de una nota por grado y vuelve a ella.'],
      ['Apoyatura', 'cae en parte fuerte, choca con el acorde y resuelve por grado.'],
    ] },
    { t: 'nota', tipo: 'ojo', h: '<p>Si para explicar un compás necesitas tres notas de adorno y un acorde muy raro, probablemente el cifrado está mal. Prueba antes con el acorde más sencillo que explique la mayoría de las notas.</p>' },
    { t: 'p', h: 'Ahora podemos volver al Si natural. El acorde del compás 11 es Sol, Si, Re, Fa: no pertenece a Fa mayor, pero es la dominante de Do, y Do es justo el acorde siguiente.' },
    { t: 'partitura', abc: `X:1
M:3/4
L:1/8
% tempo=104
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] B3 A G2 | A4 c2 | d3 c =B2 | c6 |]
[V:2] "_~V7"C,2 [E,G,]2 [E,G,]2 | "_~I"F,,2 [C,F,A,]2 [C,F,A,]2 | "_~V7/V"G,,2 [D,F,]2 [D,F,]2 | "_~V""_~c:SC"C,2 [E,G,]2 [E,G,]2 |]`, pie: 'Compases 9 a 12. La dominante secundaria {V7/V} subraya la semicadencia; no hay modulación, porque la frase siguiente sigue en Fa.' },
    { t: 'practica', gen: 'cifrar', nivel: 'inversiones', n: 4, titulo: 'Cifra acordes antes de seguir' },

    { t: 'h2', h: 'Cadencias, frases y forma' },
    { t: 'p', h: 'Con los acordes puestos, las cadencias aparecen solas. Busca los puntos donde coinciden una nota larga y una fórmula conocida, y escribe una letra al comienzo de cada frase: la misma si la música es igual, con comilla si cambia un poco, otra distinta si es nueva.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:3/4
L:1/8
% tempo=104
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] "^~f:a"A3 B c2 | d4 B2 | c2 dc A2 | A2 G4 | "^~f:a'"A3 B c2 | d4 B2 | c2 A2 G2 | F6 | "^~f:b"B3 A G2 | A4 c2 | d3 c =B2 | c6 | "^~f:a'"A3 B c2 | d4 B2 | c2 A2 G2 | F6 |]
[V:2] "_~I"F,,2 [C,F,A,]2 [C,F,A,]2 | "_~IV"B,,2 [F,B,]2 [F,B,]2 | "_~I"F,,2 [C,F,A,]2 [C,F,A,]2 | "_~V""_~c:SC"C,2 [E,G,]2 [E,G,]2 | "_~I"F,,2 [C,F,A,]2 [C,F,A,]2 | "_~IV"B,,2 [F,B,]2 [F,B,]2 | "_~I64"C,2 [F,A,]2 "_~V7"[C,E,B,]2 | "_~I""_~c:CAP"[F,,C,F,A,]6 | "_~V7"C,2 [E,G,]2 [E,G,]2 | "_~I"F,,2 [C,F,A,]2 [C,F,A,]2 | "_~V7/V"G,,2 [D,F,]2 [D,F,]2 | "_~V""_~c:SC"C,2 [E,G,]2 [E,G,]2 | "_~I"F,,2 [C,F,A,]2 [C,F,A,]2 | "_~IV"B,,2 [F,B,]2 [F,B,]2 | "_~I64"C,2 [F,A,]2 "_~V7"[C,E,B,]2 | "_~I""_~c:CAP"[F,,C,F,A,]6 |]`, pie: 'El análisis completo.' },
    { t: 'tabla', cabecera: ['Frase', 'Compases', 'Función', 'Cadencia'], filas: [
      ['a', '1 a 4', 'antecedente', 'semicadencia'],
      ['a\'', '5 a 8', 'consecuente', 'auténtica perfecta'],
      ['b', '9 a 12', 'contraste, sobre la dominante', 'semicadencia'],
      ['a\'', '13 a 16', 'regreso', 'auténtica perfecta'],
    ], pie: 'Las frases a y a\' forman un período paralelo. El conjunto, a a\' b a\', es una pequeña forma binaria con retorno.' },
    { t: 'pregunta', q: {
      enunciado: 'Dos frases tienen la misma melodía durante tres compases y acaban con cadencias distintas. ¿Qué letras les pones?',
      opciones: ['a y a\'', 'a y b', 'a y a', 'A y B'],
      correcta: 'a y a\'',
      explicacion: 'Se parecen demasiado para usar otra letra, pero no son idénticas: la comilla avisa del cambio. Las mayúsculas se reservan para las secciones.',
    } },

    { t: 'h2', h: 'Contarlo' },
    { t: 'p', h: 'El último paso es el que da sentido a los demás. Redacta tres o cuatro frases que respondan a esto: ¿cómo se organiza la pieza?, ¿dónde está el momento de más tensión?, ¿con qué medios se consigue? En la nuestra podría ser: «La melodía se mueve casi toda por grados. La tercera frase rompe la calma, porque empieza en la dominante e introduce una nota ajena a la tonalidad, y así el regreso del comienzo se recibe como un alivio».' },
    { t: 'nota', tipo: 'ejemplo', titulo: 'Ahora tú', h: '<p>En la <a href="#/analisis">sección Análisis</a> hay piezas con los cifrados, las cadencias y las letras de frase en blanco para que los rellenes. Empieza por la <a href="#/analisis/oda-a-la-alegria"><em>Oda a la alegría</em></a>, sigue con <a href="#/analisis/los-peces-en-el-rio"><em>Los peces en el río</em></a> y deja para después los corales.</p>' },
    { t: 'nota', tipo: 'resumen', h: '<p>Escucha, tonalidad, acordes, adornos, cadencias, frases, forma y explicación, en ese orden. Ante una duda, elige la solución más sencilla que explique más notas. Y no te quedes en las etiquetas: un análisis termina cuando puedes decir por qué la música suena como suena.</p>' },
  ],
  practica: [
    { gen: 'cifrar', nivel: 'mayor' },
    { gen: 'cifrar', nivel: 'inversiones' },
    { gen: 'cadencias', nivel: 'ver' },
    { gen: 'dominantes-secundarias', nivel: 'reconocer' },
  ],
}
