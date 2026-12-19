export default {
  id: 'novena-de-dominante',
  titulo: 'La novena de dominante',
  resumen: 'Una tercera más sobre la séptima de dominante. Novena mayor y menor, cómo repartir cinco notas entre cuatro voces, cómo se prepara y cómo resuelve.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'La tríada se convierte en séptima al añadir una tercera. Si se añade otra, resulta un acorde de cinco notas: la <span class="termino">novena</span>. El primero que entró en el lenguaje tonal fue el de dominante, porque ya se conocía por dentro: es un {V7} al que se suma una nota que quiere bajar.' },
    { t: 'definiciones', items: [
      ['Novena mayor', 'En modo mayor, {V9}: Sol, Si, Re, Fa, La en Do mayor. Suena amplia y luminosa.'],
      ['Novena menor', 'Es la propia del modo menor, donde se cifra también {V9}. En modo mayor se toma prestada y se escribe {Vb9}: Sol, Si, Re, Fa, La♭. Suena tensa y sombría.'],
    ] },
    { t: 'acordes', tono: 'C', acordes: ['V9', 'viiø7', 'Vb9', 'viio7'], pie: 'Quita la fundamental a cada novena y aparece una séptima de sensible: {viiø7} sale de la mayor y {viio7} de la menor.' },
    { t: 'nota', tipo: 'clave', h: '<p>Todo lo que sabes de las séptimas de sensible vale aquí. La novena es la misma nota que allí era la séptima, y hace lo mismo: <strong>bajar por grado</strong>.</p>' },

    { t: 'h2', h: 'Cinco notas para cuatro voces' },
    { t: 'p', h: 'En un coro a cuatro voces hay que prescindir de una. Se suprime la <strong>quinta</strong>: es la única que no tiene tendencia y apenas se echa de menos. Quedan la fundamental, la tercera (que es la sensible), la séptima y la novena.' },
    { t: 'p', h: 'Su colocación sigue tres normas:' },
    { t: 'lista', items: [
      'La novena está por encima de la fundamental, y al menos a una <strong>novena</strong> de distancia. Pegada a ella sería una segunda y sonaría como un choque.',
      'La novena mayor va además por encima de la sensible. Así, entre las dos hay una séptima y no una segunda.',
      'Su lugar preferido es el soprano, donde se aprecia bien cómo baja.',
    ] },
    { t: 'p', h: 'Con la novena menor, la segunda norma es más flexible: si la sensible está en el soprano, la novena puede quedar debajo de ella.' },

    { t: 'h2', h: 'Cómo se prepara' },
    { t: 'p', h: 'La novena es el 6.º grado de la escala, que pertenece a todas las subdominantes. Si antes suenan {ii}, {IV} o {vi}, basta con mantener esa nota. Es la entrada más fluida y la más aconsejable cuando la novena está en una voz interior. En el soprano se admite también atacarla sin preparación.' },
    { t: 'ejemplo', tono: 'D', prog: 'I ii65 | V9 I', pie: 'En Re mayor, el soprano mantiene Si de {ii65} a {V9} y después baja a La. La séptima, Sol, baja a Fa♯ en el contralto.' },

    { t: 'h2', h: 'Cómo resuelve' },
    { t: 'h3', h: 'Resolución natural' },
    { t: 'p', h: 'Al llegar a la tónica, cada nota sigue su tendencia: la novena baja a la quinta, la séptima baja a la tercera y la sensible sube. El bajo salta de dominante a tónica, y el acorde de llegada queda completo.' },
    { t: 'ejemplo', tono: 'Dm', prog: 'i iv | V9 i', pie: 'En Re menor la novena es Si♭, que baja un semitono a La. El tenor lleva la sensible, Do♯, a Re.' },
    { t: 'h3', h: 'Resolución anticipada' },
    { t: 'p', h: 'La novena puede bajar a la fundamental antes de que cambie la armonía. El acorde se convierte entonces en un {V7}. Es el origen histórico de la novena: un retardo (9.ª que baja a 8.ª) que con el tiempo dejó de necesitar esa resolución inmediata.' },
    { t: 'ejemplo', tono: 'G', prog: 'I IV | V9 V7 | I', pie: 'En Sol mayor, el soprano baja de Mi a Re sobre la misma dominante. Las demás voces esperan.' },
    { t: 'pregunta', q: {
      enunciado: 'Escribes el {V9} de Fa mayor a cuatro voces. ¿Qué notas usas?',
      opciones: ['Do, Mi, Si♭, Re', 'Do, Mi, Sol, Re', 'Do, Sol, Si♭, Re', 'Mi, Sol, Si♭, Re'],
      correcta: 'Do, Mi, Si♭, Re',
      explicacion: 'El acorde completo es Do, Mi, Sol, Si♭, Re. Se suprime la quinta, Sol, y quedan la fundamental, la sensible, la séptima y la novena. La última opción, sin fundamental, es {viiø7}.',
    } },

    { t: 'h2', h: 'Otros usos' },
    { t: 'p', h: 'La novena menor en modo mayor aprovecha el 6.º grado rebajado, la misma nota que hace tan expresiva a la subdominante menor. Lo más eficaz es llegar a ella por semitono.' },
    { t: 'ejemplo', tono: 'C', prog: 'I ii65 | Vb9 I', pie: 'El soprano baja La, La♭, Sol.' },
    { t: 'p', h: 'También puede aparecer después de una cuarta y sexta cadencial. En ese caso la novena se alcanza por grado desde abajo y vuelve a la misma nota, como una bordadura.' },
    { t: 'ejemplo', tono: 'C', prog: 'I ii65 | I64 V9 | I', pie: 'El soprano canta La, Sol, La, Sol.' },
    { t: 'p', h: 'Y como cualquier dominante, se puede aplicar a otros grados. {V9/V} añade a la sensible secundaria una novena que es el 3.er grado de la tonalidad.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V9/V | V7 I', pie: 'La novena, Mi, está preparada por la tónica y baja a Re.' },

    { t: 'h3', h: 'Las inversiones' },
    { t: 'p', h: 'Son poco frecuentes. Se usan la primera, con la sensible en el bajo, y la tercera, con la séptima. La fundamental pasa a una voz interior y sigue siempre por debajo de la novena, a una novena de distancia. Al resolver, esa fundamental se queda quieta, porque también pertenece a la tónica. La cuarta inversión no se emplea, ya que pondría la novena por debajo de la fundamental.' },
    { t: 'partitura', abc: 'X:1\nM:4/4\nL:1/8\n% tempo=126\n%%score {1 | 2}\nV:1 clef=treble\nV:2 clef=bass\nK:C\n[V:1] [FA]4 [EG]4 | [B,A]4 [CG]4 |]\n[V:2] "_~t:1.ª inversión"[B,,G,]4 "_~I"[C,G,]4 | "_~t:3.ª inversión"[F,,G,]4 "_~I6"[E,,G,]4 |]', pie: 'La novena de dominante de Do mayor en primera y en tercera inversión. El tenor sostiene Sol en todos los acordes.' },

    { t: 'h2', h: 'Efecto y cadencia' },
    { t: 'p', h: 'Con la novena en el soprano, la tónica llega con la quinta arriba, así que la cadencia es imperfecta: más abierta, más lírica. Para un cierre rotundo conviene resolver antes la novena y terminar con {V7}. Al armonizar una melodía, el lugar ideal es un 6.º grado que baja al 5.º cuando el momento pide dominante.' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>La <em>Sonata para violín y piano</em> de César Franck empieza sobre una novena de dominante: la presenta el piano, en calma, antes de que entre el violín. Durante el siglo XIX, este acorde pasó de ser un adorno a ser un color en el que detenerse.</p>' },
    { t: 'practica', gen: 'resoluciones', nivel: 'dominante', n: 4, titulo: 'Repasa las resoluciones de la dominante' },
    { t: 'nota', tipo: 'resumen', h: '<p>{V9} es un {V7} con una tercera más: novena mayor en el modo mayor, menor en el menor o prestada. A cuatro voces se escribe sin quinta, con la novena lejos de la fundamental y mejor en el soprano. Se prepara desde la subdominante y baja por grado, con el cambio de acorde o antes.</p>' },
  ],
  practica: [
    { gen: 'resoluciones', nivel: 'dominante' },
    { gen: 'resoluciones', nivel: 'sensible' },
    { gen: 'septimas', nivel: 'oir' },
    { gen: 'cadencias', nivel: 'ver' },
  ],
}
