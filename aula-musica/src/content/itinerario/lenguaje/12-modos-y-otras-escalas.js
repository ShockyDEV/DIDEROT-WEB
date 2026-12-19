export default {
  id: 'modos-y-otras-escalas',
  titulo: 'Modos y otras escalas',
  resumen: 'Más allá del mayor y el menor: la pentatónica, los modos, la sonoridad frigia de la música tradicional española con su cadencia andaluza, y dos escalas que borran la tónica.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'El mayor y el menor son los modos más usados en la música de concierto y en la canción, pero no son los únicos. El canto gregoriano, el folclore de media Europa, el flamenco, el blues o el jazz usan otras escalas. Todas se entienden con lo que ya sabes: basta con fijarse en dónde caen los semitonos.' },

    { t: 'h2', h: 'La pentatónica' },
    { t: 'p', h: 'La escala <span class="termino">pentatónica</span> tiene cinco notas. La más común se obtiene quitando a la escala mayor el 4.º y el 7.º grados, que son justo los que forman semitonos. Sin semitonos no hay roces fuertes: cualquier combinación suena bien.' },
    { t: 'notas', notas: 'C4 D4 E4 G4 A4 C5', etiquetas: ['Do', 'Re', 'Mi', 'Sol', 'La', 'Do'], pie: 'Pentatónica mayor de Do. Si se empieza en La, las mismas notas forman la pentatónica menor: La, Do, Re, Mi, Sol.' },
    { t: 'teclado', notas: 'F#4 G#4 A#4 C#5 D#5', pie: 'Las teclas negras forman otra pentatónica. Improvisa solo con ellas: no hay nota equivocada.' },
    { t: 'nota', tipo: 'truco', titulo: 'En el aula', h: '<p>Es la escala ideal para empezar a improvisar. En los xilófonos escolares se retiran las láminas de Fa y de Si, y toda la clase puede tocar a la vez sin que nada choque. La pentatónica aparece en tradiciones muy alejadas entre sí, de China a Escocia y a África occidental.</p>' },

    { t: 'h2', h: 'Los modos' },
    { t: 'p', h: 'Las teclas blancas de Do a Do dan la escala mayor, y de La a La, la menor natural. ¿Y si se parte de las demás? Salen otros <span class="termino">modos</span>, con las mismas notas y distinta tónica. Los cuatro más usados se aprenden mejor comparándolos con el mayor o el menor, porque cada uno se aparta de ellos en una sola nota, su <strong>nota característica</strong>.' },
    { t: 'tabla', cabecera: ['Modo', 'Teclas blancas', 'Se parece a', 'Nota característica'], filas: [
      ['Dórico', 'de Re a Re', 'menor natural', '6ª mayor: más luminoso'],
      ['Frigio', 'de Mi a Mi', 'menor natural', '2ª menor: más sombrío'],
      ['Lidio', 'de Fa a Fa', 'mayor', '4ª aumentada: más brillante'],
      ['Mixolidio', 'de Sol a Sol', 'mayor', '7ª menor: sin sensible'],
    ], pie: 'El mayor se llama también modo jónico, y el menor natural, eólico. El de Si, el locrio, apenas se usa, porque su tríada de tónica es disminuida.' },
    { t: 'notas', notas: 'D4 E4 F4 G4 A4 B4 C5 D5', etiquetas: ['Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do', 'Re'], pie: 'Dórico de Re. En Re menor natural habría un Si♭. La balada inglesa «Scarborough Fair» está en este modo.' },
    { t: 'notas', notas: 'F4 G4 A4 B4 C5 D5 E5 F5', etiquetas: ['Fa', 'Sol', 'La', 'Si', 'Do', 'Re', 'Mi', 'Fa'], pie: 'Lidio de Fa. En Fa mayor habría un Si♭.' },
    { t: 'notas', notas: 'G4 A4 B4 C5 D5 E5 F5 G5', etiquetas: ['Sol', 'La', 'Si', 'Do', 'Re', 'Mi', 'Fa', 'Sol'], pie: 'Mixolidio de Sol. En Sol mayor habría un Fa♯. Es frecuente en el rock y en la música de gaita escocesa.' },
    { t: 'p', h: 'Para reconocer un modo de oído, sigue siempre el mismo orden. Primero localiza la tónica, la nota en la que la melodía descansa. Después decide si la tercera es mayor o menor: eso deja solo dos candidatos. Por último, busca la nota característica, que es la que los separa.' },
    { t: 'nota', tipo: 'historia', h: '<p>Los modos ordenaban el canto litúrgico medieval, siglos antes de que se impusieran el mayor y el menor. Sus nombres vienen de la antigua Grecia, pero los teóricos medievales los aplicaron a escalas que no eran las griegas.</p>' },
    { t: 'pregunta', q: {
      enunciado: '¿En qué se diferencia el mixolidio de Do de la escala de Do mayor?',
      opciones: ['Lleva Si♭ en lugar de Si', 'Lleva Fa♯ en lugar de Fa', 'Lleva Mi♭ en lugar de Mi', 'Lleva Re♭ en lugar de Re'],
      correcta: 'Lleva Si♭ en lugar de Si',
      explicacion: 'El mixolidio es como el mayor, pero con la séptima menor. En Do mayor la séptima es Si; un semitono más abajo está Si♭.',
    } },

    { t: 'h2', h: 'El modo frigio en la música española' },
    { t: 'p', h: 'El frigio, o <strong>modo de Mi</strong>, es uno de los rasgos más reconocibles de la música tradicional de buena parte de España y del flamenco. Su sello es el semitono que hay justo encima de la tónica: el Fa cae sobre el Mi como si pesara.' },
    { t: 'notas', notas: 'E4 F4 G4 A4 B4 C5 D5 E5', etiquetas: ['Mi', 'Fa', 'Sol', 'La', 'Si', 'Do', 'Re', 'Mi'], pie: 'Frigio de Mi.' },
    { t: 'p', h: 'En la práctica, el tercer grado suele vacilar entre Sol y Sol♯: a menudo sostenido al subir o al reposar, y natural al bajar. Y el acorde final, en el flamenco, es Mi mayor.' },
    { t: 'partitura', abc: `X:1
M:3/4
L:1/4
% tempo=84
K:C
E E F | ^G2 A | A =G F | E3 |]`, pie: 'Melodía original en modo de Mi: sube con Sol♯ y baja con Sol natural.' },
    { t: 'p', h: 'De aquí nace la <span class="termino">cadencia andaluza</span>, cuatro acordes cuyo bajo desciende por grados de La a Mi. Vista desde La menor es {i}, {VII}, {VI}, {V}, y parece quedarse en la dominante. Pero quien conoce el estilo no espera que siga: oye el Mi como reposo, como tónica del modo frigio.' },
    { t: 'acordes', tono: 'Am', acordes: ['i', 'VII', 'VI', 'V'], cerca: 57, pie: 'La cadencia andaluza: La menor, Sol mayor, Fa mayor y Mi mayor. Los acordes bajan en bloque, como en la guitarra.' },
    { t: 'practica', gen: 'progresiones-oido', nivel: 'menor', n: 4, titulo: 'Progresiones en menor: localiza la cadencia andaluza' },

    { t: 'h2', h: 'Escalas sin tónica clara' },
    { t: 'p', h: 'La <span class="termino">escala cromática</span> recorre los doce semitonos de la octava. Como todas sus distancias son iguales, ninguna nota destaca: se usa en fragmentos, para colorear o dar velocidad, como en «El vuelo del moscardón», de Rimski-Kórsakov. Suele escribirse con sostenidos al subir y con bemoles al bajar.' },
    { t: 'notas', notas: 'C4 C#4 D4 D#4 E4 F4 F#4 G4 G#4 A4 A#4 B4 C5', dur: 0.5, pie: 'Escala cromática ascendente: todas las teclas, blancas y negras.' },
    { t: 'p', h: 'La <span class="termino">escala de tonos enteros</span> divide la octava en seis tonos iguales. No tiene semitonos ni quintas justas, así que nada tira hacia ningún sitio y la música parece flotar. Debussy la explotó en su preludio «Voiles».' },
    { t: 'notas', notas: 'C4 D4 E4 F#4 G#4 A#4 C5', etiquetas: ['Do', 'Re', 'Mi', 'Fa♯', 'Sol♯', 'La♯', 'Do'], pie: 'Escala de tonos enteros. De La♯ a Do también hay un tono.' },
    { t: 'nota', tipo: 'resumen', h: '<p>La pentatónica tiene cinco notas y ningún semitono. Cada modo se distingue del mayor o del menor por una nota: dórico, 6ª mayor; frigio, 2ª menor; lidio, 4ª aumentada; mixolidio, 7ª menor. El frigio y la cadencia andaluza dan color a la música tradicional española. La cromática y la de tonos enteros, al ser regulares, borran la tónica.</p>' },
  ],
  practica: [
    { gen: 'progresiones-oido', nivel: 'menor' },
    { gen: 'escalas', nivel: 'oir' },
    { gen: 'intervalos-oido', nivel: 'todos' },
  ],
}
