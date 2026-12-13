// The controlled vocabularies of the record, blocks E ("Cartografía") and
// F ("Localización múltiple") of the analysis sheet agreed by the two groups.

// The three ways a piece is tied to a place. A piece is not put on the map
// where the informant lived: it may have a place where it was collected,
// places its text names, and a place where it is sung or heard.
// `group` is who fills it in, as written in the sheet.
export const RELATIONS = {
  collected: {
    key: 'collected',
    label: 'Lugar de recogida',
    short: 'Recogida',
    here: 'Se recogió aquí',
    description: 'Donde se grabó o se anotó la pieza, de boca de quien la cantaba.',
    group: 'DIDEROT',
    color: 'var(--rel-collected)',
  },
  mentioned: {
    key: 'mentioned',
    label: 'Lugar mencionado en el texto',
    short: 'Mención',
    here: 'La letra nombra este lugar',
    description: 'Un pueblo, un río, una ermita o un paraje que la letra nombra.',
    group: 'LEA',
    color: 'var(--rel-mentioned)',
  },
  performed: {
    key: 'performed',
    label: 'Lugar de práctica o recepción',
    short: 'Práctica',
    here: 'Aquí se cantaba',
    description: 'Donde la pieza se canta, se baila o se escucha: una romería, una plaza, un camino.',
    group: 'DIDEROT y LEA',
    color: 'var(--rel-performed)',
  },
}
export const RELATION_ORDER = ['collected', 'mentioned', 'performed']

// "Tipo: pueblo, río, fuente, ermita, camino, paraje…"
export const PLACE_TYPES = {
  village: 'Pueblo',
  town: 'Ciudad',
  river: 'Río',
  spring: 'Fuente',
  chapel: 'Ermita o santuario',
  path: 'Camino',
  site: 'Paraje',
}

// "Grado de certeza de la identificación". The sheet asks for it but does not
// fix the levels: these three are a proposal.
export const CERTAINTY = {
  high: { label: 'Segura', note: 'El lugar está identificado sin dudas.' },
  medium: { label: 'Probable', note: 'Es la identificación más verosímil, pero hay otras.' },
  low: { label: 'Dudosa', note: 'El texto no basta para decidir de qué lugar se trata.' },
}

// The two stages the project works for (the third cycle of Primaria is 5.º and 6.º)
export const STAGES = {
  primaria: 'Primaria · 5.º y 6.º',
  eso: 'ESO',
}
