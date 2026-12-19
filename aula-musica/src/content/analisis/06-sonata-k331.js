export default {
  id: 'sonata-k331',
  titulo: 'Tema de la Sonata en La mayor, K. 331',
  autor: 'Wolfgang Amadeus Mozart',
  detalle: 'Primer movimiento, ocho compases iniciales. Melodía original con acompañamiento reducido a sus acordes.',
  nivel: 2,
  tono: 'A',
  compas: '6/8',
  tempo: 100,
  intro: '<p>El ejemplo de período más citado en los libros de forma. Dos frases de cuatro compases que empiezan igual. Localiza las dos cadencias y compara cómo llega a cada una.</p>',
  distractores: ['IV', 'iii'],
  cadencias: ['SC', 'CAP', 'CP', 'CR'],
  frases: ['a', "a'", 'b'],
  abc: `X:1
M:6/8
L:1/8
% tempo=100
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:A
[V:1] "^~f:a"c3/2d/2c e2e | B3/2c/2B d2d | A2A B2B | c2e dcB |
[V:2] "_~=I"[A,,C,E,]3 [C,E,A,]3 | "_~V6"[G,,B,,E,]3 [G,,B,,E,]3 | "_~vi"[F,,A,,C,]3 "_~V6"[G,,B,,E,]3 | "_~I"[A,,C,E,]3 "_~V""_~c:SC"[E,,B,,G,]3 |
[V:1] "^~f:a'"c3/2d/2c e2e | B3/2c/2B d2d | A2B c2d | c2B A2 z |]
[V:2] "_~I"[A,,C,E,]3 [C,E,A,]3 | "_~V6"[G,,B,,E,]3 [G,,B,,E,]3 | "_~I"[A,,C,E,]2 [A,,C,E,] [A,,C,E,]2 "_~ii6"[D,F,B,] | "_~I64"[E,,E,A,]2 "_~V7"[E,,D,G,] "_~I""_~c:CAP"[A,,C,A,]2 z |]
`,
  preguntas: [
    { enunciado: '¿Qué tipo de período es?', opciones: ['Paralelo', 'Contrastante', 'Secuencial', 'Triple'], correcta: 'Paralelo', explicacion: 'El consecuente empieza con la misma música que el antecedente: los compases 5 y 6 repiten los compases 1 y 2.' },
    { enunciado: 'El segundo compás repite el motivo del primero un grado más abajo. ¿Cómo se llama ese procedimiento?', opciones: ['Secuencia', 'Inversión', 'Aumentación', 'Canon'], correcta: 'Secuencia', explicacion: 'El mismo dibujo, transportado a otro grado, es una secuencia melódica.' },
    { enunciado: 'El consecuente comprime más acordes en sus dos últimos compases que el antecedente. ¿Para qué sirve?', opciones: ['El ritmo armónico se acelera y la cadencia tiene más fuerza', 'Para modular a Mi mayor', 'Para alargar la frase', 'Para evitar la cadencia'], correcta: 'El ritmo armónico se acelera y la cadencia tiene más fuerza', explicacion: 'Cuando los acordes cambian más deprisa, aumenta la sensación de empuje hacia el final: I, ii6, I64, V7 y I en apenas dos compases.' },
  ],
  comentario: '<p>El <strong>antecedente</strong> (compases 1 a 4) presenta el motivo, lo repite un grado más abajo, vuelve a subir por grados y se detiene sobre la dominante. El <strong>consecuente</strong> (5 a 8) empieza igual, pero en el compás 7 cambia de rumbo: la melodía sube hasta el Re y desciende a la tónica.</p><p>El bajo del antecedente también baja por grados, La, Sol♯, Fa♯, en paralelo con la melodía. En el consecuente, en cambio, se mueve por la fórmula de cadencia completa: subdominante, cuarta y sexta cadencial, dominante y tónica.</p>',
  esquema: [
    { letra: 'a', compases: '1–4', armonia: 'I, V6, vi–V6, I–V', cadencia: 'Semicadencia' },
    { letra: "a'", compases: '5–8', armonia: 'I, V6, I–ii6, I64–V7–I', cadencia: 'Auténtica perfecta' },
  ],
}
