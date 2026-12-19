export default {
  id: 'canon-de-pachelbel',
  titulo: 'Canon en Re mayor',
  autor: 'Johann Pachelbel',
  detalle: 'El bajo que se repite durante toda la obra, con la primera entrada del violín. Acordes de relleno escritos para este análisis.',
  nivel: 2,
  tono: 'D',
  compas: '4/4',
  tempo: 112,
  intro: '<p>Ocho acordes que se repiten de principio a fin. Cifra cada uno y fíjate en el dibujo del bajo: baja una cuarta, sube un grado, baja una cuarta, sube un grado… Es una secuencia.</p>',
  distractores: ['ii', 'V7'],
  cadencias: ['SC', 'CAP', 'CP', 'CR'],
  abc: `X:1
M:4/4
L:1/4
% tempo=112
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:D
[V:1] f2 e2 | d2 c2 | B2 A2 | B2 c2 |
[V:2] "_~=I"[D,F,A,]2 "_~V"[A,,E,C]2 | "_~vi"[B,,D,F,]2 "_~iii"[F,,C,A,]2 | "_~IV"[G,,D,B,]2 "_~I"[D,,D,F,]2 | "_~IV"[G,,D,B,]2 "_~V""_~c:SC"[A,,E,C]2 |
[V:1] d2 c2 | B2 A2 | G2 F2 | G2 E2 | F4 |]
[V:2] "_~I"[D,F,A,]2 "_~V"[A,,E,C]2 | "_~vi"[B,,D,F,]2 "_~iii"[F,,C,A,]2 | "_~IV"[G,,D,B,]2 "_~I"[D,,D,A,]2 | "_~IV"[G,,D,B,]2 "_~V"[A,,E,C]2 | "_~=I"[D,,D,A,]4 |]
`,
  preguntas: [
    { enunciado: '¿Cuál es el modelo que se repite en la secuencia del bajo?', opciones: ['Una 4ª descendente, y vuelve a empezar una 3ª más abajo', 'Una 5ª descendente, y vuelve a empezar en la misma nota', 'Una escala descendente por grados', 'Un arpegio de la tónica'], correcta: 'Una 4ª descendente, y vuelve a empezar una 3ª más abajo', explicacion: 'Re–La, Si–Fa♯, Sol–Re: cada pareja baja una cuarta y empieza una tercera por debajo de la anterior. Las parejas son I–V, vi–iii y IV–I.' },
    { enunciado: 'Cuando el bajo vuelve a empezar, el último acorde (V) enlaza con el primero (I). ¿Qué efecto produce?', opciones: ['La música no se detiene: cada final empuja a un nuevo comienzo', 'La pieza modula a La mayor', 'Se oye una cadencia plagal', 'El modo cambia a menor'], correcta: 'La música no se detiene: cada final empuja a un nuevo comienzo', explicacion: 'Los ocho acordes terminan en la dominante, abiertos. Esa tensión solo se resuelve al comenzar la vuelta siguiente.' },
  ],
  comentario: '<p>Un bajo que se repite sin cambios mientras las demás voces varían se llama <strong>bajo ostinato</strong>. Sobre él, tres violines tocan la misma melodía entrando uno detrás de otro: eso es un canon.</p><p>La armonía es una secuencia por terceras descendentes: I–V, vi–iii, IV–I, y al final IV–V para volver a empezar. La melodía del violín baja por grados conjuntos, en contraste con los saltos del bajo, y toma de cada acorde su tercera o su quinta.</p>',
  esquema: [
    { letra: 'ostinato', compases: '1–4', armonia: 'I–V, vi–iii, IV–I, IV–V', cadencia: 'Semicadencia' },
    { letra: 'ostinato', compases: '5–8', armonia: 'I–V, vi–iii, IV–I, IV–V', cadencia: 'Resuelve en el compás 9' },
  ],
}
