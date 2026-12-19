export default {
  id: 'sonido-y-notas',
  titulo: 'El sonido y las notas',
  resumen: 'Qué distingue un sonido de otro, cómo se llaman las notas y cómo encontrarlas en un teclado. Es el punto de partida: no hace falta saber nada antes.',
  minutos: 20,
  bloques: [
    { t: 'p', h: 'Un sonido nace cuando algo vibra: una cuerda, el aire dentro de una flauta, la piel de un tambor, tus propias cuerdas vocales. La vibración viaja por el aire y el oído la recoge. Según cómo sea esa vibración, el sonido tendrá unas cualidades u otras, y la música consiste en combinarlas.' },

    { t: 'h2', h: 'Las cuatro cualidades del sonido' },
    { t: 'definiciones', items: [
      ['Altura', 'Dice si un sonido es <strong>agudo</strong>, como el canto de un pájaro, o <strong>grave</strong>, como un trueno lejano. Depende de la rapidez de la vibración: cuanto más rápida, más agudo es el sonido.'],
      ['Duración', 'El tiempo que el sonido permanece. Una campana sigue sonando un buen rato; una palmada dura un instante.'],
      ['Intensidad', 'Dice si el sonido es <strong>fuerte</strong> o <strong>suave</strong>. Depende de la amplitud de la vibración, es decir, de la energía con que se golpea, se sopla o se pulsa.'],
      ['Timbre', 'Lo que permite distinguir una flauta de un violín aunque toquen la misma nota con la misma fuerza. Cada instrumento añade a la vibración principal otras más débiles, y esa mezcla es su firma.'],
    ] },
    { t: 'notas', notas: 'C4 G5', etiquetas: ['grave', 'agudo'], dur: 2, pie: 'Un sonido grave y otro agudo. La próxima lección enseña a leer estas líneas; por ahora basta con ver que lo más agudo se escribe más arriba.' },
    { t: 'nota', tipo: 'ojo', h: '<p>En la vida diaria pedimos «baja la música» para que suene con menos fuerza. En música, <strong>alto y bajo se refieren a la altura</strong>: agudo y grave. Para la intensidad se dice fuerte y suave.</p>' },
    { t: 'p', h: 'La escritura musical recoge con precisión las dos primeras cualidades: qué nota suena y cuánto dura. La intensidad se indica con signos aproximados, y el timbre, escribiendo el nombre del instrumento.' },
    { t: 'p', h: 'Empieza a afinar el oído con las dos que más se notan. En este ejercicio oirás una serie de golpes regulares; cada cierto número suena uno más fuerte y más grave. Cuenta cuántos golpes van de un golpe fuerte al siguiente, sin incluir este último: dos, tres o cuatro.' },
    { t: 'practica', gen: 'compas-oido', nivel: 'unico', n: 4, titulo: 'Cuenta de un golpe fuerte al siguiente' },

    { t: 'h2', h: 'Siete nombres para todas las notas' },
    { t: 'p', h: 'Un sonido de altura definida, que se puede cantar, es una <span class="termino">nota</span>. Aunque un piano tiene 88 teclas, para nombrarlas bastan siete palabras, siempre en el mismo orden de grave a agudo: Do, Re, Mi, Fa, Sol, La, Si. Después de Si vuelve a empezar Do.' },
    { t: 'notas', notas: 'C4 D4 E4 F4 G4 A4 B4 C5', etiquetas: ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do'], pie: 'Las siete notas y el Do siguiente. Pulsa cualquiera de ellas para oírla sola.' },
    { t: 'p', h: 'Imagina los nombres escritos en una rueda: se puede entrar por cualquier punto y girar en los dos sentidos. Hacia arriba sale casi sin pensar, porque lo hemos cantado muchas veces; hacia abajo cuesta más y se usa igual de a menudo. Repite en voz alta hasta que salga seguido: Do, Si, La, Sol, Fa, Mi, Re, Do.' },
    { t: 'notas', notas: 'G5 F5 E5 D5 C5 B4 A4 G4', etiquetas: ['Sol', 'Fa', 'Mi', 'Re', 'Do', 'Si', 'La', 'Sol'], pie: 'La rueda girando hacia abajo desde Sol. El orden no cambia, solo el punto de partida.' },
    { t: 'nota', tipo: 'historia', h: '<p>Los nombres vienen de un himno medieval a san Juan Bautista. En el siglo XI, Guido de Arezzo lo usó para enseñar a cantar, porque cada verso empezaba una nota más arriba que el anterior: las primeras sílabas, Ut, Re, Mi, Fa, Sol y La, se quedaron como nombres. El Si se añadió siglos después, y en casi todas partes Ut pasó a llamarse Do, más fácil de cantar.</p>' },

    { t: 'h2', h: 'La octava' },
    { t: 'p', h: 'La distancia entre una nota y la siguiente del mismo nombre es una <span class="termino">octava</span>, porque de Do a Do se cuentan ocho notas, incluidas las dos de los extremos. La nota aguda vibra exactamente el doble de rápido que la grave. Por eso encajan tan bien que, al sonar juntas, casi parecen una sola, y por eso llevan el mismo nombre.' },
    { t: 'notas', notas: 'C4 C5 [C4 C5]', etiquetas: ['Do', 'Do agudo', 'a la vez'], dur: 2, pie: 'Dos Do a distancia de octava: primero por separado y después juntos.' },
    { t: 'p', h: 'La octava aparece en clase sin que nadie la busque: cuando un hombre adulto y un grupo de niños cantan la misma canción, lo normal es que él cante una octava más grave. Nadie desafina, porque las notas son las mismas.' },
    { t: 'nota', tipo: 'truco', h: '<p>Para no confundir un Do con otro se numeran las octavas. El Do del centro del piano, el <span class="termino">Do central</span>, es aquí Do4, y el siguiente hacia arriba, Do5. Algunos libros empiezan a contar de otra manera y lo llaman Do3: es el mismo sonido.</p>' },

    { t: 'h2', h: 'El teclado como mapa' },
    { t: 'p', h: 'Aunque no toques el piano, su teclado es el mejor mapa de las notas: las tienes todas en fila, con las graves a la izquierda y las agudas a la derecha. Las siete notas que conoces son las teclas blancas.' },
    { t: 'p', h: 'Para orientarte, mira las negras. Forman grupos de dos y de tres que se repiten por todo el teclado. La tecla blanca que queda <strong>justo a la izquierda de cada grupo de dos</strong> es siempre un Do.' },
    { t: 'teclado', notas: 'C4 C5', pie: 'El Do4 y el Do5, a la izquierda de cada grupo de dos teclas negras. Pulsa las teclas para oírlas.' },
    { t: 'p', h: 'Del mismo modo, la blanca que está a la izquierda de cada grupo de tres es un Fa. Con esas dos referencias, cualquier otra nota queda a uno o dos pasos: basta con seguir el orden de los nombres.' },
    { t: 'teclado', notas: 'F4 F5', pie: 'Los dos Fa, a la izquierda de cada grupo de tres. Las teclas negras también tienen nombre: lo verás en la lección 5.' },
    { t: 'pregunta', q: {
      enunciado: '¿Qué nota es la tecla blanca que queda en medio de un grupo de dos teclas negras?',
      opciones: ['Do', 'Re', 'Mi', 'Sol'],
      correcta: 'Re',
      explicacion: 'A la izquierda del grupo de dos está el Do. La blanca siguiente, entre las dos negras, es Re, y la que queda a la derecha del grupo es Mi.',
    } },
    { t: 'pregunta', q: {
      enunciado: 'Una trompeta y un violín tocan la misma nota, igual de larga e igual de fuerte. ¿Qué cualidad permite distinguirlos?',
      opciones: ['La altura', 'La duración', 'La intensidad', 'El timbre'],
      correcta: 'El timbre',
      explicacion: 'La altura, la duración y la intensidad coinciden. Lo que cambia es el timbre, la mezcla de vibraciones propia de cada instrumento.',
    } },
    { t: 'nota', tipo: 'resumen', h: '<p>Todo sonido tiene altura, duración, intensidad y timbre. Las notas se nombran con siete palabras que se repiten: Do, Re, Mi, Fa, Sol, La, Si. De una nota a la siguiente del mismo nombre hay una octava. En el teclado, el Do está a la izquierda de cada grupo de dos teclas negras y el Fa, a la izquierda de cada grupo de tres.</p>' },
  ],
  practica: [
    { gen: 'compas-oido', nivel: 'unico' },
  ],
}
