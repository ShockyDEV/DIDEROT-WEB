export default {
  id: 'tempo-matices-y-articulacion',
  titulo: 'Tempo, matices y articulación',
  resumen: 'Las indicaciones que dicen cómo hay que tocar: la velocidad, la intensidad, la manera de unir o separar las notas y los signos que ahorran papel al repetir.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Con las notas, las figuras y el compás ya se sabe qué hay que tocar. Falta el cómo. Dos personas pueden leer la misma partitura sin un solo error y hacer dos músicas distintas, porque una corre y la otra pasea, o porque una susurra lo que la otra declama. Para orientar esas decisiones hay signos y palabras, casi todas italianas.' },

    { t: 'h2', h: 'El tempo' },
    { t: 'p', h: 'El <span class="termino">tempo</span> es la velocidad del pulso. La forma más exacta de indicarlo es un número: los pulsos que caben en un minuto. «Negra = 60» significa un pulso por segundo; «negra = 120», dos. El aparato que marca esos pulsos es el <span class="termino">metrónomo</span>. La forma más antigua es una palabra al principio de la pieza, que habla tanto de la velocidad como del carácter.' },
    { t: 'tabla', cabecera: ['Indicación', 'Significado', 'Pulsos por minuto'], filas: [
      ['Largo', 'muy lento, amplio', '40 a 60'],
      ['Adagio', 'lento, con calma', '60 a 76'],
      ['Andante', 'tranquilo, «al paso»', '76 a 108'],
      ['Moderato', 'moderado', '108 a 120'],
      ['Allegro', 'rápido, animado', '120 a 168'],
      ['Presto', 'muy rápido', '168 a 200'],
    ], pie: 'Las cifras son orientativas: cambian de un metrónomo a otro y de una época a otra.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=66
K:C
"^~t:Adagio"E G c G | A F G2 | E G F D | C4 |]`, pie: 'Una melodía a 66 pulsos por minuto.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=152
K:C
"^~t:Allegro"E G c G | A F G2 | E G F D | C4 |]`, pie: 'Las mismas notas a 152. No ha cambiado ninguna figura, y parece otra pieza.' },
    { t: 'p', h: 'El tempo también puede variar por el camino. <strong>Accelerando</strong> pide ir cada vez más deprisa; <strong>ritardando</strong> o <strong>rallentando</strong>, cada vez más despacio; <strong>a tempo</strong>, volver a la velocidad anterior. El <span class="termino">calderón</span>, un arco con un punto debajo, detiene el pulso sobre una nota el tiempo que el intérprete crea conveniente.' },
    { t: 'p', h: 'Cambiar el tempo a propósito exige, antes, saber mantenerlo. En el ejercicio que sigue oirás cuatro pulsos de preparación: continúa marcándolos con el pie mientras suena el ritmo.' },
    { t: 'practica', gen: 'ritmos', nivel: 'avanzado', n: 4, titulo: 'Mantén el pulso y reconoce el ritmo' },

    { t: 'h2', h: 'Los matices' },
    { t: 'p', h: 'Los <span class="termino">matices</span>, o dinámica, indican la intensidad. Se abrevian con letras que se escriben debajo del pentagrama y que valen hasta que aparece otra:' },
    { t: 'tabla', cabecera: ['Signo', 'Se lee', 'Significa'], filas: [
      ['<em>pp</em>', 'pianissimo', 'muy suave'],
      ['<em>p</em>', 'piano', 'suave'],
      ['<em>mp</em>', 'mezzopiano', 'medio suave'],
      ['<em>mf</em>', 'mezzoforte', 'medio fuerte'],
      ['<em>f</em>', 'forte', 'fuerte'],
      ['<em>ff</em>', 'fortissimo', 'muy fuerte'],
    ] },
    { t: 'p', h: 'Para pasar poco a poco de una intensidad a otra se escribe <strong>crescendo</strong>, ir aumentando, o <strong>diminuendo</strong>, ir disminuyendo. También se dibujan con <span class="termino">reguladores</span>: dos líneas que se abren o se cierran.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=96
K:C
!p!!<(!C D E F | G A !<)!!f!c2 | !>(!B A G F | E D !>)!!p!C2 |]`, pie: 'De suave a fuerte y vuelta a suave. El reproductor de la página toca todas las notas con la misma fuerza: los matices tienes que ponerlos tú, cantándola.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Intensidad y velocidad son independientes. <em>Piano</em> no quiere decir lento, ni <em>forte</em> rápido. Es un error muy común al cantar en grupo: al bajar la voz, todo el mundo frena. Prueba a cantar una canción muy suave y muy deprisa.</p>' },
    { t: 'nota', tipo: 'historia', h: '<p>El piano debe su nombre a los matices. En el clave, pulsar con más fuerza una tecla apenas cambia el sonido. Hacia 1700, Bartolomeo Cristofori construyó en Florencia un teclado con martillos que sí respondía al dedo y podía tocar <em>piano e forte</em>. El nombre se fue acortando.</p>' },

    { t: 'h2', h: 'La articulación' },
    { t: 'p', h: 'La <span class="termino">articulación</span> es la manera de unir o separar las notas, como la pronunciación al hablar:' },
    { t: 'definiciones', items: [
      ['Ligado (legato)', 'Las notas se tocan sin hueco entre ellas, en un solo gesto o una sola respiración. Se indica con una línea curva que las abarca, la ligadura de expresión.'],
      ['Picado (staccato)', 'Notas cortas y separadas. Se indica con un punto encima o debajo de la cabeza.'],
      ['Subrayado (tenuto)', 'La nota se sostiene todo su valor, con un poco de peso. Se indica con una raya.'],
      ['Acento', 'La nota se ataca con más fuerza que las vecinas. Se indica con un ángulo tumbado, &gt;.'],
    ] },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=96
K:C
"^~t:ligado"(C D E F) | "^~t:picado".G .F .E .D | "^~t:subrayado"!tenuto!E !tenuto!G !tenuto!F !tenuto!D | "^~t:acentos"!accent!E D !accent!C2 |]`, pie: 'Los cuatro signos en la partitura.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=96
K:C
"^~t:ligado"C D E F | "^~t:picado"G/2 z/2 F/2 z/2 E/2 z/2 D/2 z/2 |]`, pie: 'Cómo suenan, más o menos, las negras ligadas y las picadas: en las picadas, la mitad de cada tiempo es silencio.' },
    { t: 'pregunta', q: {
      enunciado: 'Una negra lleva un punto justo encima de la cabeza. ¿Qué indica?',
      opciones: ['Que se toca corta y separada', 'Que dura un tiempo y medio', 'Que se toca más fuerte', 'Que se une a la siguiente'],
      correcta: 'Que se toca corta y separada',
      explicacion: 'Encima o debajo de la cabeza, el punto es un picado. El puntillo, que alarga la nota, se escribe a su derecha.',
    } },

    { t: 'h2', h: 'Los signos de repetición' },
    { t: 'p', h: 'Cuando un pasaje se repite no hace falta escribirlo dos veces. Una doble barra con dos puntos manda volver a la barra con puntos anterior o, si no la hay, al principio. Si el final cambia, se usan <span class="termino">casillas</span>: la primera vez se toca la marcada con un 1; la segunda, se salta esa y se toca la del 2.' },
    { t: 'partitura', sonido: false, abc: `X:1
M:4/4
L:1/4
% tempo=108
K:C
|: C D E F |1 G2 E2 :|2 G2 C2 |]`, pie: 'Tres compases escritos.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=108
K:C
C D E F | G2 E2 | C D E F | G2 C2 |]`, pie: 'Cuatro compases que suenan: así se lee el ejemplo anterior.' },
    { t: 'p', h: 'Para saltos más largos hay palabras. <strong>Da capo</strong> (D.C.) significa volver al principio; <strong>dal segno</strong> (D.S.), volver al lugar marcado con un signo parecido a una S cruzada. Si se añade <strong>al fine</strong>, se termina donde pone <em>Fine</em>.' },
    { t: 'pregunta', q: {
      enunciado: 'Una pieza tiene dos secciones, A y B. Al final de A pone «Fine» y al final de B, «D.C. al Fine». ¿En qué orden suena?',
      opciones: ['A, B, A', 'A, B, A, B', 'A, A, B', 'B, A, B'],
      correcta: 'A, B, A',
      explicacion: 'Se toca A sin detenerse en el «Fine» y después B. Al llegar a «D.C.» se vuelve al principio y se termina en el «Fine», al final de A.',
    } },
    { t: 'nota', tipo: 'resumen', h: '<p>El tempo es la velocidad del pulso y se indica con palabras o con pulsos por minuto. Los matices van de <em>pp</em> a <em>ff</em>; los reguladores marcan los cambios graduales. La articulación dice si las notas se unen, se separan o se acentúan. Las barras con puntos, las casillas y el <em>da capo</em> ahorran escribir lo que se repite.</p>' },
  ],
  practica: [
    { gen: 'ritmos', nivel: 'basico' },
    { gen: 'ritmos', nivel: 'avanzado' },
    { gen: 'compas-oido', nivel: 'unico' },
  ],
}
