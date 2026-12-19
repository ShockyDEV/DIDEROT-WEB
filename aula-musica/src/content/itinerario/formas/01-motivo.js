export default {
  id: 'motivo',
  titulo: 'El motivo',
  resumen: 'La célula de la que nace una melodía: qué la hace reconocible y cómo se repite, se transporta, se varía, se invierte y se adapta a cada acorde sin dejar de ser ella misma.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Si alguien tararea tres notas cortas y una larga, casi cualquiera piensa en la <em>Quinta sinfonía</em> de Beethoven. Bastan cuatro sonidos, y con ellos se construye un movimiento entero. A una idea así, muy breve y fácil de reconocer, se la llama <span class="termino">motivo</span>.' },
    { t: 'p', h: 'Un motivo suele tener entre dos y seis notas y rara vez pasa de un compás o dos. Lo reconocemos por dos rasgos: su <strong>ritmo</strong> y su <strong>perfil</strong>, es decir, hacia dónde va la melodía y si lo hace por grados o por saltos. Por sí solo no dice gran cosa: es una palabra, no una oración. Cobra sentido cuando vuelve.' },
    { t: 'nota', tipo: 'clave', h: '<p>Lo que convierte unas notas en motivo es que <strong>reaparecen</strong>. La repetición da unidad; la variación evita la monotonía. Componer una melodía es, en buena parte, dosificar las dos.</p>' },

    { t: 'h2', h: 'Repetir y transportar' },
    { t: 'p', h: 'Lo más sencillo es la <span class="termino">repetición</span> literal. Fija la idea en la memoria, pero cansa pronto: a la tercera vez el oído pide algo nuevo. Un cambio mínimo es la <span class="termino">secuencia</span>: el mismo dibujo, empezando en otro grado de la escala.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/8
% tempo=100
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~t:motivo"G2 EG c4 | "^~t:repetición"G2 EG c4 | "^~t:secuencia"A2 FA d2 B2 | c8 |]
[V:2] "_~I"C,2 [E,G,]2 [E,G,]2 [E,G,]2 | C,2 [E,G,]2 [E,G,]2 [E,G,]2 | "_~ii6"F,2 [A,D]2 "_~V"G,,2 [D,G,]2 | "_~I""_~c:CAP"[C,E,G,]8 |]`, pie: 'Un motivo de cuatro notas, su repetición y su secuencia un grado más arriba. En la secuencia, el valor largo del final se parte en dos para llegar a la cadencia.' },

    { t: 'h2', h: 'Variar el ritmo' },
    { t: 'p', h: 'Si se conserva el perfil, el ritmo admite muchos cambios: alargar una nota y acortar la siguiente, repetir un sonido, entrar más tarde o añadir una anacrusa. Como el oído sigue reconociendo las alturas, el parentesco no se pierde.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/8
% tempo=100
K:C
"^~t:original"G2 EG c4 | "^~t:puntillo"G3 E/G/ c4 | "^~t:nota repetida"GG EG c4 | "^~t:entrada tardía"zG EG c4 |]`, pie: 'Mismas notas, ritmos distintos.' },

    { t: 'h2', h: 'Variar los intervalos' },
    { t: 'p', h: 'También se puede hacer al revés: mantener el ritmo y tocar las alturas. Un salto se ensancha o se estrecha, se llena con notas de paso o cambia de orden. Aquí manda una regla práctica: cuanto más cambies los intervalos, más fiel conviene ser al ritmo, porque es lo que el oyente identifica antes.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/8
% tempo=100
K:C
"^~t:original"G2 EG c4 | "^~t:salto más amplio"G2 EG e4 | "^~t:notas de paso"GF EG AB c2 | "^~t:otro orden"G2 cG E4 |]`, pie: 'El segundo y el cuarto compás conservan el ritmo exacto. El tercero lo rellena, pero mantiene los puntos de apoyo: Sol, Mi, Sol, Do.' },

    { t: 'h2', h: 'Invertir, aumentar y disminuir' },
    { t: 'p', h: 'Hay tres transformaciones más sistemáticas, muy usadas por los compositores de fugas y también en los desarrollos de las sonatas:' },
    { t: 'definiciones', items: [
      ['Inversión', 'Lo que subía baja y lo que bajaba sube, con los mismos intervalos: una tercera ascendente se convierte en una tercera descendente.'],
      ['Aumentación', 'Todas las duraciones se multiplican por el mismo número, normalmente por dos. El motivo suena más solemne.'],
      ['Disminución', 'Todas las duraciones se dividen: el motivo ocupa la mitad de tiempo y empuja hacia delante.'],
    ] },
    { t: 'partitura', ajustar: true, abc: `X:1
M:4/4
L:1/8
% tempo=100
K:C
"^~t:original"G2 EG c4 | "^~t:inversión"G2 BG D4 | "^~t:aumentación"G4 E2 G2 | c8 | "^~t:disminución"GE/G/ c2 GE/G/ c2 |]`, pie: 'El original baja una tercera, vuelve y sube una cuarta; la inversión sube una tercera, vuelve y baja una cuarta.' },
    { t: 'p', h: 'Existe una cuarta transformación, la <span class="termino">retrogradación</span>: leer el motivo de atrás hacia delante. Es menos frecuente, porque sobre el papel se ve enseguida pero el oído la reconoce con dificultad.' },
    { t: 'nota', tipo: 'ojo', h: '<p>En la música tonal la inversión suele ser <strong>aproximada</strong>: se respeta el número del intervalo y se deja que la escala decida la especie. Mi–Sol es una tercera menor; Sol–Si, una mayor.</p>' },

    { t: 'h2', h: 'Adaptar el motivo a la armonía' },
    { t: 'p', h: 'Un motivo lleva dentro una armonía. El nuestro, Sol, Mi, Sol, Do, dibuja la tónica de Do mayor. Si el acorde cambia, sus notas tienen que moverse para encajar con el nuevo, y casi nunca hace falta cambiarlo todo: basta con retocar lo que choca.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/8
% tempo=100
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] G2 EG c4 | A2 FA c4 | G2 FG B4 | G2 EG c4 |]
[V:2] "_~I"C,2 [E,G,]2 [E,G,]2 [E,G,]2 | "_~IV"F,2 [A,C]2 [A,C]2 [A,C]2 | "_~V7"G,,2 [D,F,]2 [D,F,]2 [D,F,]2 | "_~I""_~c:CAP"C,2 [E,G,]2 [C,E,G,]4 |]`, pie: 'Cuatro veces el mismo ritmo y el mismo gesto (baja, vuelve, salta hacia arriba). Los intervalos se ajustan a cada acorde.' },
    { t: 'pregunta', q: {
      enunciado: 'Un motivo hace Do, Mi, Re. ¿Cuál de estas respuestas es su inversión, empezando en la misma nota?',
      opciones: ['Do, La, Si', 'Re, Mi, Do', 'Re, Fa, Mi', 'Do, Sol, La'],
      correcta: 'Do, La, Si',
      explicacion: 'El original sube una tercera y baja una segunda. La inversión baja una tercera (Do–La) y sube una segunda (La–Si). «Re, Mi, Do» es el motivo leído al revés, y «Re, Fa, Mi», una secuencia.',
    } },

    { t: 'h2', h: 'Del motivo a la melodía' },
    { t: 'p', h: 'En una melodía real los procedimientos se combinan. La siguiente sale entera de un compás: negra con puntillo, corchea y negra, subiendo por grados. Antes de leer el pie, intenta decir qué le pasa al motivo en cada compás.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:3/4
L:1/8
% tempo=112
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Dm
[V:1] "^~t:motivo"d3 e f2 | a3 g f2 | g3 a b2 | a6 | f3 e d2 | g3 f e2 | e3 d ^c2 | d6 |]
[V:2] "_~i"D,2 [F,A,]2 [F,A,]2 | D,2 [F,A,]2 [F,A,]2 | "_~iv"G,,2 [D,G,B,]2 [D,G,B,]2 | "_~V""_~c:SC"A,,2 [E,A,^C]2 [E,A,^C]2 | "_~i"D,2 [F,A,]2 [F,A,]2 | "_~iiø65"G,,2 [E,B,D]2 [E,B,D]2 | "_~V7"A,,2 [E,G,]2 [E,G,]2 | "_~i""_~c:CAP"[D,F,A,]6 |]`, pie: 'Compás 2: inversión. Compás 3: secuencia del original. Compases 5 a 7: la inversión, transportada cada vez a otro grado. Los compases 4 y 8 descansan en una sola nota.' },
    { t: 'p', h: 'El reparto no es casual. En la primera mitad la melodía sube, de Re a La, y se detiene sobre la dominante; en la segunda, la inversión la devuelve poco a poco a la tónica. El mismo material sirve para abrir y para cerrar: solo hay que darle la vuelta.' },
    { t: 'nota', tipo: 'truco', h: '<p>Para analizar los motivos de una pieza, copia el primer compás y busca primero su <strong>ritmo</strong> en el resto de la partitura. Después mira si sube o baja igual. Ese orden ahorra mucho tiempo.</p>' },
    { t: 'practica', gen: 'dictado-melodico', nivel: 'grados', n: 4, titulo: 'Reconoce el perfil de una melodía breve' },
    { t: 'nota', tipo: 'resumen', h: '<p>Un motivo es una idea mínima con ritmo y perfil propios, que cuenta porque vuelve. Puede repetirse igual, transportarse (secuencia), cambiar de ritmo o de intervalos, invertirse, alargarse o acortarse, y siempre se adapta al acorde que suena debajo.</p>' },
  ],
  practica: [
    { gen: 'dictado-melodico', nivel: 'grados' },
    { gen: 'ritmos', nivel: 'basico' },
    { gen: 'intervalos', nivel: 'numero' },
  ],
}
