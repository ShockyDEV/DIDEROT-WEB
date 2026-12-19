export default {
  id: 'los-peces-en-el-rio',
  titulo: 'Los peces en el río',
  autor: 'Villancico popular español',
  detalle: 'Melodía tradicional: estribillo y copla. Acompañamiento escrito para este análisis.',
  nivel: 2,
  tono: 'Am',
  compas: '2/4',
  tempo: 92,
  intro: '<p>Un villancico en modo menor que se apoya en muy pocos acordes. Busca los puntos donde la música respira: ahí están las cadencias, y con ellas las frases. Un aviso: la misma melodía aparece dos veces con armonía distinta.</p>',
  distractores: ['VI', 'III'],
  cadencias: ['SC', 'CA', 'CP', 'CR'],
  frases: ['a', "a'", 'b', 'c', 'd'],
  abc: `X:1
M:2/4
L:1/8
% tempo=92
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:Am
[V:1] A/B/ | "^~=f:a"cccc | c2 Bc | dcdc | BB z B/c/ |
[V:2] z | "_~=i"A,,2 [E,A,C]2 | "_~i"A,,2 [E,A,C]2 | "_~iiø7"B,,2 [F,A,D]2 | "_~V7""_~c:SC"E,,2 [^G,B,D]2 |
[V:1] "^~f:b"dcdc | B2 B^G | ABcB | AA z2 |
[V:2] "_~iiø7"B,,2 "_~iv"[D,F,A,]2 | "_~V7"E,,2 [^G,B,D]2 | "_~i"[A,,E,C] "_~V"[E,,^G,B,] "_~i"[A,,E,C] "_~V"[E,,^G,B,] | "_~i""_~c:CA"A,,2 [E,A,C]2 |
[V:1] "^~f:a'"c2 cc | c2 cc | dcdc | B2 z c |
[V:2] "_~i"A,,2 [E,A,C]2 | A,,2 [E,A,C]2 | A,,2 [E,A,C]2 | "_~V7""_~c:SC"E,,2 [^G,B,D]2 |
[V:1] "^~f:b"dcdc | B2 B^G | ABcB | A2 z2 |
[V:2] "_~i"A,,2 [E,A,C]2 | "_~V7"E,,2 [^G,B,D]2 | "_~i"[A,,E,C] "_~V"[E,,^G,B,] "_~i"[A,,E,C] "_~V"[E,,^G,B,] | "_~i""_~c:CA"A,,2 [E,A,C]2 ||
[V:1] "^~f:c"c2 cc | c2 BA | BAB^G | E3 z |
[V:2] "_~i"A,,2 [E,A,C]2 | A,,2 [E,A,C]2 | "_~V7"E,,2 [^G,B,D]2 | "_~V7""_~c:SC"E,,2 [^G,B,D]2 |
[V:1] "^~f:d"d2 dd | d2 cB | c2 B2 | A2 z2 |]
[V:2] "_~V7"E,,2 [^G,B,D]2 | "_~iiø7"B,,2 [F,A,D]2 | "_~i64"[E,,E,A,C]2 "_~V7"[E,,^G,B,D]2 | "_~i""_~c:CA"A,,2 [E,A,C]2 |]
`,
  preguntas: [
    { enunciado: 'La melodía «Re, Do, Re, Do» aparece en el compás 5 y otra vez en el 13 (contando desde el primer compás completo). ¿Qué cambia?', opciones: ['La armonía: primero subdominante y después tónica', 'El ritmo de la melodía', 'La tonalidad', 'Nada: son idénticos'], correcta: 'La armonía: primero subdominante y después tónica', explicacion: 'La primera vez la acompañan los acordes de subdominante (ii y iv); la segunda, la tónica, y entonces el Re pasa a ser una nota de adorno.' },
    { enunciado: '¿Qué nota alterada delata que estamos en La menor y no en Do mayor?', opciones: ['Sol♯, la sensible', 'Fa♯', 'Si♭', 'Do♯'], correcta: 'Sol♯, la sensible', explicacion: 'Las dos tonalidades comparten armadura. El Sol♯, séptimo grado elevado, es la sensible de La y aparece en el acorde de dominante.' },
    { enunciado: 'Antes del final de la copla aparece un acorde de cuarta y sexta sobre el bajo de la dominante. ¿Qué hace?', opciones: ['Retrasa la dominante: es un 6/4 cadencial', 'Sustituye a la tónica final', 'Modula a Mi menor', 'Es un acorde de paso entre dos tónicas'], correcta: 'Retrasa la dominante: es un 6/4 cadencial', explicacion: 'Aunque tiene las notas de la tónica, su bajo ya es el de la dominante. Las voces superiores bajan por grados hasta el V7 y la cadencia gana fuerza.' },
  ],
  comentario: '<p>La pieza tiene dos secciones, <strong>estribillo</strong> y <strong>copla</strong>, y cada una reúne frases de cuatro compases que se emparejan como pregunta y respuesta: la primera termina en la dominante (semicadencia) y la segunda vuelve a la tónica (cadencia auténtica).</p><p>En el estribillo la frase <em>b</em> cierra dos veces con la misma melodía, pero no con los mismos acordes al empezar: la primera vez entra por la subdominante; la segunda mantiene la tónica. En la copla la melodía baja hasta el Mi, la nota más grave de la pieza, justo en la semicadencia, y la última frase reserva para el final el giro más elaborado: subdominante, cuarta y sexta cadencial, dominante y tónica.</p>',
  esquema: [
    { seccion: 'Estribillo', letra: 'a', compases: '1–4', armonia: 'i, i, iiø7, V7', cadencia: 'Semicadencia' },
    { seccion: 'Estribillo', letra: 'b', compases: '5–8', armonia: 'iiø7–iv, V7, i–V–i–V, i', cadencia: 'Auténtica' },
    { seccion: 'Estribillo', letra: "a'", compases: '9–12', armonia: 'i, i, i, V7', cadencia: 'Semicadencia' },
    { seccion: 'Estribillo', letra: 'b', compases: '13–16', armonia: 'i, V7, i–V–i–V, i', cadencia: 'Auténtica' },
    { seccion: 'Copla', letra: 'c', compases: '17–20', armonia: 'i, i, V7, V7', cadencia: 'Semicadencia' },
    { seccion: 'Copla', letra: 'd', compases: '21–24', armonia: 'V7, iiø7, i64–V7, i', cadencia: 'Auténtica' },
  ],
}
