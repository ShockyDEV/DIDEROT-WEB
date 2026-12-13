// SAMPLE DATA. The six "situaciones de aprendizaje" of the project, for 5.º
// and 6.º of Primaria and for ESO, in Música (Música y Danza in Primaria) and
// in Lengua Castellana y Literatura. How many go to each stage is not decided:
// three and three is a placeholder, and so is every title and task below.
//
// Each situation has two faces, and the web shows them apart:
//
//   for the class    what is done in the classroom, with the song on the
//                    screen: the challenge, the three phases and their tasks,
//                    the final product. Written to the pupils.
//   for the teacher  the whole situation, with the sections the curriculum
//                    asks for (data/curriculum.js, STRUCTURE). The project has
//                    not written them yet: they are null, and the web shows
//                    them as "por definir" instead of making them up.
//
// A task says what to do and with what:
//   use    listen | lyrics | map | perform | talk | make
//   piece  the code of the piece it uses, when it uses one

// The sections still to be written by the team, in the shape the web expects.
// (The challenge, the description and the final product are not here: they
// are read from the face the class sees, so that they are written once.)
const blank = () => ({
  motivation: null,
  goals: null,
  descriptors: null,
  competences: null,
  criteria: null,
  contents: null,
  transversal: null,
  methods: null,
  grouping: null,
  schedule: null,
  space: null,
  resources: null,
  diversity: null,
  indicators: null,
  tools: null,
  grading: null,
  moments: null,
  agents: null,
  review: null,
})

export const SITUATIONS = [
  {
    id: 'sa-1',
    n: 1,
    sample: true,
    stage: 'primaria',
    area: 'Música y Danza',
    course: null,
    sessions: null,
    title: 'Cantos de fiesta',
    challenge: '¿Por qué esta canción se canta en la fiesta y no cualquier otro día?',
    summary: 'Dos cantos ligados a una celebración. Los escuchamos, los situamos en el mapa y averiguamos quién los cantaba, cuándo y dónde.',
    product: 'El mapa de fiestas de la clase: cada grupo presenta un canto, su lugar y el día en que sonaba.',
    tasks: {
      motivation: [
        { use: 'listen', piece: 'SA-EJ-001', do: 'Escuchamos el canto de romería sin mirar la letra. ¿Qué imaginamos? ¿Hay mucha gente o poca? ¿Están quietos o caminan?' },
        { use: 'talk', do: '¿Qué canciones cantamos nosotros solo en una fiesta? Hacemos la lista en la pizarra.' },
      ],
      development: [
        { use: 'map', piece: 'SA-EJ-001', do: 'Abrimos los lugares de la canción. Tiene varios: ¿dónde se recogió, cuáles nombra la letra y dónde se cantaba?' },
        { use: 'lyrics', piece: 'SA-EJ-001', do: 'Leemos la letra y buscamos los nombres de lugar. ¿Qué camino hace la canción?' },
        { use: 'perform', piece: 'SA-EJ-001', do: 'Seguimos el pulso con palmas y cantamos juntos la primera estrofa.' },
        { use: 'listen', piece: 'SA-EJ-004', do: 'Escuchamos la alborada de boda. ¿En qué se parece al canto de romería y en qué no?' },
      ],
      closing: [
        { use: 'make', do: 'Por grupos, preparamos la ficha de un canto: qué fiesta, qué lugar, quién lo cantaba.' },
        { use: 'talk', do: 'Presentamos las fichas y las colocamos en el mapa de la clase. ¿Qué sabemos ahora que antes no sabíamos?' },
      ],
    },
    teacher: blank(),
  },
  {
    id: 'sa-2',
    n: 2,
    sample: true,
    stage: 'primaria',
    area: 'Música y Danza',
    course: null,
    sessions: null,
    title: 'Música para la calle y la plaza',
    challenge: '¿Cómo sabe la gente cuándo hay que empezar a bailar?',
    summary: 'Una ronda y un baile. Seguimos el pulso, descubrimos cómo están hechos y los llevamos al patio.',
    product: 'Un baile en el patio, con su ronda de entrada, para enseñárselo a otra clase.',
    tasks: {
      motivation: [
        { use: 'listen', piece: 'SA-EJ-002', do: 'Escuchamos la ronda. ¿Dónde está quien canta, dentro de casa o en la calle? ¿A quién le canta?' },
        { use: 'talk', do: '¿Dónde suena hoy la música en nuestro pueblo o en nuestro barrio?' },
      ],
      development: [
        { use: 'map', piece: 'SA-EJ-002', do: 'Buscamos en el mapa dónde se cantaba la ronda y dónde se bailaba la charrada.' },
        { use: 'listen', piece: 'SA-EJ-007', do: 'Escuchamos la charrada marcando el pulso. ¿Qué partes se repiten?' },
        { use: 'perform', piece: 'SA-EJ-007', do: 'Nos movemos con la música: primero caminando al pulso, después por parejas.' },
        { use: 'lyrics', piece: 'SA-EJ-002', do: 'Leemos la letra de la ronda. ¿A quién saluda? ¿Qué pueblos nombra?' },
      ],
      closing: [
        { use: 'make', do: 'Ensayamos la ronda y el baile y decidimos quién canta, quién marca el pulso y quién baila.' },
        { use: 'talk', do: 'Se lo enseñamos a otra clase y les contamos de dónde viene cada pieza.' },
      ],
    },
    teacher: blank(),
  },
  {
    id: 'sa-3',
    n: 3,
    sample: true,
    stage: 'primaria',
    area: 'Lengua Castellana y Literatura',
    course: null,
    sessions: null,
    title: 'Palabras para dormir',
    challenge: '¿Cómo se duerme a un niño solo con palabras?',
    summary: 'La nana como texto de tradición oral: la rima, lo que se repite y las palabras que ya no usamos.',
    product: 'El cancionero de nanas de la clase, con las que cada uno traiga de casa.',
    tasks: {
      motivation: [
        { use: 'listen', piece: 'SA-EJ-006', do: 'Escuchamos la nana con los ojos cerrados. ¿Cómo es la voz: rápida o lenta, fuerte o suave?' },
        { use: 'talk', do: '¿Qué nos cantaban a nosotros para dormir? ¿Quién nos lo cantaba?' },
      ],
      development: [
        { use: 'lyrics', piece: 'SA-EJ-006', do: 'Leemos la letra en voz alta, con su entonación. ¿Qué palabras riman? ¿Qué se repite?' },
        { use: 'lyrics', piece: 'SA-EJ-006', do: 'Subrayamos las palabras que no usamos a diario. ¿Qué querrán decir? ¿Cómo las diríamos hoy?' },
        { use: 'map', piece: 'SA-EJ-006', do: 'Miramos en el mapa dónde se recogió esta nana.' },
        { use: 'make', do: 'Preguntamos en casa por una nana y la escribimos tal como nos la cantan.' },
      ],
      closing: [
        { use: 'make', do: 'Juntamos las nanas de todos en el cancionero de la clase.' },
        { use: 'talk', do: 'Leemos o cantamos la nuestra a los compañeros. ¿En qué se parecen todas?' },
      ],
    },
    teacher: blank(),
  },
  {
    id: 'sa-4',
    n: 4,
    sample: true,
    stage: 'eso',
    area: 'Lengua Castellana y Literatura',
    course: null,
    sessions: null,
    title: 'Un romance y sus lugares',
    challenge: '¿Se puede seguir en un mapa una historia que se canta?',
    summary: 'Leemos un romance, localizamos los lugares que nombra y comparamos dos versiones.',
    product: 'El mapa comentado del romance: cada lugar con el verso que lo nombra y lo que allí ocurre.',
    tasks: {
      motivation: [
        { use: 'listen', piece: 'SA-EJ-003', do: 'Escuchamos el romance sin la letra delante. ¿Qué historia cuenta? ¿Quién habla?' },
        { use: 'talk', do: '¿Qué historias conocemos que solo nos han contado de palabra?' },
      ],
      development: [
        { use: 'lyrics', piece: 'SA-EJ-003', do: 'Leemos la letra y marcamos los lugares que nombra. ¿Estamos seguros de cuáles son?' },
        { use: 'map', piece: 'SA-EJ-003', do: 'Los buscamos en el mapa. La ficha dice con qué certeza se ha identificado cada uno y por qué: ¿estamos de acuerdo?' },
        { use: 'listen', piece: 'SA-EJ-003', do: 'La ficha recoge una variante: la misma letra con otra melodía. ¿Qué cambia en una historia cuando cambia su música?' },
        { use: 'talk', do: '¿Por qué cambia un texto que pasa de boca en boca?' },
      ],
      closing: [
        { use: 'make', do: 'Por grupos, hacemos el mapa comentado del romance: cada lugar, con su verso.' },
        { use: 'talk', do: 'Lo exponemos y discutimos el lugar más dudoso: ¿dónde lo pondríamos nosotros?' },
      ],
    },
    teacher: blank(),
  },
  {
    id: 'sa-5',
    n: 5,
    sample: true,
    stage: 'eso',
    area: 'Música',
    course: null,
    sessions: null,
    title: 'Cantar trabajando',
    challenge: '¿Para qué sirve cantar mientras se trabaja?',
    summary: 'El canto de trabajo: para qué servía, cómo es su melodía y por dónde viajaba quien lo cantaba.',
    product: 'Un pódcast de dos minutos sobre un canto de trabajo y el oficio al que acompañaba.',
    tasks: {
      motivation: [
        { use: 'listen', piece: 'SA-EJ-005', do: 'Escuchamos el canto de siega. ¿Hay instrumentos? ¿Canta una persona o varias?' },
        { use: 'talk', do: '¿Qué música nos ponemos para estudiar, entrenar o hacer tareas? ¿Por qué esa?' },
      ],
      development: [
        { use: 'listen', piece: 'SA-EJ-005', do: 'Lo escuchamos otra vez siguiendo el pulso. ¿Es regular o libre? ¿A qué movimiento del trabajo podría acompañar?' },
        { use: 'map', piece: 'SA-EJ-005', do: 'Miramos sus lugares en el mapa. ¿Por qué viaja un canto de siega?' },
        { use: 'lyrics', piece: 'SA-EJ-005', do: 'Leemos la letra. ¿De qué habla?' },
        { use: 'perform', piece: 'SA-EJ-005', do: 'Cantamos una estrofa: primero todos, después alternando una voz sola y el grupo.' },
      ],
      closing: [
        { use: 'make', do: 'Por grupos, grabamos el pódcast: el oficio, el canto y su lugar.' },
        { use: 'talk', do: 'Escuchamos los de los demás. ¿Qué se pierde cuando desaparece un oficio?' },
      ],
    },
    teacher: blank(),
  },
  {
    id: 'sa-6',
    n: 6,
    sample: true,
    stage: 'eso',
    area: 'Lengua Castellana y Literatura',
    course: null,
    sessions: null,
    title: 'Leyendas con paisaje',
    challenge: '¿Qué le debe una leyenda al lugar donde se cuenta?',
    summary: 'Del texto al territorio: una leyenda cantada y el valle al que pertenece.',
    product: 'Una leyenda nueva para un lugar cercano, escrita y leída en voz alta.',
    tasks: {
      motivation: [
        { use: 'listen', piece: 'SA-EJ-008', do: 'Escuchamos la leyenda cantada. ¿Qué tiene de creíble y qué de imposible?' },
        { use: 'talk', do: '¿Qué leyendas se cuentan de nuestro pueblo o de nuestro barrio?' },
      ],
      development: [
        { use: 'lyrics', piece: 'SA-EJ-008', do: 'Leemos la letra. ¿Qué partes del paisaje aparecen?' },
        { use: 'map', piece: 'SA-EJ-008', do: 'Abrimos el lugar en el mapa. ¿Podría pasar esta historia en otro sitio?' },
        { use: 'lyrics', piece: 'SA-EJ-008', do: 'Buscamos las palabras que nos suenan antiguas o de la zona. ¿Las usa alguien de nuestra familia?' },
        { use: 'make', do: 'Elegimos un lugar que conozcamos bien y apuntamos qué tiene de particular.' },
      ],
      closing: [
        { use: 'make', do: 'Escribimos una leyenda breve para ese lugar.' },
        { use: 'talk', do: 'Las leemos en voz alta y las situamos en un mapa de la clase.' },
      ],
    },
    teacher: blank(),
  },
]

// What a task is done with: the word the pupils read next to it
export const TASK_USES = {
  listen: 'Escuchar',
  lyrics: 'Leer la letra',
  map: 'Mirar el mapa',
  perform: 'Cantar y moverse',
  talk: 'Hablarlo',
  make: 'Hacer',
}
