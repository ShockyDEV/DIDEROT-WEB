export default {
  id: 'noche-de-paz',
  titulo: 'Noche de paz',
  autor: 'Franz Xaver Gruber',
  detalle: 'Villancico de 1818 (Stille Nacht). Acompañamiento simplificado para este análisis.',
  nivel: 1,
  tono: 'C',
  compas: '6/8',
  tempo: 108,
  intro: '<p>Los tres acordes principales de la tonalidad, tónica, subdominante y dominante, bastan para acompañar esta melodía. El compás es de 6/8: dos pulsos por compás, cada uno de tres corcheas.</p>',
  distractores: ['ii', 'vi'],
  cadencias: ['SC', 'CAP', 'CAI', 'CP'],
  abc: `X:1
M:6/8
L:1/8
% tempo=108
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] G3/2A/2G E3 | G3/2A/2G E3 | d2d B3 | c2c G3 |
[V:2] "_~=I"[C,E,G,]6 | [C,E,G,]6 | "_~V7"[G,,B,,F,]6 | "_~I"[C,E,G,]6 |
[V:1] A2A c3/2B/2A | G3/2A/2G E3 | A2A c3/2B/2A | G3/2A/2G E3 |
[V:2] "_~IV"[F,,A,,C,]6 | "_~I"[C,E,G,]6 | "_~IV"[F,,A,,C,]6 | "_~I"[C,E,G,]6 |
[V:1] d2d f3/2d/2B | c3 e3 | cGE G3/2F/2D | C6 |]
[V:2] "_~V7"[G,,B,,F,]6 | "_~I"[C,E,G,]6 | "_~I"[C,E,G,]3 "_~V7"[G,,B,,F,]3 | "_~I""_~c:CAP"[C,E,G,]6 |]
`,
  preguntas: [
    { enunciado: 'En los compases 5 y 7 la melodía hace La, La, Do, Si, La sobre el acorde de subdominante (Fa, La, Do). ¿Qué es el Si?', opciones: ['Una nota de paso', 'La tercera del acorde', 'La sensible resolviendo', 'Un retardo'], correcta: 'Una nota de paso', explicacion: 'El Si no pertenece al acorde de Fa mayor: enlaza por grados el Do con el La. Es una nota de paso.' },
    { enunciado: '¿Qué función tiene el acorde que acompaña «duerme en paz celestial» la primera vez (compás 9)?', opciones: ['Dominante', 'Tónica', 'Subdominante', 'Ninguna: es un acorde de paso'], correcta: 'Dominante', explicacion: 'Re, Fa y Si son notas del V7 (Sol, Si, Re, Fa). La tensión de la dominante se resuelve en el compás siguiente, sobre la tónica.' },
  ],
  comentario: '<p>La armonía cambia despacio, un acorde por compás, y eso contribuye al carácter de canción de cuna. La subdominante aparece solo en la parte central, la dominante marca los dos puntos de tensión y la tónica ocupa todo lo demás.</p><p>La única vez que hay dos acordes en un compás es justo antes del final: la tónica deja paso a la dominante para preparar la cadencia auténtica que cierra la pieza, con la tónica en el bajo y en la melodía.</p>',
  esquema: [
    { letra: 'a', compases: '1–4', armonia: 'I, I, V7, I', cadencia: '' },
    { letra: 'b', compases: '5–8', armonia: 'IV, I, IV, I', cadencia: '' },
    { letra: 'c', compases: '9–12', armonia: 'V7, I, I–V7, I', cadencia: 'Auténtica perfecta' },
  ],
}
