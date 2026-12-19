export default {
  id: 'secuencias-con-septimas',
  titulo: 'Secuencias con acordes de séptima',
  resumen: 'La cadena de quintas descendentes es el hogar natural de las séptimas. Cómo se escribe en estado fundamental, con inversiones y alternando tríadas y séptimas.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Una <span class="termino">secuencia</span> repite un modelo breve a distintas alturas. Si todas las repeticiones usan solo las notas de la escala, la secuencia es <span class="termino">no modulante</span>: la tonalidad no cambia, pero algunos intervalos del modelo sí, porque la escala no tiene todos sus pasos iguales.' },
    { t: 'p', h: 'La más importante es la de <strong>quintas descendentes</strong>. Cada fundamental baja una quinta o, lo que es lo mismo, sube una cuarta. Al alternar los dos movimientos, el bajo se mantiene en una zona cómoda y la armonía recorre los siete grados antes de volver a la tónica.' },
    { t: 'ejemplo', tono: 'G', prog: 'I IV | viio iii | vi ii | V I', inicio: '5', pie: 'El recorrido completo con tríadas, en Sol mayor. El modelo son dos acordes, y cada repetición empieza un grado más abajo.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Para no salirse de la tonalidad, una de las quintas tiene que ser <strong>disminuida</strong>: entre {IV} y {viio} en mayor, y entre {VI} y {iio} en menor. En menor se usa además el 7.º grado natural ({VII}); la sensible aparece solo al final, con la dominante.</p>' },

    { t: 'h2', h: 'Todos los acordes con séptima' },
    { t: 'p', h: 'Al añadir séptimas, la cadena se vuelve más firme. La tercera de cada acorde se queda quieta y se convierte en la séptima del siguiente; esa séptima baja entonces por grado y es la tercera del que viene después. Cada disonancia queda preparada y resuelta sin esfuerzo.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i iv7 | VII7 III7 | VI7 iiø7 | V7 i', pie: 'El soprano canta Do, Do, Si, Si, La, La, Sol♯, La: cada nota es tercera de un acorde y séptima del siguiente, o al revés.' },
    { t: 'p', h: 'Las voces superiores se turnan por parejas: mientras dos esperan, las otras dos bajan. El oído sigue dos líneas descendentes que se van cruzando las disonancias.' },
    { t: 'nota', tipo: 'clave', h: '<p>En estado fundamental y a cuatro voces, los acordes <strong>alternan</strong>: uno completo y otro sin quinta, con la fundamental duplicada. Si todos fueran completos, aparecerían quintas paralelas.</p>' },
    { t: 'p', h: 'En el ejemplo anterior, {iv7}, {III7} y {iiø7} están completos; {VII7}, {VI7} y {V7} no tienen quinta.' },
    { t: 'pregunta', q: {
      enunciado: 'En una secuencia de quintas descendentes en Sol menor, ¿qué acorde de séptima sigue a {III7} (Si♭, Re, Fa, La)?',
      opciones: ['Mi♭, Sol, Si♭, Re', 'Do, Mi♭, Sol, Si♭', 'Fa, La, Do, Mi♭', 'La, Do, Mi♭, Sol'],
      correcta: 'Mi♭, Sol, Si♭, Re',
      explicacion: 'Una quinta por debajo de Si♭ está Mi♭, el 6.º grado: {VI7}. Comprueba el mecanismo: la tercera de {III7} (Re) se queda y es la séptima del nuevo acorde.',
    } },

    { t: 'h2', h: 'Con inversiones' },
    { t: 'p', h: 'El bajo a saltos de cuarta y quinta suena sólido, pero también pesado. Al invertir los acordes, el bajo pasa a moverse por grados o a repetir nota, y además desaparece el problema de las quintas: todos los acordes van completos. Hay dos parejas habituales.' },
    { t: 'lista', items: [
      '<strong>Séptima y cuarta y tercera</strong>: {iv7} y {VII43}. El bajo se queda en la nota común y baja después un grado.',
      '<strong>Quinta y sexta, y segunda</strong>: {VII65} y {III42}. Ahora es el bajo el que prepara la séptima y la resuelve.',
    ] },
    { t: 'ejemplo', tono: 'Dm', prog: 'i iv7 | VII43 III7 | VI43 iiø7 | V43 i', pie: 'Estado fundamental y segunda inversión. Desde {iv7}, el bajo baja por grados, con cada nota repetida: Sol, Fa, Mi.' },
    { t: 'ejemplo', tono: 'Em', prog: 'i iv42 | VII65 III42 | VI65 iiø42 | V65 i', pie: 'Primera y tercera inversión. El bajo lleva la séptima en cada acorde de segunda y la resuelve en el siguiente.' },

    { t: 'h2', h: 'Alternar tríadas y séptimas' },
    { t: 'p', h: 'No hace falta que todos los acordes lleven séptima. Si se pone solo en el primero o en el segundo de cada modelo, la secuencia respira: tensión y reposo se suceden con regularidad, como una cadena de pequeñas dominantes con sus tónicas.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i iv | VII7 III | VI7 iio | V7 i', pie: 'En estado fundamental, la séptima cae siempre en la primera mitad del compás.' },
    { t: 'ejemplo', tono: 'C', prog: 'I IV65 | viio iii65 | vi ii65 | V I', pie: 'Con las séptimas en primera inversión, el bajo sube un grado hacia cada tríada.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i6 iv42 | VII6 III42 | VI6 iiø42 | V6 i', pie: 'Tríadas en primera inversión y séptimas en tercera: el bajo baja por grados y sostiene una cadena de retardos.' },
    { t: 'tabla', cabecera: ['Pareja', 'Movimiento del bajo'], filas: [
      ['{VII7}, {III}', 'Saltos de cuarta y quinta'],
      ['{iv65}, {VII}', 'Sube un grado y salta'],
      ['{VII6}, {III42}', 'Nota repetida y descenso por grado'],
    ] },

    { t: 'h2', h: 'Otro modelo: tercera abajo, segunda arriba' },
    { t: 'p', h: 'Hay secuencias con otro esqueleto. En esta, la fundamental baja una tercera y sube una segunda, de modo que el modelo entero desciende un grado cada vez. Tres voces esperan mientras el bajo se mueve solo, y ese movimiento basta para crear la séptima.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i VI7 | VII v7 | VI iv7 | V i', pie: 'En la segunda mitad de cada uno de los tres primeros compases solo se ha movido el bajo. Aquí la dominante menor ({v7}) es un acorde de paso dentro del modelo.' },

    { t: 'h2', h: 'Qué ocurre con las funciones' },
    { t: 'p', h: 'Dentro de una secuencia manda el modelo. Por eso se toleran cosas que fuera de ella llamarían la atención: {viio} va a {iii} sin que nadie eche de menos la tónica, y una tríada disminuida puede sonar en estado fundamental. Las funciones vuelven a pesar al llegar a {ii}, {V} y {I}, que suelen ser el final de la cadena y a la vez la cadencia.' },
    { t: 'nota', tipo: 'truco', h: '<p>Para armonizar una melodía con esta secuencia busca un descenso por grados en notas largas: cada nota recibe dos acordes, primero como tercera y luego como séptima. Solo hay que cuidar que la primera séptima esté preparada.</p>' },
    { t: 'nota', tipo: 'ejemplo', h: '<p>La <em>Passacaglia</em> de la Suite en Sol menor HWV 432 de Händel gira sobre esta cadena de quintas. La misma sucesión, con todos los acordes de séptima, abre la canción <em>Fly Me to the Moon</em>, de Bart Howard.</p>' },
    { t: 'practica', gen: 'cifrar', nivel: 'septimas', n: 5, titulo: 'Cifra acordes de séptima' },
    { t: 'nota', tipo: 'resumen', h: '<p>En la secuencia de quintas descendentes, la tercera de cada acorde prepara la séptima del siguiente. En estado fundamental se alternan acordes completos y sin quinta; con inversiones ({iv7} y {VII43}, {VII65} y {III42}) todos van completos y el bajo camina por grados. También se pueden alternar tríadas y séptimas.</p>' },
  ],
  practica: [
    { gen: 'cifrar', nivel: 'septimas' },
    { gen: 'progresiones-oido', nivel: 'menor' },
    { gen: 'progresiones-oido', nivel: 'mayor' },
    { gen: 'septimas', nivel: 'oir' },
  ],
}
