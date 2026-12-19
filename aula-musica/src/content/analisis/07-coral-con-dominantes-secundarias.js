export default {
  id: 'coral-con-dominantes-secundarias',
  titulo: 'Coral con dominantes secundarias',
  autor: 'Ejercicio original',
  detalle: 'Ocho compases a cuatro voces en Do mayor, escritos para esta web.',
  nivel: 3,
  tono: 'C',
  compas: '4/4',
  tempo: 126,
  intro: '<p>Seguimos en Do mayor de principio a fin, pero aparecen notas alteradas. Cada una es la pista de una dominante secundaria: pregúntate de qué nota es sensible y tendrás el destino.</p>',
  distractores: ['V7', 'V65/ii', 'ii'],
  cadencias: ['SC', 'CAP', 'CP', 'CR'],
  frases: ['a', 'b', "a'"],
  coral: { tono: 'C', prog: 'I V65/IV | IV V65/V | V V42 | I6 V | V7/vi vi | IV ii6 | I64 V7 | I', final: 'R', cadencias: { 7: 'SC', 14: 'CAP' }, frases: { 0: 'a', 8: 'b' }, dados: [0] },
  preguntas: [
    { enunciado: 'En el primer compás aparece un Si♭. ¿Qué le ocurre al acorde de tónica?', opciones: ['Se convierte en dominante del IV', 'Pasa a ser menor', 'Modula a Si♭ mayor', 'Se vuelve disminuido'], correcta: 'Se convierte en dominante del IV', explicacion: 'Do, Mi, Sol, Si♭ es una séptima de dominante: la de Fa, que es el IV de la tonalidad.' },
    { enunciado: '¿Por qué decimos que hay tonicalización y no modulación?', opciones: ['Porque ninguna tonalidad nueva se confirma con una cadencia propia', 'Porque no hay notas alteradas', 'Porque todos los acordes son diatónicos', 'Porque el compás no cambia'], correcta: 'Porque ninguna tonalidad nueva se confirma con una cadencia propia', explicacion: 'Cada dominante secundaria colorea un solo acorde. Las dos cadencias de la pieza pertenecen a Do mayor.' },
  ],
  comentario: '<p>El bajo de la primera frase salta de Do a Mi y desde ahí sube por semitonos: Mi, Fa, Fa♯, Sol. Los dos acordes en primera inversión ponen su sensible en el bajo, y esa sensible empuja hacia el acorde siguiente.</p><p>En la segunda frase el Sol♯ anuncia el sexto grado: {V7/vi} resuelve en {vi} como cualquier dominante en su tónica. A partir de ahí desaparecen las alteraciones y la cadencia confirma que no hemos salido de Do mayor.</p>',
  esquema: [
    { letra: 'a', compases: '1–4', armonia: 'I–V65/IV, IV–V65/V, V–V42, I6–V', cadencia: 'Semicadencia' },
    { letra: 'b', compases: '5–8', armonia: 'V7/vi–vi, IV–ii6, I64–V7, I', cadencia: 'Auténtica perfecta' },
  ],
}
