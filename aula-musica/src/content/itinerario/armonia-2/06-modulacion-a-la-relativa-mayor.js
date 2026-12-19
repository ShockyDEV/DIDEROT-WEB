export default {
  id: 'modulacion-a-la-relativa-mayor',
  titulo: 'Modular a la relativa mayor',
  resumen: 'En el modo menor, el destino más cercano es la relativa mayor. Qué acordes sirven de puente, cómo se nota el cambio y cómo se regresa sin brusquedad.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Una tonalidad menor y su <span class="termino">relativa mayor</span> tienen la misma armadura. La menor y Do mayor comparten las siete notas de la escala, y solo cambia cuál de ellas manda. Por eso el modo menor se desliza hacia su relativa casi sin querer, y a veces lo difícil no es llegar a ella, sino evitarla.' },
    { t: 'p', h: 'La nota decisiva es el 7.º grado. Mientras aparece elevado (Sol♯ en La menor), es la sensible y señala a la tónica menor. Cuando se queda natural (Sol), deja de empujar hacia La y pasa a ser la dominante de Do.' },
    { t: 'nota', tipo: 'clave', h: '<p>Para ir a la relativa mayor no hace falta introducir ninguna alteración: basta con <strong>retirar la sensible</strong>. Por eso aquí no tiene sentido hablar de modulación cromática. Todos los caminos habituales son diatónicos.</p>' },

    { t: 'h2', h: 'Los acordes pivote' },
    { t: 'p', h: 'Sirven todos los acordes que no contienen la sensible del modo menor. Solo quedan fuera {V} y {viio}.' },
    { t: 'tabla', cabecera: ['Acorde', 'En La menor', 'En Do mayor', 'Función al llegar'], filas: [
      ['Re menor', '{iv}', '{ii}', 'Subdominante'],
      ['Fa mayor', '{VI}', '{IV}', 'Subdominante'],
      ['La menor', '{i}', '{vi}', 'Tónica débil'],
      ['Sol mayor', '{VII}', '{V}', 'Dominante'],
      ['Si disminuido', '{iio6}', '{viio6}', 'Dominante'],
    ] },

    { t: 'h3', h: '{iv} se convierte en {ii}' },
    { t: 'p', h: 'Es la opción más equilibrada: un acorde que preparaba una dominante prepara ahora otra. En primera inversión, el bajo queda a un paso de la nueva dominante y se puede detener en una cuarta y sexta cadencial, que confirma el destino.' },
    { t: 'ejemplo', tono: 'Dm', prog: 'i V7 | i iv6=[F]ii6 | I64 V7 | I', final: 'R', pie: 'De Re menor a Fa mayor. El Do♯ del primer compás ya no vuelve: en el {V7} de Fa suena Do natural.' },

    { t: 'h3', h: '{VI} se convierte en {IV}' },
    { t: 'p', h: 'El pivote llega como una cadencia rota: se espera la tónica menor y aparece el {VI}. Desde ahí, la nueva dominante está a un solo grado.' },
    { t: 'ejemplo', tono: 'Em', prog: 'i V7 | VI=[G]IV V7 | I', final: 'R', pie: 'De Mi menor a Sol mayor. El bajo sube Si, Do, Re y salta a Sol.' },

    { t: 'h3', h: '{i} se convierte en {vi}' },
    { t: 'p', h: 'La tónica menor se queda, pero pierde su rango. Le conviene una subdominante clara después, para que el oído entienda el nuevo orden.' },
    { t: 'ejemplo', tono: 'Gm', prog: 'i V7 | i=[Bb]vi ii65 | V7 I', final: 'R', pie: 'De Sol menor a Si♭ mayor.' },

    { t: 'h3', h: '{VII} se convierte en {V}' },
    { t: 'p', h: 'El camino más corto. La <span class="termino">subtónica</span> es la dominante de la relativa; con séptima, {VII7} y {V7} son el mismo acorde. Como no hay rodeo, hace falta una cadencia posterior que convenza. Sin ella solo habría una tonicalización del {III}.' },
    { t: 'ejemplo', tono: 'Bm', prog: 'i iv | VII7=[D]V7 I | IV V7 | I', final: 'R', pie: 'De Si menor a Re mayor. El segundo compás podría ser todavía un adorno de Si menor; los dos últimos lo desmienten.' },
    { t: 'pregunta', q: {
      enunciado: 'Vas de Fa♯ menor a La mayor. ¿Cuál de estos acordes de Fa♯ menor no puede ser el pivote?',
      opciones: ['Do♯ mayor', 'Si menor', 'Re mayor', 'Mi mayor'],
      correcta: 'Do♯ mayor',
      explicacion: 'Do♯ mayor es el {V} de Fa♯ menor y contiene su sensible, Mi♯, que no existe en La mayor. Los otros son {iv}, {VI} y {VII}, que pasan a ser {ii}, {IV} y {V}.',
    } },

    { t: 'h2', h: 'El camino de vuelta' },
    { t: 'p', h: 'Desde la dominante, el regreso era inmediato, porque ese acorde ya apuntaba a la tónica. Desde la relativa no ocurre lo mismo: dos tónicas a distancia de tercera no se atraen, y si se tocan una detrás de la otra el cambio parece un descuido.' },
    { t: 'p', h: 'Lo habitual es recuperar la sensible y, antes, pasar por la subdominante. Un modelo completo tiene cinco pasos:' },
    { t: 'lista', ordenada: true, items: [
      'la dominante de la subdominante ({V65/iv} o {viio7/iv}),',
      'la subdominante, {iv},',
      'la dominante de la dominante ({V65/V} o {viio7/V}),',
      'la dominante, {V}, con o sin cuarta y sexta cadencial,',
      'la tónica menor, {i}.',
    ] },
    { t: 'ejemplo', tono: 'G', prog: 'V7 I | [Em]V65/iv iv | viio7/V i64 | V7 i', pie: 'De Sol mayor a Mi menor. El bajo sube por semitonos desde Sol hasta Si: Sol, Sol♯, La, La♯, Si.' },
    { t: 'p', h: 'La versión breve se salta el tercer paso, y todavía funciona:' },
    { t: 'ejemplo', tono: 'C', prog: 'I V7 | I [Am]viio7/iv | iv V7 | i', final: 'R', pie: 'De Do mayor a La menor. Desde el segundo compás, el soprano baja Do, Si♭, La, Sol♯ y vuelve a La.' },
    { t: 'p', h: 'También se puede volver con un pivote, usando los mismos acordes en sentido contrario: {ii} se lee como {iv}, o {vi} como {i}. Es más discreto y menos dramático.' },

    { t: 'h2', h: 'Su lugar en la forma' },
    { t: 'p', h: 'Lo que la dominante es para el modo mayor, la relativa lo es para el menor: la primera gran escala del viaje. En muchas danzas barrocas en menor la primera parte termina en la relativa mayor, y en las sonatas clásicas en modo menor es la tonalidad habitual del segundo grupo temático. Todo ese tramo, por largo que sea, se oye como una ampliación de la tónica, a la que se regresa al final.' },
    { t: 'ejemplo', tono: 'Am', prog: 'i iv=[C]ii | V7 I | [Am]V65/iv iv | viio7/V V | i', pie: 'La ida y la vuelta en miniatura: La menor, Do mayor, La menor.' },
    { t: 'nota', tipo: 'truco', h: '<p>En una melodía en modo menor, busca los giros en los que el 7.º grado aparece sin elevar y no baja al 6.º. Si además la frase reposa en el 3.er grado, lo más probable es que pida una cadencia en la relativa mayor.</p>' },
    { t: 'practica', gen: 'tonos-vecinos', nivel: 'pivote', n: 5, titulo: 'Lee el acorde pivote' },
    { t: 'nota', tipo: 'resumen', h: '<p>Para ir a la relativa mayor se retira la sensible y se entra por {iv}, {VI}, {i} o {VII}, que pasan a ser {ii}, {IV}, {vi} y {V}. Una cadencia confirma la llegada. La vuelta necesita más trabajo: dominante de la subdominante, subdominante, dominante y tónica.</p>' },
  ],
  practica: [
    { gen: 'tonos-vecinos', nivel: 'pivote' },
    { gen: 'tonos-vecinos', nivel: 'vecinas' },
    { gen: 'progresiones-oido', nivel: 'menor' },
    { gen: 'dominantes-secundarias', nivel: 'notas' },
  ],
}
