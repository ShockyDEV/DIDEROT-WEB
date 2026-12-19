export default {
  id: 'preludio-en-do-mayor',
  titulo: 'Preludio en Do mayor, BWV 846',
  autor: 'Johann Sebastian Bach',
  detalle: 'El clave bien temperado, libro I (1722). Compases 1 a 11, con cada compás resumido en un solo arpegio.',
  nivel: 3,
  tono: 'C',
  compas: '4/4',
  tempo: 100,
  anchoCompas: 190,
  intro: '<p>No hay melodía ni acompañamiento: solo acordes deshechos en arpegios, uno por compás. Reúne las cinco notas de cada compás, ordénalas por terceras y mira cuál está en el bajo. En el original cada arpegio suena dos veces.</p>',
  distractores: ['I6', 'V7', 'ii65', 'V'],
  cadencias: ['SC', 'CAP', 'CA', 'CP'],
  abc: `X:1
M:4/4
L:1/8
% tempo=100
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] z2 Gc eGce | z2 Ad fAdf | z2 Gd fGdf | z2 Gc eGce |
[V:2] "_~=I"[C,E,]8 | "_~ii42"[C,D,]8 | "_~V65"[B,,D,]8 | "_~I"[C,E,]8 |
[V:1] z2 Ae aAea | z2 ^FA dFAd | z2 Gd gGdg | z2 EG cEGc |
[V:2] "_~vi6"[C,E,]8 | "_~V42/V"[C,D,]8 | "_~V6"[B,,D,]8 | "_~I42"[B,,C,]8 |
[V:1] z2 EG cEGc | z2 D^F cDFc | z2 DG BDGB |]
[V:2] "_~vi7"[A,,C,]8 | "_~V7/V"[D,,A,,]8 | "_~V""_~c:CA"[G,,B,,]8 |]
`,
  preguntas: [
    { enunciado: 'Los compases 1 a 4 forman una unidad. ¿Qué función cumple?', opciones: ['Afirmar la tónica: sale de ella y vuelve', 'Modular a la dominante', 'Preparar una cadencia rota', 'Presentar el modo menor'], correcta: 'Afirmar la tónica: sale de ella y vuelve', explicacion: 'I, ii42, V65, I: tónica, subdominante, dominante y tónica sobre un bajo que apenas se mueve (Do, Do, Si, Do).' },
    { enunciado: 'En el compás 6 aparece el Fa♯. ¿A qué tonalidad apunta?', opciones: ['Sol mayor', 'Re mayor', 'Mi menor', 'Fa mayor'], correcta: 'Sol mayor', explicacion: 'El Fa♯ es la sensible de Sol. El acorde es Re, Fa♯, La, Do: la séptima de dominante de Sol.' },
    { enunciado: 'En el compás 8, el bajo Si queda bajo un Do. ¿De qué acorde se trata?', opciones: ['Tónica con la séptima mayor en el bajo', 'Dominante en primera inversión', 'Séptima de sensible', 'Mi menor en segunda inversión'], correcta: 'Tónica con la séptima mayor en el bajo', explicacion: 'Do, Mi, Sol, Si con la séptima en el bajo: I42. La disonancia se resuelve al bajar el bajo a La en el compás siguiente.' },
  ],
  comentario: '<p>En once compases Bach recorre dos caminos. Primero afirma Do mayor con la sucesión completa de funciones, casi sin mover el bajo. Después, a partir del sexto grado, cada acorde prepara una disonancia que se resuelve en el siguiente, y el bajo desciende poco a poco de Do a Sol.</p><p>El Fa♯ aparece dos veces, en los compases 6 y 10, y en ambas conduce a Sol. La llegada al compás 11 se oye como una <strong>cadencia auténtica en Sol mayor</strong>, la tonalidad de la dominante: por eso los compases 9 a 11 también pueden leerse en Sol como {ii7}, {V7}, {I}.</p>',
  esquema: [
    { letra: 'afirmación', compases: '1–4', armonia: 'I, ii42, V65, I', cadencia: '' },
    { letra: 'camino', compases: '5–8', armonia: 'vi6, V42/V, V6, I42', cadencia: '' },
    { letra: 'llegada', compases: '9–11', armonia: 'vi7, V7/V, V', cadencia: 'Auténtica, en el tono de la dominante' },
  ],
}
