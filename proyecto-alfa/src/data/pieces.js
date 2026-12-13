// SAMPLE DATA. None of these is a real piece: they are stand-ins that exercise
// every case of the model (one place, several places, a doubtful place, a
// place tied twice to the same piece) until the 30 pieces are chosen. The
// lyrics say out loud that they are examples so that nobody takes them for a
// transcription. What the project has not produced yet (audio, score, analysis,
// informant) is null: the web shows it as pending and never invents a value.
//
// Text markup, one string per line:
//   {place-id|words as they appear in the text}   a place name
//   [word|explanation]                            a word that needs a note
//
// anchors: the ties between the piece and its places (block F of the sheet).
//   relation   collected | mentioned | performed
//   main       the one "Localización principal propuesta para el mapa"
//   form       "Forma exacta en que aparece" (only for mentioned)
//   certainty  high | medium | low
//   reason     "Justificación del anclaje" / "de la identificación"
export const PIECES = [
  {
    code: 'SA-EJ-001',
    title: 'Canto de romería',
    genre: 'Canto de romería',
    sample: true,
    informant: null, collector: null, year: null,
    audio: null, score: null,
    analysis: { mode: null, metre: null, range: null, instruments: null },
    text: [
      [
        'Verso de ejemplo que sale de {la-alberca|La Alberca}',
        'y sube en romería a la {pena-de-francia|Peña de Francia};',
        'otro verso se acuerda de {las-batuecas|las Batuecas}',
        'y el último cierra la copla.',
      ],
      [
        'Segunda estrofa de ejemplo, con el [tamboril|Tambor pequeño que el tamborilero toca con una mano mientras con la otra toca la gaita, una flauta de tres agujeros.]',
        'marcando el paso por {camino-de-la-pena|el camino de la Peña}.',
      ],
    ],
    anchors: [
      { place: 'pena-de-francia', relation: 'mentioned', main: true, form: 'la Peña de Francia', certainty: 'high', reason: 'La letra cuenta la subida al santuario: la pieza se ancla donde ocurre lo que canta, no donde se grabó.' },
      { place: 'pena-de-francia', relation: 'performed', certainty: 'high', reason: 'Se cantaba durante la romería.' },
      { place: 'la-alberca', relation: 'collected', certainty: 'high', reason: 'Lugar donde vivía quien la cantó.' },
      { place: 'la-alberca', relation: 'mentioned', form: 'La Alberca', certainty: 'high', reason: 'Nombrada tal cual, como punto de partida.' },
      { place: 'las-batuecas', relation: 'mentioned', form: 'las Batuecas', certainty: 'medium', reason: 'El nombre coincide con el valle, pero el verso no da más señas.' },
      { place: 'camino-de-la-pena', relation: 'mentioned', form: 'el camino de la Peña', certainty: 'low', reason: 'El texto no dice de qué camino se trata; hay varios que suben a la Peña.' },
    ],
    variants: [
      { place: 'mogarraz', kind: 'textual', note: 'Otra versión cambia el segundo verso.' },
    ],
    situation: 'sa-1',
  },
  {
    code: 'SA-EJ-002',
    title: 'Ronda',
    genre: 'Ronda',
    sample: true,
    informant: null, collector: null, year: null,
    audio: null, score: null,
    analysis: { mode: null, metre: null, range: null, instruments: null },
    text: [
      [
        'Verso de ejemplo para rondar por las calles de {mogarraz|Mogarraz},',
        'con un saludo a las mozas de {miranda-del-castanar|Miranda}.',
      ],
    ],
    anchors: [
      { place: 'mogarraz', relation: 'performed', main: true, certainty: 'high', reason: 'Es una ronda de calle: suena en el pueblo que recorre.' },
      { place: 'mogarraz', relation: 'collected', certainty: 'high', reason: 'Se recogió en el mismo pueblo.' },
      { place: 'mogarraz', relation: 'mentioned', form: 'Mogarraz', certainty: 'high', reason: 'Nombrado tal cual.' },
      { place: 'miranda-del-castanar', relation: 'mentioned', form: 'Miranda', certainty: 'medium', reason: 'Por cercanía es Miranda del Castañar, pero «Miranda» a secas admite otras.' },
    ],
    variants: [],
    situation: 'sa-2',
  },
  {
    code: 'SA-EJ-003',
    title: 'Romance',
    genre: 'Romance',
    sample: true,
    informant: null, collector: null, year: null,
    audio: null, score: null,
    analysis: { mode: null, metre: null, range: null, instruments: null },
    text: [
      [
        'Verso de ejemplo que empieza en {ciudad-rodrigo|Ciudad Rodrigo},',
        'a la orilla de {rio-agueda|el río},',
        'y sigue contando la historia',
        'como la cuentan los romances.',
      ],
    ],
    anchors: [
      { place: 'ciudad-rodrigo', relation: 'mentioned', main: true, form: 'Ciudad Rodrigo', certainty: 'high', reason: 'Toda la historia transcurre allí, aunque se recogiera a sesenta kilómetros.' },
      { place: 'rio-agueda', relation: 'mentioned', form: 'el río', certainty: 'medium', reason: 'El río de Ciudad Rodrigo es el Águeda; el texto no lo nombra.' },
      { place: 'miranda-del-castanar', relation: 'collected', certainty: 'high', reason: 'Lugar de recogida.' },
    ],
    variants: [
      { place: 'ciudad-rodrigo', kind: 'musical', note: 'La misma letra con otra melodía.' },
    ],
    situation: 'sa-4',
  },
  {
    code: 'SA-EJ-004',
    title: 'Alborada de boda',
    genre: 'Alborada',
    sample: true,
    informant: null, collector: null, year: null,
    audio: null, score: null,
    analysis: { mode: null, metre: null, range: null, instruments: null },
    text: [
      [
        'Verso de ejemplo que se canta al amanecer',
        'a la puerta de la novia.',
      ],
    ],
    anchors: [
      { place: 'la-alberca', relation: 'performed', main: true, certainty: 'high', reason: 'Canto ligado a la boda: se ancla donde se celebra.' },
      { place: 'la-alberca', relation: 'collected', certainty: 'high', reason: 'Lugar de recogida.' },
    ],
    variants: [],
    situation: 'sa-1',
  },
  {
    code: 'SA-EJ-005',
    title: 'Canto de siega',
    genre: 'Canto de trabajo',
    sample: true,
    informant: null, collector: null, year: null,
    audio: null, score: null,
    analysis: { mode: null, metre: null, range: null, instruments: null },
    text: [
      [
        'Verso de ejemplo de quien baja a segar a tierras de {alba-de-tormes|Alba},',
        'pasando {rio-tormes|el Tormes} con la hoz al hombro.',
      ],
    ],
    anchors: [
      { place: 'sequeros', relation: 'collected', main: true, certainty: 'high', reason: 'Los lugares que nombra son de paso: la pieza es de quien la cantaba, en la sierra.' },
      { place: 'alba-de-tormes', relation: 'mentioned', form: 'Alba', certainty: 'medium', reason: '«Alba» es casi con seguridad Alba de Tormes, por el río que nombra después.' },
      { place: 'rio-tormes', relation: 'mentioned', form: 'el Tormes', certainty: 'high', reason: 'Nombrado tal cual.' },
    ],
    variants: [],
    situation: 'sa-5',
  },
  {
    code: 'SA-EJ-006',
    title: 'Nana',
    genre: 'Nana',
    sample: true,
    informant: null, collector: null, year: null,
    audio: null, score: null,
    analysis: { mode: null, metre: null, range: null, instruments: null },
    text: [
      [
        'Verso de ejemplo para dormir a un niño,',
        'sin nombrar ningún lugar.',
      ],
    ],
    anchors: [
      { place: 'san-martin-del-castanar', relation: 'collected', main: true, certainty: 'high', reason: 'La letra no nombra lugares: solo queda el de recogida.' },
    ],
    variants: [],
    situation: 'sa-3',
  },
  {
    code: 'SA-EJ-007',
    title: 'Charrada',
    genre: 'Baile',
    sample: true,
    informant: null, collector: null, year: null,
    audio: null, score: null,
    analysis: { mode: null, metre: null, range: null, instruments: null },
    text: [
      [
        'Verso de ejemplo para bailar en la plaza,',
        'que presume de bailarse mejor que en {salamanca|Salamanca}.',
      ],
    ],
    anchors: [
      { place: 'villanueva-del-conde', relation: 'performed', main: true, certainty: 'high', reason: 'Es un baile de plaza: se ancla donde se baila.' },
      { place: 'villanueva-del-conde', relation: 'collected', certainty: 'high', reason: 'Lugar de recogida.' },
      { place: 'salamanca', relation: 'mentioned', form: 'Salamanca', certainty: 'high', reason: 'Nombrada tal cual.' },
    ],
    variants: [],
    situation: 'sa-2',
  },
  {
    code: 'SA-EJ-008',
    title: 'Leyenda cantada',
    genre: 'Canto narrativo',
    sample: true,
    informant: null, collector: null, year: null,
    audio: null, score: null,
    analysis: { mode: null, metre: null, range: null, instruments: null },
    text: [
      [
        'Verso de ejemplo que cuenta una leyenda',
        'del valle de {las-batuecas|las Batuecas}.',
      ],
    ],
    anchors: [
      { place: 'las-batuecas', relation: 'mentioned', main: true, form: 'las Batuecas', certainty: 'high', reason: 'La leyenda pertenece al valle; se recogió en el pueblo de al lado.' },
      { place: 'la-alberca', relation: 'collected', certainty: 'high', reason: 'Lugar de recogida.' },
    ],
    variants: [],
    situation: 'sa-6',
  },
]
