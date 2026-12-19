export default {
  id: 'oda-a-la-alegria',
  titulo: 'Oda a la alegría',
  autor: 'Ludwig van Beethoven',
  detalle: 'Tema del final de la Novena sinfonía (1824), primeros ocho compases. Acompañamiento simplificado.',
  nivel: 1,
  tono: 'C',
  compas: '4/4',
  tempo: 108,
  intro: '<p>Ocho compases con solo dos acordes, tónica y dominante. Fíjate en cómo las dos mitades empiezan igual y terminan distinto: la primera se queda abierta y la segunda cierra.</p>',
  distractores: ['IV', 'vi'],
  cadencias: ['SC', 'CAP', 'CP', 'CR'],
  frases: ['a', "a'", 'b'],
  abc: `X:1
M:4/4
L:1/4
% tempo=108
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] "^~f:a"E E F G | G F E D | C C D E | E3/2 D/2 D2 |
[V:2] "_~=I"[C,E,G,]4 | "_~V7"[G,,F,B,]4 | "_~I"[C,E,G,]4 | "_~I"[C,E,G,]2 "_~V""_~c:SC"[G,,B,,D,]2 |
[V:1] "^~f:a'"E E F G | G F E D | C C D E | D3/2 C/2 C2 |]
[V:2] "_~I"[C,E,G,]4 | "_~V7"[G,,F,B,]4 | "_~I"[C,E,G,]4 | "_~V7"[G,,F,B,]2 "_~I""_~c:CAP"[C,E,C]2 |]
`,
  preguntas: [
    { enunciado: 'Las dos frases empiezan con la misma música y terminan con cadencias distintas. ¿Cómo se llama esta estructura?', opciones: ['Período paralelo', 'Sentence', 'Forma ternaria', 'Secuencia'], correcta: 'Período paralelo', explicacion: 'Antecedente y consecuente que empiezan igual: un período paralelo. La primera frase pregunta (semicadencia) y la segunda responde (cadencia auténtica).' },
    { enunciado: 'En el compás 2, sobre el acorde de dominante, la melodía baja Sol, Fa, Mi, Re. ¿Qué es el Mi?', opciones: ['Una nota de paso', 'La fundamental del acorde', 'La séptima del acorde', 'La sensible'], correcta: 'Una nota de paso', explicacion: 'Sol, Fa y Re pertenecen al V7 (Sol, Si, Re, Fa). El Mi no: une por grados el Fa con el Re, así que es una nota de paso.' },
  ],
  comentario: '<p>La melodía se mueve casi siempre por grados conjuntos y cabe en una quinta, de Do a Sol: por eso es tan fácil de cantar. La armonía solo necesita dos funciones. La tónica ocupa los compases que empiezan en Mi o en Do, y la dominante los que descansan en Re.</p><p>La diferencia entre las dos frases está en el último compás: la primera termina en Re sobre el acorde de dominante y queda en suspenso; la segunda baja a Do sobre la tónica, con la dominante justo antes, y cierra.</p>',
  esquema: [
    { letra: 'a', compases: '1–4', armonia: 'I, V7, I, I–V', cadencia: 'Semicadencia' },
    { letra: "a'", compases: '5–8', armonia: 'I, V7, I, V7–I', cadencia: 'Auténtica perfecta' },
  ],
}
