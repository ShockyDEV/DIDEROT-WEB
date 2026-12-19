export default {
  id: 'alteraciones-tono-y-semitono',
  titulo: 'Alteraciones, tono y semitono',
  resumen: 'Cómo se mide la distancia entre dos notas vecinas, qué hacen el sostenido, el bemol y el becuadro, y por qué una misma tecla puede tener dos nombres.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'En la primera lección quedaron sin nombre las teclas negras. Para dárselo hace falta antes una unidad de medida, porque no todas las notas vecinas están a la misma distancia, aunque en el pentagrama lo parezca.' },

    { t: 'h2', h: 'Tono y semitono' },
    { t: 'p', h: 'El <span class="termino">semitono</span> es la distancia que hay de una tecla a la que está justo al lado, sea blanca o negra. Es la más pequeña que se usa normalmente en nuestra música, aunque otras tradiciones, como la árabe o la india, manejan distancias aún menores. Dos semitonos forman un <span class="termino">tono</span>.' },
    { t: 'p', h: 'Entre dos teclas blancas seguidas casi siempre hay una negra en medio, así que de una a otra hay un tono. Solo en dos sitios falta esa tecla negra: <strong>entre Mi y Fa, y entre Si y Do</strong>. Ahí la distancia es de un semitono.' },
    { t: 'teclado', notas: 'E4 F4 B4 C5', octavas: 1, pie: 'Los dos semitonos naturales: Mi–Fa y Si–Do. No hay tecla negra que los separe.' },
    { t: 'tabla', cabecera: ['Do–Re', 'Re–Mi', 'Mi–Fa', 'Fa–Sol', 'Sol–La', 'La–Si', 'Si–Do'], filas: [
      ['tono', 'tono', '<strong>semitono</strong>', 'tono', 'tono', 'tono', '<strong>semitono</strong>'],
    ], pie: 'De un Do al siguiente hay cinco tonos y dos semitonos: doce semitonos en total.' },
    { t: 'notas', notas: 'C4 D4 E4 F4', etiquetas: ['Do', 'Re', 'Mi', 'Fa'], dur: 2, pie: 'De Do a Re hay un tono. De Mi a Fa, un semitono: las notas suenan más pegadas.' },
    { t: 'nota', tipo: 'clave', h: '<p>Aprende de memoria estos dos semitonos. De ellos dependen las escalas, los intervalos y los acordes: casi todo lo que viene después empieza por saber que <strong>Mi–Fa y Si–Do están más cerca</strong> que las demás.</p>' },
    { t: 'nota', tipo: 'truco', h: '<p>Para medir una distancia, cuenta los pasos de tecla en tecla y no las teclas. De Do a Mi se pasa por Do♯, Re, Re♯ y Mi: cuatro pasos, cuatro semitonos, dos tonos.</p>' },

    { t: 'h2', h: 'Las alteraciones' },
    { t: 'p', h: 'Una <span class="termino">alteración</span> es un signo que modifica la altura de una nota sin cambiarle el nombre de base. Las tres principales son estas:' },
    { t: 'tabla', cabecera: ['Signo', 'Nombre', 'Efecto'], filas: [
      ['♯', 'Sostenido', 'Sube la nota un semitono'],
      ['♭', 'Bemol', 'Baja la nota un semitono'],
      ['♮', 'Becuadro', 'Anula la alteración anterior: la nota vuelve a ser natural'],
    ], pie: 'También existen el doble sostenido y el doble bemol, que mueven la nota dos semitonos.' },
    { t: 'p', h: 'Al hablar, la alteración va detrás, «Fa sostenido»; al escribir, va <strong>delante</strong> de la nota y a su misma altura, para que quien lee la vea a tiempo.' },
    { t: 'notas', notas: 'F4 F#4 F4 B4 Bb4 B4', etiquetas: ['Fa', 'Fa♯', 'Fa♮', 'Si', 'Si♭', 'Si♮'], pie: 'El sostenido sube el Fa y el becuadro lo devuelve a su sitio. El bemol baja el Si y el becuadro lo repone.' },
    { t: 'nota', tipo: 'historia', h: '<p>Los signos ♭ y ♮ nacieron de una misma letra, la b, que en la notación medieval nombraba el Si. Se escribía redondeada cuando la nota era más baja (b molle, «b blanda», de donde viene bemol) y cuadrada cuando no lo era (b quadrum, de donde viene becuadro).</p>' },

    { t: 'h2', h: 'Dos nombres para una tecla' },
    { t: 'p', h: 'La tecla negra que está entre Fa y Sol se puede alcanzar de dos maneras: subiendo un semitono desde Fa o bajándolo desde Sol. Por eso tiene dos nombres, Fa♯ y Sol♭. Dos notas que se escriben distinto y suenan igual son <span class="termino">enarmónicas</span>.' },
    { t: 'teclado', notas: 'C#4 D#4 F#4 G#4 A#4', octavas: 1, pie: 'Las cinco teclas negras, de izquierda a derecha: Do♯ o Re♭, Re♯ o Mi♭, Fa♯ o Sol♭, Sol♯ o La♭, La♯ o Si♭.' },
    { t: 'notas', notas: 'F#4 Gb4', etiquetas: ['Fa♯', 'Sol♭'], dur: 2, pie: 'Mismo sonido, distinta escritura.' },
    { t: 'p', h: 'Elegir un nombre u otro no es un capricho: depende de la escala en la que se encuentre la nota, como verás en la próxima lección. Y no solo les ocurre a las negras: Mi♯ es la misma tecla que Fa, y Do♭ la misma que Si.' },
    { t: 'pregunta', q: {
      enunciado: '¿Qué nota es enarmónica de La♭?',
      opciones: ['Sol♯', 'La♯', 'Sol', 'Si♭'],
      correcta: 'Sol♯',
      explicacion: 'La♭ es la tecla negra situada entre Sol y La. Contada desde Sol, hacia arriba, se llama Sol♯.',
    } },

    { t: 'h2', h: 'Hasta dónde llega una alteración' },
    { t: 'p', h: 'La alteración que aparece en medio de la música, llamada <span class="termino">accidental</span>, afecta a esa nota y a todas las de la misma altura que vengan después <strong>en el mismo compás</strong>. Al pasar la línea divisoria deja de valer. Muchas ediciones ponen entonces un becuadro de recuerdo: no es obligatorio, pero evita dudas a quien lee deprisa.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=88
K:C
"_~t:Fa"F "_~t:Fa♯"^F "_~t:Sol"G "_~t:Fa♯"F | "_~t:Fa"F "_~t:Mi"E "_~t:Re"D "_~t:Do"C |]`, pie: 'El cuarto tiempo no lleva signo, pero sigue siendo Fa♯. En el compás siguiente el Fa vuelve a ser natural.' },
    { t: 'partitura', abc: `X:1
M:3/8
L:1/16
% tempo=66
K:C
e^d | e^deB=dc | A2 zCEA | B2 zE^GB | c2 z4 |]`, pie: 'Beethoven, comienzo de «Para Elisa» (mano derecha). El motivo oscila entre Mi y Re♯, a un semitono; después un becuadro devuelve el Re a su lugar.' },
    { t: 'p', h: 'Otras veces los sostenidos o los bemoles se escriben al principio, junto a la clave. Entonces valen para toda la pieza y para todas las octavas. Es la armadura, el asunto de la lección 6. La encontrarás en algunas preguntas del ejercicio que sigue: oirás cinco notas que avanzan siempre a la nota vecina, y lo que cuenta es si suben o si bajan.' },
    { t: 'practica', gen: 'dictado-melodico', nivel: 'grados', n: 4, titulo: 'Sigue la melodía con la vista' },
    { t: 'nota', tipo: 'resumen', h: '<p>De una tecla a la de al lado hay un semitono; dos semitonos son un tono. Entre las notas naturales hay siempre un tono, salvo en Mi–Fa y Si–Do. El sostenido sube un semitono, el bemol lo baja y el becuadro anula. Una accidental dura hasta el final del compás. Las notas enarmónicas suenan igual y se escriben distinto.</p>' },
  ],
  practica: [
    { gen: 'dictado-melodico', nivel: 'grados' },
    { gen: 'leer-notas', nivel: 'mezcla' },
  ],
}
