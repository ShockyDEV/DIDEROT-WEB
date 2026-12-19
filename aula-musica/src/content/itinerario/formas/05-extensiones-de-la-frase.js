export default {
  id: 'extensiones-de-la-frase',
  titulo: 'Las extensiones de la frase',
  resumen: 'Por qué hay frases de cinco, seis o siete compases: música añadida al principio, en medio o al final de una frase que, en el fondo, sigue siendo de cuatro.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'En cuanto abres una partitura real aparecen frases de cinco, seis o siete compases. Casi siempre son frases de cuatro a las que se ha añadido algo. Esa música añadida se llama <span class="termino">extensión</span>, y hay una prueba sencilla para reconocerla: <strong>tápala con la mano y canta lo que queda; si sale una frase completa, era una extensión</strong>. Eso no significa que sobre: crea expectación, da un respiro o subraya un final. Quien espera cuatro compases nota el quinto, aunque no los esté contando.' },
    { t: 'p', h: 'Para oírlo con claridad vamos a tomar una sola frase y alargarla de todas las formas posibles. Memorízala antes de seguir:' },
    { t: 'partitura', abc: `X:1
M:2/4
L:1/8
% tempo=84
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] "^~t:frase original"c2 AF | d2 B2 | cB GE | F4 |]
[V:2] "_~I"F,,2 [C,F,A,]2 | "_~IV"B,,2 [D,F,]2 | "_~V7"C,2 [G,B,]2 | "_~I""_~c:CAP"[F,,C,F,A,]4 |]`, pie: 'Cuatro compases: tónica, subdominante, dominante y tónica. Lo mínimo para decir algo completo.' },
    { t: 'tabla', cabecera: ['Extensión', 'Dónde está', 'Cómo se consigue'], filas: [
      ['Inicial', 'antes de la frase', 'acompañamiento solo, anacrusa alargada'],
      ['Intermedia', 'dentro de la frase', 'repetición, eco, secuencia'],
      ['Terminal precadencial', 'antes de la tónica final', 'cadencia rota, dominante prolongada'],
      ['Terminal poscadencial', 'después de la tónica final', 'confirmación de la cadencia'],
    ] },

    { t: 'h2', h: 'Extensión inicial' },
    { t: 'p', h: 'La <span class="termino">extensión inicial</span> prepara la entrada de la melodía. Lo más habitual es que el acompañamiento empiece solo y establezca el compás, la tonalidad y el carácter. Cualquiera que haya acompañado a un cantante ha hecho una.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=84
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] "^~t:extensión"z4 | z4 | "^~t:frase"c2 AF | d2 B2 | cB GE | F4 |]
[V:2] "_~I"F,,2 [C,F,A,]2 | F,,2 [C,F,A,]2 | F,,2 [C,F,A,]2 | "_~IV"B,,2 [D,F,]2 | "_~V7"C,2 [G,B,]2 | "_~I""_~c:CAP"[F,,C,F,A,]4 |]`, pie: 'Dos compases de acompañamiento y, después, la frase intacta: 2 + 4.' },
    { t: 'p', h: 'La otra posibilidad es la <strong>anacrusa extendida</strong>: en lugar de una o dos notas, la melodía toma carrerilla con una escala o un arpegio que puede durar un compás entero o más.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>El primer movimiento de la Sonata «Claro de luna» de Beethoven empieza así: los arpegios suenan solos durante varios compases antes de que aparezca la melodía.</p>' },

    { t: 'h2', h: 'Extensión intermedia' },
    { t: 'p', h: 'La <span class="termino">extensión intermedia</span> detiene el avance en mitad de la frase. Se insiste en un compás que ya se ha oído y la cadencia se retrasa. La repetición puede ser literal o en forma de <span class="termino">eco</span>, es decir, en otra octava o con menos intensidad.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=84
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] c2 AF | d2 B2 | "^~t:eco"D2 B,2 | cB GE | F4 |]
[V:2] "_~I"F,,2 [C,F,A,]2 | "_~IV"B,,2 [D,F,]2 | B,,2 [D,F,]2 | "_~V7"C,2 [G,B,]2 | "_~I""_~c:CAP"[F,,C,F,A,]4 |]`, pie: 'El segundo compás se repite una octava más abajo: cinco compases.' },
    { t: 'p', h: 'El otro recurso es la <strong>secuencia</strong>. El fragmento se transporta una o más veces, y esta vez la armonía también se mueve. Así la insistencia no parece un freno, sino un camino más largo hacia el mismo sitio.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=84
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] c2 AF | d2 B2 | "^~t:secuencia"c2 A2 | B2 G2 | cB GE | F4 |]
[V:2] "_~I"F,,2 [C,F,A,]2 | "_~IV"B,,2 [D,F,]2 | "_~I6"A,,2 [C,F,]2 | "_~ii"G,,2 [D,G,]2 | "_~V7"C,2 [G,B,]2 | "_~I""_~c:CAP"[F,,C,F,A,]4 |]`, pie: 'La tercera descendente Re–Si♭ baja dos veces por grados, en paralelo con el bajo, antes de llegar a la dominante: seis compases.' },

    { t: 'h2', h: 'Extensión terminal' },
    { t: 'h3', h: 'Antes del final: precadencial' },
    { t: 'p', h: 'La <span class="termino">extensión precadencial</span> aplaza la tónica cuando ya la esperábamos. Su herramienta favorita es la cadencia rota: {V7} va a {vi} y hay que volver a intentarlo. También sirve quedarse en la dominante más tiempo de lo previsto o repetir la cuarta y sexta cadencial.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=84
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] c2 AF | d2 B2 | cB GE | F4 | "^~t:extensión"d2 B2 | A2 GE | F4 |]
[V:2] "_~I"F,,2 [C,F,A,]2 | "_~IV"B,,2 [D,F,]2 | "_~V7"C,2 [G,B,]2 | "_~vi""_~c:CR"[D,F,A,]4 | "_~IV"B,,2 [D,F,]2 | "_~I64"[C,F,A,]2 "_~V7"[C,G,B,]2 | "_~I""_~c:CAP"[F,,C,F,A,]4 |]`, pie: 'En el compás 4 la melodía ha llegado a Fa, pero el bajo la engaña con un Re. La frase retrocede hasta la subdominante, lo intenta otra vez y cierra.' },
    { t: 'h3', h: 'Después del final: poscadencial' },
    { t: 'p', h: 'La <span class="termino">extensión poscadencial</span> viene cuando la frase ya ha terminado. No aporta tensión nueva: confirma la tónica, a menudo con el bajo quieto o repitiendo la cadencia. Si es larga y cierra una sección entera, recibe el nombre de <span class="termino">codetta</span>; si cierra la obra, el de <span class="termino">coda</span>.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=84
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] c2 AF | d2 B2 | cB GE | F4 | "^~t:extensión"F2 B2 | A2 c2 | c2 E2 | F4 |]
[V:2] "_~I"F,,2 [C,F,A,]2 | "_~IV"B,,2 [D,F,]2 | "_~V7"C,2 [G,B,]2 | "_~I""_~c:CAP"[F,,C,F,A,]4 | "_~IV64"F,,2 [D,B,]2 | "_~I"F,,2 [C,A,]2 | "_~V7"C,2 [G,B,]2 | "_~I"[F,,C,F,A,]4 |]`, pie: 'La cadencia auténtica está en el compás 4. Lo que sigue es una despedida: ocho compases que siguen siendo una frase de cuatro.' },
    { t: 'nota', tipo: 'ojo', h: '<p>No confundas las dos extensiones terminales. La pregunta es siempre la misma: <strong>¿ha sonado ya la tónica conclusiva?</strong> Si no, la extensión es precadencial; si ya ha sonado, poscadencial.</p>' },
    { t: 'pregunta', q: {
      enunciado: 'Una frase llega a {V7}, resuelve en {vi} y necesita dos compases más para alcanzar {I} con la tónica en la melodía. ¿Qué tipo de extensión es?',
      opciones: ['Terminal precadencial', 'Terminal poscadencial', 'Intermedia por secuencia', 'Inicial'],
      correcta: 'Terminal precadencial',
      explicacion: 'La cadencia rota esquiva la tónica, así que el final todavía no ha llegado. Todo lo que se añade antes de ese final es precadencial.',
    } },
    { t: 'practica', gen: 'cadencias', nivel: 'oir', n: 4, titulo: '¿Cierra de verdad o es una cadencia rota?' },

    { t: 'h2', h: 'Lo contrario: la elisión' },
    { t: 'p', h: 'A veces la cuenta no sale porque falta un compás. En la <span class="termino">elisión</span> el final de una frase es a la vez el comienzo de la siguiente: la tónica que cierra ya está abriendo. Al contar, ese compás pertenece a las dos.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:2/4
L:1/8
% tempo=84
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] "^~f:a"c2 AF | d2 B2 | cB GE | "^~f:b"F2 Ac | d2 B2 | A2 GE | F4 |]
[V:2] "_~I"F,,2 [C,F,A,]2 | "_~IV"B,,2 [D,F,]2 | "_~V7"C,2 [G,B,]2 | "_~I""_~c:CAP"F,,2 [C,F,A,]2 | "_~IV"B,,2 [D,F,]2 | "_~I64"[C,F,A,]2 "_~V7"[C,G,B,]2 | "_~I""_~c:CAP"[F,,C,F,A,]4 |]`, pie: 'El Fa del compás 4 termina la frase a y empieza la b. Dos frases de cuatro compases ocupan siete.' },

    { t: 'h2', h: 'Cómo analizar una frase irregular' },
    { t: 'lista', ordenada: true, items: [
      'Busca la cadencia y cuenta hacia atrás hasta el comienzo de la melodía.',
      'Si sobran compases, mira cuáles repiten o transportan el anterior: son candidatos a extensión intermedia.',
      'Comprueba si hay más de una llegada a la tónica, o un intento fallido.',
      'Toca la frase sin los compases sospechosos. Si se sostiene, has encontrado su esqueleto.',
    ] },
    { t: 'nota', tipo: 'resumen', h: '<p>Una extensión alarga la frase sin cambiar su esqueleto. Puede ir antes (inicial), en medio (repetición, eco, secuencia) o al final: precadencial si retrasa la tónica, poscadencial si la confirma. Para analizarla, busca primero la frase de cuatro compases que hay debajo.</p>' },
  ],
  practica: [
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'progresiones-oido', nivel: 'mayor' },
    { gen: 'cifrar', nivel: 'inversiones' },
  ],
}
