export default {
  id: 'septima-de-dominante',
  titulo: 'La séptima de dominante',
  resumen: 'El acorde de cuatro notas que mejor define una tonalidad: cómo se forma el V7, qué tritono esconde, cómo resuelve cada una de sus notas y cuándo se escribe incompleto.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Hasta ahora los acordes tenían tres notas. Si sobre la quinta del {V} añadimos otra tercera, aparece una cuarta nota a distancia de séptima de la fundamental, y con ella el acorde más característico de la música tonal: la <span class="termino">séptima de dominante</span>, {V7}.' },
    { t: 'acordes', tono: 'C', acordes: ['V', 'V7'], pie: 'En Do mayor: Sol, Si, Re y, en el {V7}, también Fa.' },

    { t: 'h2', h: 'Cómo se forma' },
    { t: 'p', h: 'Es una <strong>tríada mayor con una séptima menor</strong>. En el modo mayor esa combinación solo aparece sobre el quinto grado, así que basta oír un {V7} para saber qué tónica viene detrás. La séptima es siempre el cuarto grado de la escala, y la tercera, la sensible.' },
    { t: 'tabla', cabecera: ['Tonalidad', 'Notas del {V7}', 'Sensible', 'Séptima'], filas: [
      ['Do mayor', 'Sol, Si, Re, Fa', 'Si', 'Fa'],
      ['Fa mayor', 'Do, Mi, Sol, Si♭', 'Mi', 'Si♭'],
      ['Re mayor', 'La, Do♯, Mi, Sol', 'Do♯', 'Sol'],
      ['Mi♭ mayor', 'Si♭, Re, Fa, La♭', 'Re', 'La♭'],
    ] },
    { t: 'nota', tipo: 'truco', h: '<p>Para construirlo deprisa: escribe la tríada de {V} y añade la nota que está <strong>un tono por debajo</strong> de la fundamental. En Re mayor, la dominante es La y un tono por debajo está Sol.</p>' },

    { t: 'h2', h: 'El tritono, motor del acorde' },
    { t: 'p', h: 'Entre la sensible y la séptima hay tres tonos: un <span class="termino">tritono</span>. Según cuál quede arriba, se escribe como quinta disminuida o como cuarta aumentada, pero en los dos casos es un intervalo inquieto que se resuelve moviendo las dos notas un grado. La sensible sube y la séptima baja.' },
    { t: 'notas', notas: '[B3 F4] [C4 E4] [F4 B4] [E4 C5]', etiquetas: ['5.ª dism.', '3.ª', '4.ª aum.', '6.ª'], dur: 2, pie: 'La quinta disminuida se cierra en una tercera. La cuarta aumentada se abre en una sexta. El destino son las mismas dos notas, Do y Mi.' },
    { t: 'p', h: 'Do y Mi bastan para dibujar la tónica. Con solo dos voces, el tritono ya ha contado la historia entera: tensión y reposo.' },

    { t: 'h2', h: 'Cómo resuelve' },
    { t: 'lista', items: [
      'La <strong>sensible</strong> sube un semitono a la tónica.',
      'La <strong>séptima</strong> baja por grado a la tercera del {I}. Esta regla no tiene excepciones en las voces superiores del enlace {V7}–{I}.',
      'La <strong>quinta</strong> es libre: baja a la tónica o sube a la tercera.',
      'La <strong>fundamental</strong> salta en el bajo a la tónica. Si está duplicada en otra voz, allí se queda como nota común.',
    ] },
    { t: 'nota', tipo: 'ojo', h: '<p>La sensible y la séptima tienen resolución obligada, así que <strong>ninguna de las dos se duplica</strong>. Si una voz repitiera la séptima, las dos bajarían a la vez y formarían octavas paralelas.</p>' },
    { t: 'p', h: 'La séptima suena mejor si está <span class="termino">preparada</span>, es decir, si esa nota ya sonaba en la misma voz en el acorde anterior. Con {IV} o {ii} delante sale sola, porque los dos contienen el cuarto grado.' },
    { t: 'ejemplo', tono: 'G', prog: 'I IV | V7 I', final: 'R', pie: 'Mira el tenor: Si, Do, Do, Si. El Do pertenece al {IV}, se queda quieto, se convierte en séptima del {V7} y baja por grado.' },

    { t: 'h2', h: 'Completo o incompleto' },
    { t: 'p', h: 'El {V7} tiene cuatro notas y nosotros cuatro voces, de modo que cabe entero. Pero si el {V7} está completo y todas las notas resuelven como deben, al {I} le toca quedarse sin quinta:' },
    { t: 'ejemplo', tono: 'C', prog: 'I V7 | I', inicio: '3', final: 'R', pie: '{V7} completo: Sol, Si, Fa, Re. En el {I} final hay tres Do y un Mi. No es un defecto; suena perfectamente.' },
    { t: 'p', h: 'La otra posibilidad es dejar incompleto el {V7}. Se omite la <strong>quinta</strong>, la nota menos necesaria, y se duplica la fundamental. Entonces es el {I} el que queda completo.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V7 | I', inicio: '3', final: '3', pie: '{V7} sin quinta: dos Sol, Si y Fa. El Sol del contralto es nota común y la tónica llega con sus tres notas.' },
    { t: 'nota', tipo: 'clave', h: '<p>En estado fundamental, de los dos acordes uno suele ir incompleto: {V7} entero e {I} sin quinta, o {V7} sin quinta e {I} entero. Existe una tercera salida para tener los dos completos: que la sensible, si está en una voz interior, baje a la quinta del {I}. Se tolera, pero no es la primera opción.</p>' },
    { t: 'pregunta', q: {
      enunciado: 'En Si♭ mayor, ¿qué nota del {V7} tiene que bajar por grado, y adónde?',
      opciones: ['Mi♭, que baja a Re', 'La, que baja a Sol', 'Do, que baja a Si♭', 'Fa, que baja a Mi♭'],
      correcta: 'Mi♭, que baja a Re',
      explicacion: 'El {V7} de Si♭ mayor es Fa, La, Do, Mi♭. La séptima es Mi♭, el cuarto grado, y baja a Re, la tercera de la tónica.',
    } },

    { t: 'h2', h: 'En la frase' },
    { t: 'p', h: 'Puede sustituir al {V} en las cadencias auténticas, con más empuje, y detrás de la cuarta y sexta cadencial. En la semicadencia se prefiere la tríada {V}, porque la séptima pide seguir y allí se quiere parar.' },
    { t: 'p', h: 'En la cadencia rota valen las mismas resoluciones: la sensible sube, la séptima baja y el {vi} queda con la tercera duplicada.' },
    { t: 'ejemplo', tono: 'G', prog: 'I vi | ii6 V7 | vi IV | V7 I', final: 'R', pie: 'Dos veces {V7}: la primera va al {vi} y aplaza el final; la segunda llega al {I}. En ambas, localiza la séptima (Do) y síguela.' },
    { t: 'practica', gen: 'errores', nivel: 'todas', n: 4, titulo: 'Sensibles y séptimas mal resueltas' },
    { t: 'nota', tipo: 'resumen', h: '<p>{V7} es una tríada mayor con séptima menor sobre el quinto grado. Su tritono reúne la sensible, que sube, y la séptima, que baja; ninguna se duplica. En estado fundamental puede omitir la quinta. Da empuje a las cadencias auténticas y rotas, y resuelve igual en las dos.</p>' },
  ],
  practica: [
    { gen: 'errores', nivel: 'todas' },
    { gen: 'resoluciones', nivel: 'dominante' },
    { gen: 'septimas', nivel: 'ver' },
  ],
}
