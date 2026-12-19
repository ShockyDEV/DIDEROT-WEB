export default {
  id: 'pulso-y-compas',
  titulo: 'Pulso y compás',
  resumen: 'El latido regular de la música, cómo se agrupa en compases y qué dicen los dos números del principio de la partitura. Compases simples, compases compuestos y anacrusa.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Cuando una canción te hace mover el pie, el pie no reproduce la melodía: da golpes iguales por debajo de ella. Ese latido regular es el <span class="termino">pulso</span>. El <span class="termino">ritmo</span> es otra cosa, la combinación de sonidos largos y cortos que va por encima. Haz la prueba con una canción que sepas: camina mientras la cantas y da una palmada por cada sílaba. Los pies marcan el pulso y las manos, el ritmo.' },
    { t: 'partitura', abc: `X:1
M:none
L:1/4
% tempo=84
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~t:ritmo"E E/2F/2 G2 F/2E/2 D/2E/2 C2 |]
[V:2] "_~t:pulso"C, C, C, C, C, C, C, C, |]`, pie: 'Abajo, ocho golpes iguales. Arriba, un ritmo que unas veces coincide con ellos, otras los divide y otras los alarga.' },

    { t: 'h2', h: 'Del acento al compás' },
    { t: 'p', h: 'Los pulsos no suenan todos igual de importantes. Al oído le gusta agruparlos, con uno más marcado al principio de cada grupo: el <span class="termino">acento</span>. Cada uno de esos grupos es un <span class="termino">compás</span>. En la partitura los compases se separan con <span class="termino">líneas divisorias</span>, y el final de la pieza se señala con una doble barra, la segunda más gruesa.' },
    { t: 'p', h: 'Si cuentas «<strong>un</strong>-dos, <strong>un</strong>-dos», el compás es <strong>binario</strong>, como una marcha. Si cuentas «<strong>un</strong>-dos-tres», es <strong>ternario</strong>, como un vals. Si cuentas cuatro, con un primer pulso fuerte y un tercero algo menos, es <strong>cuaternario</strong>, como casi todo el pop.' },
    { t: 'practica', gen: 'compas-oido', nivel: 'unico', n: 5, titulo: '¿Binario, ternario o cuaternario?' },

    { t: 'h2', h: 'Los dos números' },
    { t: 'p', h: 'Al principio de la partitura, tras la clave, hay dos números, uno sobre otro. El de <strong>arriba</strong> dice cuántos tiempos tiene cada compás. El de <strong>abajo</strong>, qué figura vale un tiempo, y se entiende pensando en la redonda: 4 es la negra, porque la redonda contiene cuatro; 2 es la blanca; 8, la corchea.' },
    { t: 'tabla', cabecera: ['Compás', 'En cada compás caben', 'Acentos', 'Dónde aparece'], filas: [
      ['2/4', '2 negras', 'fuerte, débil', 'marchas, muchas canciones infantiles'],
      ['3/4', '3 negras', 'fuerte, débil, débil', 'valses, minuetos'],
      ['4/4', '4 negras', 'fuerte, débil, semifuerte, débil', 'pop, rock, himnos'],
    ], pie: 'El 4/4 también se escribe con un signo en forma de C en lugar de los números.' },
    { t: 'p', h: 'Caber no significa que haya que escribir negras. Un compás admite cualquier mezcla de figuras y silencios con tal de que la suma sea exacta: en 3/4 valen una blanca y una negra, seis corcheas o una blanca con puntillo.' },
    { t: 'partitura', abc: `X:1
M:2/4
L:1/4
% tempo=96
K:C
"_~t:1"C "_~t:2"C | "_~t:1"G "_~t:2"G | "_~t:1"A "_~t:2"A | G2 | F F | E E | D D | C2 |]`, pie: 'En 2/4: una melodía popular francesa del siglo XVIII, que aquí se canta como «Campanita del lugar».' },
    { t: 'partitura', abc: `X:1
M:3/4
L:1/4
% tempo=120
K:C
"_~t:1"C "_~t:2"E "_~t:3"G | A2 G | F D E | C3 |]`, pie: 'En 3/4: cuenta «un-dos-tres» y balancéate hacia un lado en cada uno.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=108
K:C
"_~t:1"C "_~t:2"D "_~t:3"E "_~t:4"C | C D E C | E F G2 | E F G2 |]`, pie: 'En 4/4: el comienzo de «Frère Jacques», otra canción popular francesa.' },
    { t: 'nota', tipo: 'historia', h: '<p>Esa C del 4/4 no es una letra. En la notación medieval, los compases ternarios se indicaban con un círculo completo, símbolo de perfección, y los binarios, con un círculo abierto. El círculo se perdió y el semicírculo ha llegado hasta hoy.</p>' },
    { t: 'nota', tipo: 'truco', titulo: 'Para dirigir', h: '<p>En los tres compases la mano baja en el primer tiempo y sube en el último. En dos: abajo, arriba. En tres: abajo, fuera, arriba. En cuatro: abajo, dentro, fuera, arriba. Dirigir una canción con la mano es la forma más rápida de saber en qué compás está.</p>' },

    { t: 'h2', h: 'Compases compuestos' },
    { t: 'p', h: 'En los compases anteriores cada tiempo se parte en dos mitades: son <span class="termino">compases simples</span>. En los <span class="termino">compases compuestos</span> cada tiempo se parte en <strong>tres</strong>. El más usado es el 6/8. Caben en él seis corcheas, pero no se marcan seis tiempos, sino dos, y cada uno vale una negra con puntillo. Se cuenta «<strong>un</strong>-dos-tres, <strong>cuatro</strong>-cinco-seis», y tiene el vaivén de las nanas y las barcarolas.' },
    { t: 'partitura', abc: `X:1
M:3/4
L:1/8
% tempo=96
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~t:tres grupos de dos"CE GC EG | CE GC EG | [M:6/8] "^~t:dos grupos de tres"CEG CEG | CEG CEG |]
[V:2] C,2 C,2 C,2 | C,2 C,2 C,2 | [M:6/8] C,3 C,3 | C,3 C,3 |]`, pie: 'Las mismas seis corcheas en 3/4 y en 6/8. Cambia lo que marca el bajo: tres golpes por compás o solo dos.' },
    { t: 'nota', tipo: 'ojo', h: '<p>3/4 y 6/8 duran lo mismo, seis corcheas, pero <strong>no son el mismo compás</strong>. Uno tiene tres tiempos que se dividen en dos; el otro, dos tiempos que se dividen en tres.</p>' },
    { t: 'pregunta', q: {
      enunciado: '¿Cuántos tiempos se marcan en un compás de 6/8, y qué figura vale cada uno?',
      opciones: ['Dos, de negra con puntillo', 'Seis, de negra', 'Tres, de negra', 'Dos, de negra'],
      correcta: 'Dos, de negra con puntillo',
      explicacion: 'Las seis corcheas se agrupan de tres en tres. Tres corcheas suman una negra con puntillo, y en el compás hay dos grupos.',
    } },

    { t: 'h2', h: 'La anacrusa' },
    { t: 'p', h: 'No todas las melodías empiezan en el acento. En «Cumpleaños feliz», el primer golpe fuerte cae en la sílaba «a»: lo que se canta antes, «cumple», es una <span class="termino">anacrusa</span>, un impulso previo al primer tiempo fuerte. Se escribe en un compás incompleto al principio, y es costumbre que el último compás dure justo lo que le falta a ese primero.' },
    { t: 'partitura', abc: `X:1
M:3/4
L:1/4
% tempo=112
K:C
"^~t:anacrusa"G | "_~t:1"c2 G | "_~t:1"E2 G | "_~t:1"F E D | "_~t:1"C2 |]`, pie: 'La primera nota es el tercer tiempo de un compás que no se ve. El último compás solo tiene los otros dos.' },
    { t: 'practica', gen: 'ritmos', nivel: 'basico', n: 4, titulo: 'Reconoce el ritmo en un compás de 4/4' },
    { t: 'nota', tipo: 'resumen', h: '<p>El pulso es el latido regular; el ritmo, lo que suena sobre él. Los pulsos se agrupan en compases por sus acentos. El número de arriba cuenta los tiempos y el de abajo dice qué figura vale uno. En los compases simples el tiempo se divide en dos; en los compuestos, como el 6/8, en tres. La anacrusa es lo que suena antes del primer acento.</p>' },
  ],
  practica: [
    { gen: 'compas-oido', nivel: 'unico' },
    { gen: 'ritmos', nivel: 'basico' },
    { gen: 'ritmos', nivel: 'avanzado' },
  ],
}
