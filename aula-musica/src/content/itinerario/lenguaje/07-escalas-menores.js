export default {
  id: 'escalas-menores',
  titulo: 'Las escalas menores',
  resumen: 'Cada armadura sirve para dos tonalidades, una mayor y otra menor. Cómo encontrar el relativo menor, por qué la escala menor tiene tres formas y qué son los tonos homónimos.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Toca las teclas blancas de La a La. Son las mismas siete notas de Do mayor, pero ahora el oído descansa en La y el color es otro, más oscuro. Al cambiar la tónica, los semitonos caen en otro sitio. Acabas de tocar una <span class="termino">escala menor</span>. Mayor y menor son los dos <span class="termino">modos</span> en los que se ha escrito la mayor parte de la música occidental desde el Barroco.' },
    { t: 'escala', tono: 'Am', marcas: ['La', 'Si', 'Do', 'Re', 'Mi', 'Fa', 'Sol', 'La'], pie: 'La menor natural: los semitonos están entre las notas 2–3 y 5–6.' },
    { t: 'nota', tipo: 'clave', h: '<p>Escala menor natural: <strong>tono, semitono, tono, tono, semitono, tono, tono</strong>. Lo que más se oye es la tercera nota, que está a un tono y medio de la tónica. En la escala mayor está a dos tonos.</p>' },
    { t: 'p', h: 'Se suele decir que el mayor es alegre y el menor, triste. Como primera orientación sirve, pero es en parte una costumbre: hay danzas muy vivas en menor y canciones melancólicas en mayor. La velocidad, el ritmo y la letra pesan tanto como la escala.' },

    { t: 'h2', h: 'El relativo menor' },
    { t: 'p', h: 'Do mayor y La menor comparten todas sus notas y, por tanto, la armadura. Son <span class="termino">tonos relativos</span>. Toda tonalidad mayor tiene un relativo menor, y hay dos maneras de encontrarlo que llevan al mismo sitio:' },
    { t: 'lista', items: [
      'Es la <strong>sexta nota</strong> de la escala mayor. En Sol mayor (Sol, La, Si, Do, Re, Mi), el relativo es Mi menor.',
      'Está <strong>un tono y medio por debajo</strong> de la tónica mayor, es decir, tres semitonos. De Fa se baja a Re: Re menor.',
    ] },
    { t: 'p', h: 'Entonces, ante una armadura, ¿cómo saber si la pieza está en mayor o en menor? Mira la nota final, sobre todo la más grave: casi siempre es la tónica. Si la armadura no tiene nada y la pieza acaba en La, lo más probable es que esté en La menor. La segunda pista es la alteración que vas a conocer enseguida.' },
    { t: 'pregunta', q: {
      enunciado: '¿Cuál es el relativo menor de Re mayor?',
      opciones: ['Si menor', 'Re menor', 'La menor', 'Fa♯ menor'],
      correcta: 'Si menor',
      explicacion: 'Si es la sexta nota de Re mayor (Re, Mi, Fa♯, Sol, La, Si) y está un tono y medio por debajo de Re. Las dos tonalidades llevan Fa♯ y Do♯.',
    } },
    { t: 'practica', gen: 'armaduras', nivel: 'menores', n: 5, titulo: 'Armaduras de las tonalidades menores' },

    { t: 'h2', h: 'La menor armónica' },
    { t: 'p', h: 'En la escala mayor, la séptima nota está a un semitono de la tónica y parece empujar hacia ella. En la menor natural está a un tono, y el empuje se pierde. Para recuperarlo, los compositores suben esa nota un semitono. El resultado es la <span class="termino">escala menor armónica</span>.' },
    { t: 'escala', tono: 'Am', forma: 'armonica', marcas: ['La', 'Si', 'Do', 'Re', 'Mi', 'Fa', 'Sol♯', 'La'], pie: 'La menor armónica. El Sol♯ lleva a La con mucha más fuerza que el Sol.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Ese sostenido <strong>no forma parte de la armadura</strong>: se escribe como alteración accidental cada vez que aparece. Por eso delata al modo menor. Si en una pieza sin armadura ves varios Sol♯, estás casi seguro en La menor.</p>' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>Vuelve al comienzo de «Para Elisa», en la lección 5. No hay armadura y la melodía reposa en La; poco después aparece un Sol♯. Son las dos pistas a la vez: La menor.</p>' },

    { t: 'h2', h: 'La menor melódica' },
    { t: 'p', h: 'Subir la séptima tiene un precio: entre la sexta y la séptima queda un hueco de un tono y medio, de Fa a Sol♯, difícil de cantar. Cuando la melodía asciende, la solución habitual es subir también la sexta. Es la <span class="termino">escala menor melódica</span>. Al descender ya no hace falta empujar hacia la tónica, así que se vuelve a las notas de la natural.' },
    { t: 'escala', tono: 'Am', forma: 'melodica', marcas: ['La', 'Si', 'Do', 'Re', 'Mi', 'Fa♯', 'Sol♯', 'La'], pie: 'La menor melódica al subir: de Mi a La suena igual que en La mayor.' },
    { t: 'notas', notas: 'A4 G4 F4 E4 D4 C4 B3 A3', etiquetas: ['La', 'Sol', 'Fa', 'Mi', 'Re', 'Do', 'Si', 'La'], pie: 'Al bajar, la misma escala recupera el Sol y el Fa naturales.' },
    { t: 'tabla', cabecera: ['Forma', 'Sexta nota', 'Séptima nota', 'En La menor'], filas: [
      ['Natural', 'sin cambio', 'sin cambio', 'Fa, Sol'],
      ['Armónica', 'sin cambio', 'elevada', 'Fa, Sol♯'],
      ['Melódica, al subir', 'elevada', 'elevada', 'Fa♯, Sol♯'],
      ['Melódica, al bajar', 'sin cambio', 'sin cambio', 'Sol, Fa'],
    ], pie: 'Las cinco primeras notas son idénticas en todas las formas.' },
    { t: 'p', h: 'No son tres tonalidades distintas, sino tres maneras de usar la misma. Una pieza en La menor puede pasar de una forma a otra en un solo compás, según suba, baje o busque un final rotundo.' },
    { t: 'practica', gen: 'escalas', nivel: 'ver', n: 4, titulo: '¿Mayor o alguna de las menores?' },

    { t: 'h2', h: 'Tonos homónimos' },
    { t: 'p', h: 'Los <span class="termino">tonos homónimos</span> tienen la misma tónica y distinto modo: Do mayor y Do menor. Aquí sí cambian las notas. Do menor rebaja un semitono la tercera, la sexta y la séptima, y su armadura es la de su relativo, Mi♭ mayor, con tres bemoles.' },
    { t: 'escala', tono: 'Cm', marcas: ['Do', 'Re', 'Mi♭', 'Fa', 'Sol', 'La♭', 'Si♭', 'Do'], pie: 'Do menor natural. Compárala con la escala de Do mayor.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=92
K:C
"^~t:mayor"C D E F | G2 C2 | "^~t:menor"C D _E F | G2 C2 |]`, pie: 'El mismo giro en los dos modos. Basta con cambiar la tercera nota para que cambie el color.' },
    { t: 'nota', tipo: 'resumen', h: '<p>Los tonos relativos comparten armadura y tienen distinta tónica; los homónimos comparten tónica y tienen distinta armadura. La escala menor natural solo usa las notas de la armadura. La armónica eleva la séptima. La melódica eleva la sexta y la séptima al subir, y las deja naturales al bajar.</p>' },
  ],
  practica: [
    { gen: 'armaduras', nivel: 'menores' },
    { gen: 'armaduras', nivel: 'todas' },
    { gen: 'escalas', nivel: 'ver' },
    { gen: 'escalas', nivel: 'oir' },
  ],
}
