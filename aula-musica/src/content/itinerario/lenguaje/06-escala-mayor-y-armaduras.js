export default {
  id: 'escala-mayor-y-armaduras',
  titulo: 'La escala mayor y las armaduras',
  resumen: 'La escala mayor es siempre la misma serie de tonos y semitonos, empiece donde empiece. De ahí salen las armaduras, su orden y la manera de saber en qué tonalidad está una pieza.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Una <span class="termino">escala</span> es una serie de notas ordenadas de grave a agudo que sirve de material para hacer música. Si tocas las teclas blancas de Do a Do, reconocerás enseguida la más conocida de todas. Si haces lo mismo de Re a Re, también con blancas, algo suena distinto. Lo que da carácter a una escala no son los nombres de las notas, sino las <strong>distancias entre ellas</strong>.' },

    { t: 'h2', h: 'La fórmula de la escala mayor' },
    { t: 'p', h: 'Numera las notas de Do a Do y mide lo que hay entre cada una y la siguiente. Como los semitonos naturales son Mi–Fa y Si–Do, aparecen entre la 3.ª y la 4.ª nota y entre la 7.ª y la 8.ª. Todo lo demás son tonos.' },
    { t: 'escala', tono: 'C', pie: 'Do mayor. Escucha lo juntas que quedan las notas 3 y 4, y la 7 y la 8.' },
    { t: 'nota', tipo: 'clave', h: '<p>Escala mayor: <strong>tono, tono, semitono, tono, tono, tono, semitono</strong>. Cualquier serie de ocho notas con esas distancias es una escala mayor.</p>' },
    { t: 'p', h: 'La primera nota es la <span class="termino">tónica</span>, la que da nombre a la escala y en la que la música descansa. Decir que una pieza está en la <span class="termino">tonalidad</span> de Do mayor es decir que usa esas notas y que gravita hacia Do.' },

    { t: 'h3', h: 'Empezar en otra nota' },
    { t: 'p', h: 'Para construir la escala de Sol mayor se escriben las siete notas a partir de Sol y se comprueba la fórmula. Todo encaja hasta el final: de Mi a Fa hay un semitono, y hace falta un tono. La solución es subir el Fa.' },
    { t: 'escala', tono: 'G', marcas: ['Sol', 'La', 'Si', 'Do', 'Re', 'Mi', 'Fa♯', 'Sol'], pie: 'Sol mayor necesita un sostenido, Fa♯, para que las dos últimas notas queden a un semitono.' },
    { t: 'p', h: 'En Fa mayor el problema aparece antes. De La a Si hay un tono, pero entre la 3.ª nota y la 4.ª debe haber un semitono: hay que bajar el Si.' },
    { t: 'escala', tono: 'F', marcas: ['Fa', 'Sol', 'La', 'Si♭', 'Do', 'Re', 'Mi', 'Fa'], pie: 'Fa mayor necesita un bemol, Si♭.' },
    { t: 'nota', tipo: 'ojo', h: '<p>En una escala mayor aparecen <strong>los siete nombres, cada uno una vez</strong>. Por eso en Sol mayor se escribe Fa♯ y no Sol♭: si no, faltaría el Fa y habría dos Sol.</p>' },

    { t: 'h2', h: 'La armadura' },
    { t: 'p', h: 'Escribir el mismo sostenido en cada Fa de una pieza sería pesado. En su lugar se colocan las alteraciones de la escala una sola vez, entre la clave y los números del compás. Ese grupo de signos es la <span class="termino">armadura</span>, y vale para toda la pieza y en todas las octavas.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/4
% tempo=100
K:D
D E "_~t:Fa♯"F D | A2 "_~t:Fa♯"F2 | G E "_~t:Do♯"C2 | D4 |]`, pie: 'Una melodía en Re mayor. La armadura avisa de que todos los Fa y los Do son sostenidos, aunque no lleven nada al lado.' },
    { t: 'p', h: 'Las alteraciones no se añaden al azar. Los sostenidos entran siempre en el mismo orden, y los bemoles, en el orden contrario:' },
    { t: 'notas', notas: 'F#5 C#5 G#5 D#5 A#4 E#5 B#4', etiquetas: ['Fa', 'Do', 'Sol', 'Re', 'La', 'Mi', 'Si'], pie: 'Orden de los sostenidos, en el lugar del pentagrama donde se escriben. Una armadura de tres lleva los tres primeros: Fa, Do y Sol.' },
    { t: 'notas', notas: 'Bb4 Eb5 Ab4 Db5 Gb4 Cb5 Fb4', etiquetas: ['Si', 'Mi', 'La', 'Re', 'Sol', 'Do', 'Fa'], pie: 'Orden de los bemoles: la misma lista leída al revés.' },

    { t: 'h2', h: 'De la armadura a la tonalidad' },
    { t: 'lista', items: [
      '<strong>Con sostenidos</strong>, la tónica está un semitono por encima del último. Si el último es Sol♯, la tonalidad es La mayor.',
      '<strong>Con bemoles</strong>, la tónica es el penúltimo. Si hay tres, Si♭, Mi♭ y La♭, la tonalidad es Mi♭ mayor.',
      '<strong>Dos casos se aprenden de memoria</strong>: sin alteraciones es Do mayor, y con un solo bemol, Fa mayor.',
    ] },
    { t: 'p', h: 'La regla de los sostenidos tiene una razón: el último que entra es siempre la 7.ª nota de la escala, la que está a un semitono de la tónica. Para recorrer el camino contrario, baja un semitono desde la tónica y recita la lista hasta llegar a esa nota. En Mi mayor, un semitono por debajo está Re♯: Fa, Do, Sol, Re, cuatro sostenidos.' },
    { t: 'practica', gen: 'armaduras', nivel: 'mayores', n: 5, titulo: '¿Qué tonalidad mayor es?' },

    { t: 'h2', h: 'El círculo de quintas' },
    { t: 'p', h: 'Sol, la tónica que lleva un sostenido, está cinco notas por encima de Do, contando las dos: Do, Re, Mi, Fa, Sol. Cinco más arriba está Re, con dos sostenidos; luego La, con tres. Cada paso de cinco notas, una <strong>quinta</strong>, añade un sostenido. Hacia abajo, cada paso añade un bemol: Fa, Si♭, Mi♭.' },
    { t: 'notas', notas: 'F3 C4 G4 D5 A5', etiquetas: ['Fa: 1 ♭', 'Do: 0', 'Sol: 1 ♯', 'Re: 2 ♯', 'La: 3 ♯'], pie: 'De quinta en quinta hacia arriba: un bemol menos o un sostenido más en cada paso.' },
    { t: 'tabla', cabecera: ['Alteraciones', 'Con sostenidos', 'Con bemoles'], filas: [
      ['1', 'Sol mayor', 'Fa mayor'],
      ['2', 'Re mayor', 'Si♭ mayor'],
      ['3', 'La mayor', 'Mi♭ mayor'],
      ['4', 'Mi mayor', 'La♭ mayor'],
      ['5', 'Si mayor', 'Re♭ mayor'],
      ['6', 'Fa♯ mayor', 'Sol♭ mayor'],
      ['7', 'Do♯ mayor', 'Do♭ mayor'],
    ] },
    { t: 'p', h: 'Los dos caminos acaban por encontrarse, porque Fa♯ y Sol♭ son enarmónicas: la misma tecla. Por eso se dibuja como un círculo, el <span class="termino">círculo de quintas</span>. Dos tonalidades contiguas solo se diferencian en una nota, y por eso es tan fácil pasar de una a otra.' },
    { t: 'pregunta', q: {
      enunciado: 'La armadura de una pieza tiene cuatro bemoles. ¿A qué tonalidad mayor corresponde?',
      opciones: ['La♭ mayor', 'Re♭ mayor', 'Mi♭ mayor', 'Mi mayor'],
      correcta: 'La♭ mayor',
      explicacion: 'Los cuatro primeros bemoles son Si♭, Mi♭, La♭ y Re♭. El penúltimo da la tónica: La♭.',
    } },
    { t: 'nota', tipo: 'resumen', h: '<p>La escala mayor tiene semitonos entre las notas 3–4 y 7–8, y tonos en lo demás. La armadura reúne las alteraciones de la escala. Orden de sostenidos: Fa, Do, Sol, Re, La, Mi, Si; los bemoles, al revés. Con sostenidos, la tónica está un semitono sobre el último; con bemoles, es el penúltimo.</p>' },
  ],
  practica: [
    { gen: 'armaduras', nivel: 'mayores' },
    { gen: 'dictado-melodico', nivel: 'grados' },
  ],
}
