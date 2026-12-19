export default {
  id: 'coral-cromatico',
  titulo: 'Coral cromático en La menor',
  autor: 'Ejercicio original',
  detalle: 'Ocho compases a cuatro voces con séptima de sensible, sexta napolitana y sextas aumentadas. Escrito para esta web.',
  nivel: 3,
  tono: 'Am',
  compas: '4/4',
  tempo: 112,
  intro: '<p>Todo el repertorio de Armonía II en ocho compases. Fíjate en las notas alteradas: el Si♭ delata la napolitana; el Re♯ junto a un Fa en el bajo, una sexta aumentada.</p>',
  distractores: ['Fr+6', 'iiø65', 'V65'],
  cadencias: ['SC', 'CA', 'CAP', 'CP', 'CR'],
  frases: ['a', 'b', "a'"],
  coral: { tono: 'Am', prog: 'i viio65 | i6 N6 | V7 i | iv6 It+6 | V V42 | i6 iv | Al+6 i64 V7 | i', final: 'R', cadencias: { 5: 'CA', 8: 'SC', 15: 'CAP' }, frases: { 0: 'a', 9: 'b' }, dados: [0] },
  preguntas: [
    { enunciado: 'La sexta alemana va seguida de un acorde de cuarta y sexta antes de la dominante. ¿Por qué?', opciones: ['Para evitar quintas paralelas con la dominante', 'Porque si no, la pieza modularía', 'Para duplicar la sensible', 'Por costumbre, sin motivo técnico'], correcta: 'Para evitar quintas paralelas con la dominante', explicacion: 'La alemana contiene una quinta justa sobre el bajo (Fa–Do). Si pasara directamente a Mi–Si habría quintas paralelas; el 6/4 cadencial retiene el Do y las deshace.' },
    { enunciado: '¿Qué función comparten la napolitana, la italiana y la alemana?', opciones: ['Subdominante: preparan la dominante', 'Dominante: resuelven en la tónica', 'Tónica: dan reposo', 'Ninguna: son adornos'], correcta: 'Subdominante: preparan la dominante', explicacion: 'Todas conducen al V. Son maneras cada vez más intensas de hacer lo mismo que harían un iv o un iiº.' },
  ],
  comentario: '<p>La primera parte usa la séptima de sensible como acorde de paso entre la tónica y su primera inversión, y llega a la dominante a través de la <strong>sexta napolitana</strong>. Enseguida el bajo desciende de Fa a Mi con la sexta italiana: la sexta aumentada Fa–Re♯ se abre en octava sobre la dominante.</p><p>La segunda frase vuelve a hacer ese gesto, más cargado, con la <strong>sexta alemana</strong>. El acorde suena igual que una séptima de dominante sobre Fa, pero se escribe con Re♯ y no con Mi♭ porque esa nota sube.</p>',
  esquema: [
    { letra: 'a', compases: '1–5', armonia: 'i–viio65, i6–N6, V7–i, iv6–It+6, V', cadencia: 'Semicadencia' },
    { letra: 'b', compases: '5–8', armonia: 'V42, i6–iv, Al+6–i64–V7, i', cadencia: 'Auténtica perfecta' },
  ],
}
