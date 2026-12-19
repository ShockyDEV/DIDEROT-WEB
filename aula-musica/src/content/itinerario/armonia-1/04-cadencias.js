export default {
  id: 'cadencias',
  titulo: 'Las cadencias',
  resumen: 'Las fórmulas de dos acordes con las que respiran y terminan las frases: auténtica perfecta e imperfecta, plagal, semicadencia y cadencia rota.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Cuando alguien lee en voz alta, sabes dónde hay una coma y dónde un punto sin ver el texto: lo dice la entonación. En la música tonal ese papel lo hace la <span class="termino">cadencia</span>, la pareja de acordes con la que una frase se detiene. Reconocerlas es el primer paso de cualquier análisis, y saber elegirlas, el primero al armonizar.' },
    { t: 'tabla', cabecera: ['Cadencia', 'Acordes', 'Suena como'], filas: [
      ['Auténtica perfecta', '{V}–{I}, con la tónica en el soprano', 'un punto final'],
      ['Auténtica imperfecta', '{V}–{I}, más débil', 'un punto y seguido'],
      ['Semicadencia', 'cualquiera–{V}', 'una coma o una pregunta'],
      ['Plagal', '{IV}–{I}', 'un «amén» después del punto'],
      ['Rota', '{V}–{vi}', 'unos puntos suspensivos'],
    ] },

    { t: 'h2', h: 'Las que cierran' },
    { t: 'h3', h: 'La auténtica perfecta' },
    { t: 'p', h: 'Es la más conclusiva, y para merecer el nombre tiene que cumplir tres condiciones: los acordes son {V} e {I}, los dos están en estado fundamental y <strong>el soprano termina en la tónica</strong>. Así coinciden todas las señales de final: el bajo salta de la dominante a la tónica, la sensible sube y la melodía llega a casa.' },
    { t: 'ejemplo', tono: 'G', prog: 'I IV | V I', final: 'R', pie: 'Cadencia auténtica perfecta en Sol mayor. El soprano hace Fa♯–Sol, sensible y tónica, mientras el bajo hace Re–Sol.' },
    { t: 'h3', h: 'La auténtica imperfecta' },
    { t: 'p', h: 'También va de la dominante a la tónica, pero le falta alguna condición. Lo más frecuente es que el soprano acabe en la tercera o en la quinta del acorde. También es imperfecta si alguno de los dos acordes no está en estado fundamental, algo que veremos en la próxima lección. El reposo se oye, pero la música parece tener algo más que decir.' },
    { t: 'ejemplo', tono: 'G', prog: 'I IV | V I', final: '3', pie: 'Los mismos cuatro acordes. Como el soprano termina en Si, la tercera, la cadencia es imperfecta.' },
    { t: 'nota', tipo: 'ojo', h: '<p>En muchos libros españoles se llama simplemente «cadencia perfecta» a cualquier {V}–{I} en estado fundamental, sin mirar el soprano. Antes de analizar con un libro, comprueba qué criterio sigue. Aquí pedimos también la tónica en el soprano.</p>' },
    { t: 'h3', h: 'La plagal' },
    { t: 'p', h: 'La subdominante va directa a la tónica, sin pasar por la dominante. Como no interviene la sensible, el final es más suave. Suele aparecer detrás de una cadencia auténtica, para confirmar el reposo: es el «amén» con el que terminan muchos himnos.' },
    { t: 'ejemplo', tono: 'F', prog: 'I V | I IV | I', pie: 'Primero una auténtica ({V}–{I}) y después la plagal ({IV}–{I}). La tónica, Fa, es nota común de los dos últimos acordes y el contralto no se mueve.' },

    { t: 'h2', h: 'La que deja la puerta abierta' },
    { t: 'p', h: 'En la <span class="termino">semicadencia</span> la frase se detiene <strong>en</strong> la dominante. No importa qué acorde haya antes: lo que cuenta es que la música respira sobre el {V} sin resolverlo, y el oyente queda esperando la continuación.' },
    { t: 'ejemplo', tono: 'D', prog: 'I IV | I V', pie: 'La frase se para en la dominante. Escúchala y canta la nota que te pide el oído: será un Re, la tónica.' },
    { t: 'p', h: 'Por eso es la compañera ideal de la auténtica. Una frase termina en semicadencia, la siguiente empieza igual y termina en auténtica perfecta: pregunta y respuesta.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:3/4
L:1/4
% tempo=112
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:F
[V:1] "^~t:pregunta"A2 F | d2 B | c2 A | G3 | "^~t:respuesta"A2 F | d2 B | G2 E | F3 |]
[V:2] "_~I"F, [A,C] [A,C] | "_~IV"B,, [F,D] [F,D] | "_~I"F, [A,C] [A,C] | "_~V""_~c:SC"C, [G,E] [G,E] | "_~I"F, [A,C] [A,C] | "_~IV"B,, [F,D] [F,D] | "_~V"C, [G,C] [G,C] | "_~I""_~c:CAP"F,3 |]`, pie: 'Dos frases que empiezan igual. La primera se queda en Sol, sobre la dominante; la segunda llega a Fa, sobre la tónica.' },
    { t: 'pregunta', q: {
      enunciado: 'Una frase en La mayor termina con los acordes Mi mayor y La mayor, los dos en estado fundamental, y la última nota del soprano es Do♯. ¿Qué cadencia es?',
      opciones: ['Auténtica imperfecta', 'Auténtica perfecta', 'Semicadencia', 'Plagal'],
      correcta: 'Auténtica imperfecta',
      explicacion: 'Mi mayor es la dominante y La mayor la tónica, así que es auténtica. Pero el soprano acaba en Do♯, la tercera del acorde, y no en la tónica: es imperfecta.',
    } },

    { t: 'h2', h: 'La que engaña' },
    { t: 'p', h: 'En la <span class="termino">cadencia rota</span> todo anuncia el final, y en el último momento el {V} no va al {I} sino al {vi}, la tríada menor que se forma sobre el sexto grado. El engaño funciona porque los dos acordes se parecen mucho: {I} y {vi} comparten dos notas.' },
    { t: 'acordes', tono: 'C', acordes: ['I', 'vi'], pie: 'Do mayor y La menor tienen en común Do y Mi. Solo cambia una nota, y con ella el color: de mayor a menor.' },
    { t: 'ejemplo', tono: 'G', prog: 'I IV | V vi | IV V | I', final: 'R', pie: 'La primera llegada se esquiva con {vi}; la segunda cumple lo prometido. El rodeo alarga la frase y hace más deseado el final.' },
    { t: 'p', h: 'Al escribirla, el peligro es el de {IV}–{V}: las fundamentales son vecinas y el bajo sube un grado. La solución es parecida. La sensible sube a la tónica y las otras voces superiores bajan, contra el bajo. El {vi} queda así con <strong>la tercera duplicada</strong>, una excepción que aquí es lo correcto: esa tercera es la tónica de la tonalidad.' },
    { t: 'practica', gen: 'cadencias', nivel: 'ver', n: 5, titulo: 'Di qué cadencia es' },

    { t: 'h2', h: 'Cómo distinguirlas de oído' },
    { t: 'lista', ordenada: true, items: [
      '¿La música descansa o queda en el aire? Si queda en el aire sobre un acorde mayor y tenso, es una <strong>semicadencia</strong>.',
      '¿Esperabas el final y ha llegado un acorde menor, o un color inesperado? Es una <strong>rota</strong>.',
      'Si descansa, escucha si la sensible ha subido a la tónica. Si ha subido, es <strong>auténtica</strong>; si no y el paso ha sido suave, <strong>plagal</strong>.',
      'En la auténtica, canta la última nota de la melodía. Si es la tónica, es perfecta; si no, imperfecta.',
    ] },
    { t: 'nota', tipo: 'resumen', h: '<p>Las cadencias puntúan la música. Cierran la auténtica ({V}–{I}), perfecta solo si los dos acordes están en estado fundamental y el soprano acaba en la tónica, y la plagal ({IV}–{I}). La semicadencia se detiene en {V} y deja la frase abierta. La rota ({V}–{vi}) promete un final y lo aplaza.</p>' },
  ],
  practica: [
    { gen: 'cadencias', nivel: 'ver' },
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'errores', nivel: 'paralelas' },
  ],
}
