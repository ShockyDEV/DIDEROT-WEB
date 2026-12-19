export default {
  id: 'modulacion-a-la-dominante',
  titulo: 'Modular a la dominante',
  resumen: 'Qué es modular, qué tonalidades están cerca y cómo pasar del modo mayor a su dominante con cada acorde pivote posible o mediante un cambio cromático.',
  minutos: 35,
  bloques: [
    { t: 'p', h: 'Una dominante secundaria ilumina un acorde durante un momento. <span class="termino">Modular</span> es ir más lejos: abandonar la tónica y establecer otra en su lugar. Entre los dos extremos no hay una frontera exacta, sino una cuestión de duración y de peso.' },
    { t: 'definiciones', items: [
      ['Tonicalización', 'Dura uno o dos acordes y la tónica original vuelve dentro de la misma frase.'],
      ['Inflexión', 'Ocupa algo más, a veces toda una semifrase, pero no llega a asentarse.'],
      ['Modulación', 'La nueva tonalidad se confirma con una cadencia y la música continúa en ella.'],
    ] },

    { t: 'h2', h: 'Las tonalidades vecinas' },
    { t: 'p', h: 'Cuantas más notas comparten dos tonalidades, más fácil es pasar de una a otra. Se llaman <span class="termino">vecinas</span> las que tienen la misma armadura o una sola alteración de diferencia. Cada tonalidad tiene cinco, y sus tónicas coinciden con los acordes mayores y menores de la escala.' },
    { t: 'tabla', cabecera: ['Desde', 'Misma armadura', 'Un sostenido más', 'Un bemol más'], filas: [
      ['Do mayor', 'La menor', 'Sol mayor y Mi menor', 'Fa mayor y Re menor'],
      ['La menor', 'Do mayor', 'Mi menor y Sol mayor', 'Re menor y Fa mayor'],
    ] },
    { t: 'practica', gen: 'tonos-vecinos', nivel: 'vecinas', n: 4, titulo: 'Encuentra la tonalidad vecina' },

    { t: 'h2', h: 'Maneras de modular' },
    { t: 'lista', items: [
      '<strong>Diatónica</strong>: un acorde que pertenece a las dos tonalidades sirve de puente. Es el <span class="termino">acorde pivote</span>.',
      '<strong>Cromática</strong>: una voz altera una nota por semitono y lleva directamente a la nueva dominante.',
      '<strong>Directa</strong>: una frase termina en una tonalidad y la siguiente empieza en otra, sin transición.',
      '<strong>Enarmónica</strong>: un acorde se reinterpreta cambiando el nombre de sus notas. Conduce a tonalidades lejanas y queda fuera de este curso.',
    ] },

    { t: 'h2', h: 'A la dominante con acorde pivote' },
    { t: 'p', h: 'En el modo mayor, la dominante es el destino más habitual. Solo una nota separa las dos tonalidades: en Do mayor hay Fa; en Sol mayor, Fa♯. Los acordes que no contienen esa nota son comunes a ambas.' },
    { t: 'tabla', cabecera: ['Acorde', 'En Do mayor', 'En Sol mayor'], filas: [
      ['La menor', '{vi}', '{ii}'],
      ['Do mayor', '{I}', '{IV}'],
      ['Sol mayor', '{V}', '{I}'],
      ['Mi menor', '{iii}', '{vi}'],
    ], pie: 'De más a menos frecuente. Los acordes {ii}, {IV} y {viio} de Do mayor llevan Fa y no sirven de pivote.' },
    { t: 'nota', tipo: 'clave', h: '<p>El plan es siempre el mismo: afirmar la primera tonalidad, tocar el pivote, seguir con la <strong>dominante de la nueva</strong> y confirmar con una cadencia. El pivote se cifra dos veces, porque se entra en él con un significado y se sale con otro.</p>' },

    { t: 'h3', h: '{vi} se convierte en {ii}' },
    { t: 'p', h: 'Es el camino preferido. En la nueva tonalidad el pivote es una subdominante, así que la cadencia completa se forma sola. En primera inversión funciona igual de bien.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V65 | I vi=[G]ii | V7 I', final: 'R', pie: 'De Do mayor a Sol mayor. La menor cierra un mundo y abre el otro.' },

    { t: 'h3', h: '{I} se convierte en {IV}' },
    { t: 'p', h: 'La propia tónica pasa a ser subdominante. El giro resulta muy suave: nadie nota nada hasta que aparece la nueva dominante.' },
    { t: 'ejemplo', tono: 'Bb', prog: 'I V65 | I=[F]IV V7 | I', final: 'R', pie: 'De Si♭ mayor a Fa mayor. El Mi natural del {V7} es la señal del cambio.' },

    { t: 'h3', h: '{V} se convierte en {I}' },
    { t: 'p', h: 'Se llega a la dominante y se decide quedarse en ella. Es sencillo, pero poco concluyente: la cadencia que viene después tiene que hacer todo el trabajo.' },
    { t: 'ejemplo', tono: 'A', prog: 'I IV | V=[E]I ii6 | V7 I', final: 'R', pie: 'De La mayor a Mi mayor. Hasta el {V7} final no queda claro que Mi es la nueva tónica.' },

    { t: 'h3', h: '{iii} se convierte en {vi}' },
    { t: 'p', h: 'Es el menos usado, porque el propio {iii} ya es raro. Conviene que le siga una subdominante.' },
    { t: 'ejemplo', tono: 'Bb', prog: 'I iii=[F]vi | ii65 V7 | I', final: 'R', pie: 'De Si♭ mayor a Fa mayor a través de Re menor.' },
    { t: 'pregunta', q: {
      enunciado: 'Quieres modular de Re mayor a La mayor. ¿Cuál de estos acordes no sirve de pivote?',
      opciones: ['Sol mayor', 'Si menor', 'Re mayor', 'Fa♯ menor'],
      correcta: 'Sol mayor',
      explicacion: 'La mayor tiene Sol♯, así que un acorde con Sol natural no le pertenece. Los otros tres son {vi}, {I} y {iii} en Re mayor, y {ii}, {IV} y {vi} en La mayor.',
    } },

    { t: 'h2', h: 'La modulación cromática' },
    { t: 'p', h: 'Aquí no hay acorde común. Un acorde que contiene el 4.º grado lo eleva un semitono y se convierte en la nueva dominante: {ii} da lugar a {V}, y {IV} a {viio}. Ese 4.º grado elevado es la sensible de la tonalidad de llegada.' },
    { t: 'ejemplo', tono: 'G', prog: 'I ii6 | [D]V65 I | ii65 V7 | I', final: 'R', pie: 'De Sol mayor a Re mayor: el bajo sube Do, Do♯, Re.' },
    { t: 'ejemplo', tono: 'F', prog: 'I IV | [C]viio7 I | ii65 V7 | I', final: 'R', pie: 'De Fa mayor a Do mayor. En el bajo, Si♭ sube a Si natural; en el contralto, Si♭ baja a La♭.' },
    { t: 'p', h: 'La regla es la de las dominantes secundarias: el semitono lo hace una misma voz, o habrá falsa relación.' },

    { t: 'h2', h: 'Volver a casa' },
    { t: 'p', h: 'Para regresar basta con deshacer la alteración. Si la nueva tónica recibe una séptima menor, vuelve a ser la dominante de siempre.' },
    { t: 'ejemplo', tono: 'D', prog: 'I vi=[A]ii | V7 I | [D]V42 I6 | ii65 V7 | I', pie: 'De Re mayor a La mayor y vuelta. El Sol natural del bajo deshace la modulación.' },
    { t: 'p', h: 'Este recorrido sostiene la forma de innumerables piezas: salir de la tónica, instalarse en la dominante y regresar. Así se organizan muchas danzas barrocas, y en la sonata clásica en modo mayor el segundo grupo temático suele aparecer en la dominante.' },
    { t: 'nota', tipo: 'truco', h: '<p>Al armonizar una melodía, sospecha que hay modulación si aparece el 4.º grado elevado, si la antigua sensible baja en vez de subir o si la frase se detiene con firmeza en el 5.º grado.</p>' },
    { t: 'nota', tipo: 'resumen', h: '<p>Modular es establecer otra tónica con una cadencia. Del modo mayor a su dominante hay cuatro pivotes: {vi}, {I}, {V} y {iii}, que pasan a ser {ii}, {IV}, {I} y {vi}. La vía cromática eleva el 4.º grado en una misma voz. Para volver, se rebaja de nuevo.</p>' },
  ],
  practica: [
    { gen: 'tonos-vecinos', nivel: 'vecinas' },
    { gen: 'tonos-vecinos', nivel: 'pivote' },
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'cifrar', nivel: 'voces' },
  ],
}
