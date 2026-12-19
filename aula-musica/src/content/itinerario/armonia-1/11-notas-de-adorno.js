export default {
  id: 'notas-de-adorno',
  titulo: 'Las notas de adorno',
  resumen: 'Las notas que no pertenecen al acorde y dan vida a una melodía: paso, floreo, apoyatura, retardo, anticipación, escapada y pedal. Cómo reconocerlas por cómo llegan y cómo salen.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Si una melodía solo pudiera usar notas del acorde que suena, sería un arpegio interminable. Las líneas que recordamos están llenas de notas ajenas a la armonía: son las <span class="termino">notas de adorno</span>, también llamadas notas extrañas. No se cifran, porque no forman acorde; se explican por su <strong>comportamiento</strong>.' },
    { t: 'p', h: 'Para clasificar una basta con tres preguntas: ¿cómo se llega a ella?, ¿cómo se sale?, ¿cae en tiempo fuerte o débil? Antes, claro, hay que saber qué acorde está sonando.' },
    { t: 'practica', gen: 'cifrar', nivel: 'voces', n: 4, titulo: 'Primero, reconoce el acorde' },

    { t: 'h2', h: 'Las que se mueven por grados' },
    { t: 'h3', h: 'La nota de paso' },
    { t: 'p', h: 'Rellena el hueco entre dos notas del acorde. Llega por grado y sigue por grado <strong>en la misma dirección</strong>. Suele ir en tiempo débil, donde pasa inadvertida.' },
    { t: 'partitura', ancho: 620, abc: `X:1
M:4/4
L:1/8
% tempo=80
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] c "^~t:paso"d e2 g "^~t:paso"f e2 | d "^~t:paso"c B2 c4 |]
[V:2] "_~I"[C,E,G,]8 | "_~V7"[G,,D,F,]4 "_~I"[C,E,]4 |]`, pie: 'Cada nota de paso une dos notas del acorde que están a distancia de tercera.' },
    { t: 'h3', h: 'El floreo o bordadura' },
    { t: 'p', h: 'Sale de una nota del acorde a la vecina y <strong>vuelve a la misma</strong>. Puede ser superior o inferior. Adorna una nota sin moverla de sitio.' },
    { t: 'partitura', ancho: 620, abc: `X:1
M:4/4
L:1/8
% tempo=80
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] e "^~t:floreo"f e2 g "^~t:floreo"a g2 | d "^~t:floreo"c d2 c4 |]
[V:2] "_~I"[C,E,G,]8 | "_~V7"[G,,F,B,]4 "_~I"[C,E,C]4 |]`, pie: 'Dos floreos superiores sobre la tónica y uno inferior sobre la dominante.' },

    { t: 'h2', h: 'Las que pesan: apoyatura y retardo' },
    { t: 'p', h: 'Las dos caen en <strong>tiempo fuerte</strong>, chocan con el acorde y resuelven bajando (a veces subiendo) un grado. Son las más expresivas. La diferencia está en la entrada.' },
    { t: 'h3', h: 'La apoyatura' },
    { t: 'p', h: 'Llega sin avisar, casi siempre <strong>por salto</strong>, y ocupa el lugar de la nota real, que aparece después.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=112
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] e2 c2 | "^~t:apoyatura"g2 f2 | "^~t:apoyatura"c2 B2 | c4 |]
[V:2] "_~I"[C,G,]4 | "_~IV"[F,,A,]4 | "_~V"[G,,D,G,]4 | "_~I"[C,E,G,]4 |]`, pie: 'El Sol choca con el {IV} y cae en Fa; el Do choca con el {V} y cae en la sensible.' },
    { t: 'h3', h: 'El retardo' },
    { t: 'p', h: 'La nota no salta: <strong>se queda</strong>. Pertenecía al acorde anterior, la armonía cambia debajo y ella tarda en moverse. Tiene tres fases: preparación, como nota del primer acorde; retardo, cuando choca con el segundo; y resolución, por grado y casi siempre hacia abajo.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=112
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] e2 "^~t:paso"d c | "^~t:preparación"c4- | "^~t:retardo"c2 "^~t:resolución"B2 | c4 |]
[V:2] "_~I"[C,G,]4 | "_~IV"[F,,A,]4 | "_~V"[G,,D,G,]4 | "_~I"[C,E,G,]4 |]`, pie: 'El Do es nota del {IV}, se prolonga sobre el {V} y baja a Si. Compáralo con el ejemplo anterior: el choque es el mismo, la manera de llegar no.' },
    { t: 'nota', tipo: 'truco', h: '<p>Los retardos se nombran por los intervalos que forman con el bajo. El del ejemplo es un 4–3: Do está a una cuarta de Sol, y Si, a una tercera. Los otros dos habituales en las voces superiores son el 7–6 y el 9–8.</p>' },

    { t: 'h2', h: 'Las que se adelantan o se escapan' },
    { t: 'h3', h: 'La anticipación' },
    { t: 'p', h: 'Es lo contrario del retardo: una voz llega antes de tiempo a una nota del acorde siguiente. Cuando el acorde cambia, la nota se repite y ya está en casa. Aparece mucho en las cadencias barrocas.' },
    { t: 'partitura', ancho: 620, abc: `X:1
M:4/4
L:1/4
% tempo=112
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] g2 e2 | d3 "^~t:anticipación"c | c4 |]
[V:2] "_~I"[C,G,]4 | "_~V7"[G,,F,B,]4 | "_~I"[C,E,C]4 |]`, pie: 'El Do del cuarto tiempo no pertenece al {V7}: se adelanta al acorde de tónica.' },
    { t: 'h3', h: 'La escapada' },
    { t: 'p', h: 'Sale de la nota del acorde por grado y se marcha <strong>saltando en la dirección contraria</strong>. Es breve, débil y ligera.' },
    { t: 'partitura', ancho: 560, abc: `X:1
M:4/4
L:1/8
% tempo=76
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] g2 e "^~t:escapada"f d2 B2 | c8 |]
[V:2] "_~I"[C,G,]4 "_~V7"[G,,F,]4 | "_~I"[C,E,]8 |]`, pie: 'El camino de Mi a Re sería un simple paso hacia abajo. La melodía sube antes a Fa y luego salta a Re.' },
    { t: 'pregunta', q: {
      enunciado: 'Sobre el acorde de {V} de Do mayor, en tiempo fuerte, la melodía salta a Do y después baja a Si. ¿Qué es ese Do?',
      opciones: ['Una apoyatura', 'Un retardo', 'Una nota de paso', 'Una anticipación'],
      correcta: 'Una apoyatura',
      explicacion: 'No pertenece al acorde (Sol, Si, Re), cae en tiempo fuerte, llega por salto y resuelve por grado. Si el Do viniera sonando del acorde anterior, sería un retardo.',
    } },

    { t: 'h2', h: 'La que no se mueve: el pedal' },
    { t: 'p', h: 'Un <span class="termino">pedal</span> es una nota larga, normalmente en el bajo, que se mantiene mientras los acordes cambian por encima. Empieza y acaba siendo nota del acorde; entre medias puede chocar con todo lo que pase. El de tónica afirma el final de una pieza y el de dominante acumula tensión antes de un regreso. El nombre viene del pedal del órgano.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=180
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] [EGc]4 | [FAc]4 | [FGB]4 | [EGc]4 |]
[V:2] "^~t:pedal""_~I"C,4- | "_~IV"C,4- | "_~V7"C,4- | "_~I"C,4 |]`, pie: 'Pedal de tónica. Los acordes se cifran como si el pedal no estuviera: el Do del bajo es ajeno al {V7}, y aun así el conjunto suena firme.' },

    { t: 'h2', h: 'Para reconocerlas' },
    { t: 'tabla', cabecera: ['Nota', 'Llega', 'Sale', 'Tiempo'], filas: [
      ['Paso', 'por grado', 'por grado, misma dirección', 'débil'],
      ['Floreo', 'por grado', 'vuelve a la misma nota', 'débil'],
      ['Apoyatura', 'por salto', 'por grado', 'fuerte'],
      ['Retardo', 'ya sonaba', 'por grado, hacia abajo', 'fuerte'],
      ['Anticipación', 'por grado', 'se repite en el acorde siguiente', 'débil'],
      ['Escapada', 'por grado', 'por salto, dirección contraria', 'débil'],
      ['Pedal', 'era del acorde', 'vuelve a ser del acorde', 'nota tenida'],
    ], pie: 'Es el comportamiento más común. En la música real hay variantes, como la nota de paso acentuada.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Al añadir adornos a un ejercicio, vuelve a revisarlo: una nota de paso puede crear unas quintas paralelas que no existían entre los acordes. Y al revés, un adorno entre medias no borra las que ya había.</p>' },
    { t: 'nota', tipo: 'resumen', h: '<p>Las notas de adorno no forman parte del acorde y se definen por cómo llegan y cómo salen. Paso y floreo se mueven por grados; apoyatura y retardo chocan en tiempo fuerte y resuelven; la anticipación se adelanta, la escapada huye saltando y el pedal permanece mientras todo cambia.</p>' },
  ],
  practica: [
    { gen: 'cifrar', nivel: 'voces' },
    { gen: 'intervalos', nivel: 'numero' },
    { gen: 'dictado-melodico', nivel: 'grados' },
  ],
}
