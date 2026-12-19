export default {
  id: 'acordes-de-novena-undecima-y-decimotercera',
  titulo: 'Novenas, undécimas, decimoterceras y notas añadidas',
  resumen: 'Hasta dónde se pueden apilar terceras, qué notas sobran a cuatro voces y en qué se diferencian estos acordes de las tríadas con sexta o novena añadida.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'La novena de dominante abrió una puerta: si se puede añadir una tercera más a un acorde de séptima, se pueden añadir otras. Así se obtienen la <span class="termino">undécima</span> y la <span class="termino">decimotercera</span>. Ahí termina la escalera, porque la tercera siguiente repetiría la fundamental dos octavas más arriba.' },
    { t: 'acordes', tono: 'C', acordes: ['V7', 'V9', 'V11', 'V13'], cerca: 52, pie: 'La dominante de Do mayor crece por terceras. El {V13} completo contiene las siete notas de la escala.' },
    { t: 'p', h: 'Un acorde con todas las notas ya no se distingue de otro que también las tenga todas. Por eso lo que define a estos acordes no es estar completos, sino <strong>cuáles se oyen y dónde</strong>: la fundamental en el bajo, la séptima cerca del centro y la nota característica arriba.' },
    { t: 'tabla', cabecera: ['Acorde', 'A cuatro voces se escribe con', 'Se omite'], filas: [
      ['Novena', 'fundamental, tercera, séptima y novena', 'la quinta'],
      ['Undécima', 'fundamental, séptima, novena y undécima', 'la tercera y la quinta'],
      ['Decimotercera', 'fundamental, tercera, séptima y decimotercera', 'la quinta, la novena y la undécima'],
    ] },

    { t: 'h2', h: 'Novenas sin función de dominante' },
    { t: 'p', h: 'Cualquier séptima diatónica puede recibir una novena y conservar su función. En la práctica se usan sobre todo dos tipos:' },
    { t: 'lista', items: [
      '<strong>Séptima menor con novena mayor</strong>: {ii9} y {vi9} en el modo mayor, {i9} y {iv9} en el menor. Es cálida y algo velada.',
      '<strong>Séptima mayor con novena mayor</strong>: {I9} y {IV9} en el modo mayor. Es brillante y estática.',
    ] },
    { t: 'p', h: 'Los acordes cuya novena es menor, como {iii9} en el modo mayor, se evitan, porque ese intervalo sin función de dominante suena duro. En un estilo clásico, la séptima y la novena se preparan y bajan por grado, igual que siempre.' },
    { t: 'ejemplo', tono: 'G', prog: 'I ii9 | V7 I', pie: 'En Sol mayor, el soprano mantiene Si desde la tónica: es la novena de {ii9} y baja a La en el {V7}.' },
    { t: 'ejemplo', tono: 'D', prog: 'I IV9 | V7 I', pie: 'En Re mayor, la novena de {IV9} es La. El soprano la mantiene y baja después Sol, Fa♯. El tenor lleva la séptima, Fa♯, a Mi.' },

    { t: 'h2', h: 'La undécima de dominante' },
    { t: 'p', h: 'La undécima está a una cuarta de la fundamental, más una octava. Choca con la tercera, así que las dos no conviven: cuando suena la undécima, la tercera se suprime y queda pendiente. En el fondo es un <strong>retardo de cuarta a tercera</strong> que se ha detenido lo suficiente para convertirse en acorde.' },
    { t: 'ejemplo', tono: 'D', prog: 'I IV | V11 V7 | I', pie: 'En Re mayor, el tenor mantiene Re, la undécima, y la resuelve en Do♯. A la vez, la novena del soprano baja de Si a La.' },
    { t: 'nota', tipo: 'truco', h: '<p>A cuatro voces, {V11} equivale a poner la tríada de {IV} sobre el bajo de la dominante. Es la manera más rápida de encontrarlo en el teclado: Fa, La y Do con Sol en el bajo.</p>' },

    { t: 'h2', h: 'La decimotercera de dominante' },
    { t: 'p', h: 'La decimotercera es una sexta más una octava. En {V13} coincide con el 3.er grado de la escala, y ocupa el lugar de la quinta. Nació como adorno melódico: una nota que se apoyaba sobre la quinta de la dominante y bajaba a ella. Esa resolución todavía funciona.' },
    { t: 'ejemplo', tono: 'G', prog: 'I IV | V13 V7 | I', pie: 'La decimotercera, Si, baja por grado a La mientras las demás voces esperan.' },
    { t: 'p', h: 'Con el tiempo la quinta dejó de sonar, y la melodía pasó a saltar una <strong>tercera hacia abajo</strong>, directamente a la tónica. Ese salto es la firma del acorde, y resulta muy característico de la música de Chopin.' },
    { t: 'ejemplo', tono: 'C', prog: 'I IV | V13 I', inicio: '3', final: 'R', pie: 'El soprano salta de Mi a Do al resolver. La séptima y la sensible hacen lo de siempre: Fa baja a Mi y Si sube a Do.' },
    { t: 'p', h: 'En modo menor la decimotercera es menor: en La menor, Do sobre Mi. El acorde gana tensión y la resolución es la misma.' },
    { t: 'pregunta', q: {
      enunciado: 'A cuatro voces, ¿por qué {V11} se escribe sin la tercera?',
      opciones: [
        'Porque choca con la undécima, que tiende a resolver en ella',
        'Porque la tercera no pertenece al acorde',
        'Porque así el acorde deja de ser dominante',
        'Porque la tercera está en el bajo',
      ],
      correcta: 'Porque choca con la undécima, que tiende a resolver en ella',
      explicacion: 'La tercera es la nota a la que quiere ir la undécima. Si ya suena, la resolución pierde sentido y aparece una disonancia muy áspera entre las dos.',
    } },

    { t: 'h2', h: 'Todo junto: una cadencia de jazz' },
    { t: 'p', h: 'En el jazz estos acordes son lo normal. Se usan sin preparación estricta y la tónica final puede quedarse con su séptima y su novena. El enlace más repetido, {ii9}, {V13}, {I9}, tiene una lógica impecable: la novena de un acorde es la decimotercera del siguiente.' },
    { t: 'ejemplo', tono: 'F', prog: 'I vi7 | ii9 V13 | I9', pie: 'En Fa mayor, el soprano sostiene La durante cuatro acordes, y en cada uno significa algo distinto: tercera, quinta, novena y decimotercera. Al final baja a Sol, la novena de la tónica.' },

    { t: 'h2', h: 'Notas añadidas a la tríada' },
    { t: 'p', h: 'Hay otra forma de enriquecer un acorde: sumar una nota a la tríada <strong>sin pasar por la séptima</strong>. La <span class="termino">sexta añadida</span> y la <span class="termino">novena añadida</span> no son escalones de una torre de terceras, sino color. No tienen resolución obligada y el acorde sigue siendo un reposo.' },
    { t: 'acordes', tono: 'C', acordes: ['Iadd6', 'vi7', 'Iadd9', 'I9'], pie: '{Iadd6} tiene las mismas notas que {vi7}, pero con Do como fundamental. {Iadd9} se distingue de {I9} en que no lleva séptima.' },
    { t: 'ejemplo', tono: 'D', prog: 'Iadd9 IVadd9 | V7 I', pie: 'Novenas añadidas sobre tónica y subdominante en Re mayor. La función de cada acorde no cambia.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p><em>La canción de la tierra</em> de Mahler se apaga sobre un acorde de Do mayor con la sexta añadida. Debussy y Ravel encadenan novenas sin resolverlas, como manchas de color, y en el pop la novena añadida es uno de los acordes más habituales de la guitarra.</p>' },

    { t: 'h2', h: 'Qué cambia y qué no' },
    { t: 'p', h: 'Ninguno de estos acordes altera la sintaxis: una subdominante con novena prepara la dominante, una dominante con decimotercera lleva a la tónica y las cadencias son las mismas. Lo que crece es la paleta. Al armonizar una melodía, casi cualquier nota de la escala puede pertenecer ya a la dominante. La pregunta deja de ser qué acorde cabe y pasa a ser qué color conviene.' },
    { t: 'practica', gen: 'septimas', nivel: 'oir', n: 4, titulo: 'Afina el oído: especies de séptima' },
    { t: 'nota', tipo: 'resumen', h: '<p>Sobre la séptima caben la novena, la undécima y la decimotercera. A cuatro voces, la novena pierde la quinta; la undécima, la tercera y la quinta; la decimotercera conserva la tercera y la séptima. La undécima se resuelve en la tercera, y la decimotercera baja por grado o salta a la tónica. La sexta y la novena añadidas son color sobre una tríada, sin séptima y sin resolución obligada.</p>' },
  ],
  practica: [
    { gen: 'septimas', nivel: 'oir' },
    { gen: 'resoluciones', nivel: 'dominante' },
    { gen: 'progresiones-oido', nivel: 'mayor' },
    { gen: 'cifrar', nivel: 'septimas' },
  ],
}
