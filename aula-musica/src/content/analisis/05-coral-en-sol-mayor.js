export default {
  id: 'coral-en-sol-mayor',
  titulo: 'Coral en Sol mayor',
  autor: 'Ejercicio original',
  detalle: 'Ocho compases a cuatro voces, escritos para esta web.',
  nivel: 2,
  tono: 'G',
  compas: '4/4',
  tempo: 126,
  intro: '<p>Cuatro voces que se mueven juntas, como en un himno. Para cifrar un coral mira primero el bajo, reúne las notas de las cuatro voces, ordénalas por terceras y decide qué inversión es.</p>',
  distractores: ['V7', 'IV6', 'I64'],
  cadencias: ['SC', 'CAP', 'CP', 'CR'],
  frases: ['a', 'b', "a'"],
  coral: { tono: 'G', prog: 'I V6 | I IV | I6 ii6 | V | vi ii65 | V42 I6 | ii65 I64 V7 | I', final: 'R', cadencias: { 6: 'SC', 14: 'CAP' }, frases: { 0: 'a', 7: 'b' }, dados: [0] },
  preguntas: [
    { enunciado: 'El acorde V42 tiene la séptima en el bajo. ¿Adónde va obligatoriamente?', opciones: ['Al I6, porque la séptima baja por grado', 'Al I en estado fundamental', 'Al vi', 'Al IV'], correcta: 'Al I6, porque la séptima baja por grado', explicacion: 'La séptima (Do) está en el bajo y debe bajar a Si, la tercera de la tónica: por eso el acorde siguiente es I6.' },
    { enunciado: '¿Qué acorde hace de subdominante en las dos frases?', opciones: ['El ii, invertido', 'El vi', 'El iii', 'El viiº'], correcta: 'El ii, invertido', explicacion: 'Antes de cada cadencia aparece el segundo grado en primera inversión (ii6 y ii65), con el cuarto grado en el bajo, que sube a la dominante.' },
  ],
  comentario: '<p>La primera frase avanza de la tónica a la dominante y se detiene en ella. La segunda no vuelve a empezar por la tónica, sino por el sexto grado: así evita cerrar demasiado pronto y guarda la llegada para el último compás.</p><p>Observa el final: subdominante, cuarta y sexta cadencial, séptima de dominante y tónica. Es la fórmula de cierre más habitual del estilo clásico, y la encontrarás una y otra vez.</p>',
  esquema: [
    { letra: 'a', compases: '1–4', armonia: 'I–V6, I–IV, I6–ii6, V', cadencia: 'Semicadencia' },
    { letra: 'b', compases: '5–8', armonia: 'vi–ii65, V42–I6, ii65–I64–V7, I', cadencia: 'Auténtica perfecta' },
  ],
}
