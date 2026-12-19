export default {
  id: 'sextas-aumentadas',
  titulo: 'Los acordes de sexta aumentada',
  resumen: 'Dos voces que se abren por semitonos hasta la octava de la dominante. La italiana, la francesa, la alemana y la suiza: qué las distingue, cómo se preparan y cómo se resuelven.',
  minutos: 35,
  bloques: [
    { t: 'p', h: 'Hay un modo infalible de señalar una nota: acercarse a ella por semitono desde los dos lados a la vez. Los <span class="termino">acordes de sexta aumentada</span> hacen eso con la dominante. En el bajo ponen el 6.º grado rebajado, que baja; en otra voz, el 4.º grado elevado, que sube. Entre ambos hay una sexta aumentada, y al resolver se abren hasta la octava.' },
    { t: 'notas', notas: '[F3 D#4] [E3 E4]', clave: 'fa', dur: 2, etiquetas: ['6.ª aum.', '8.ª justa'], pie: 'En La menor: Fa baja a Mi y Re♯ sube a Mi. Este movimiento es el esqueleto de toda la familia.' },
    { t: 'nota', tipo: 'clave', h: '<p>Su función es de <strong>subdominante</strong>: intensifican la llegada a {V} o a la cuarta y sexta cadencial. Las dos notas que forman la sexta aumentada tienen resolución obligada y nunca se duplican.</p>' },
    { t: 'p', h: 'El origen está en un giro muy antiguo: {iv6} que baja a {V}. Si en ese enlace la voz que lleva el 4.º grado sube un semitono antes de llegar a la dominante, aparece la sexta aumentada. Por eso la mejor preparación es precisamente {iv6}. Nacieron en el modo menor, pero también se usan en el mayor, con el 6.º grado rebajado como nota prestada.' },

    { t: 'h2', h: 'Los miembros de la familia' },
    { t: 'p', h: 'Todos comparten tres notas: el 6.º grado rebajado, la tónica y el 4.º elevado. Se distinguen por la cuarta nota.' },
    { t: 'tabla', cabecera: ['Acorde', 'Se cifra', 'Nota añadida', 'Con La como tónica'], filas: [
      ['Italiana', '{It+6}', 'ninguna: se duplica la tónica', 'Fa, La, Re♯'],
      ['Francesa', '{Fr+6}', 'el 2.º grado', 'Fa, La, Si, Re♯'],
      ['Alemana', '{Al+6}', 'el 3.er grado menor', 'Fa, La, Do, Re♯'],
      ['Suiza', '{Su+6}', 'el 2.º grado elevado', 'Fa, La, Si♯, Re♯'],
    ] },
    { t: 'acordes', tono: 'Am', acordes: ['It+6', 'Fr+6', 'Al+6'], pie: 'Las tres principales en La menor. El marco, Fa y Re♯, no cambia.' },

    { t: 'h2', h: 'La italiana' },
    { t: 'p', h: 'Es la más sencilla y la más ligera. Como solo tiene tres notas, a cuatro voces se duplica la tónica. En la resolución, una de las dos tónicas baja a la sensible y la otra sube al 2.º grado.' },
    { t: 'ejemplo', tono: 'Dm', prog: 'i iv6 | It+6 V | i', pie: 'En Re menor, el contralto sube Sol, Sol♯, La mientras el bajo baja de Si♭ a La. El soprano y el tenor se reparten las dos tónicas.' },
    { t: 'p', h: 'En modo mayor se puede preparar con {IV6}. Entonces son dos las voces que se mueven por semitonos, una hacia abajo y otra hacia arriba.' },
    { t: 'ejemplo', tono: 'C', prog: 'I IV6 | It+6 V | I', pie: 'En el bajo, La, La♭, Sol. En el contralto, Fa, Fa♯, Sol.' },

    { t: 'h2', h: 'La francesa' },
    { t: 'p', h: 'El 2.º grado que la distingue es también la quinta de la dominante, así que se queda quieto al resolver y suaviza el enlace. A cambio, el acorde contiene dos tritonos, y tiene un color más inestable y exótico.' },
    { t: 'ejemplo', tono: 'Gm', prog: 'i iv6 | Fr+6 V | i', pie: 'En Sol menor, el soprano sostiene La durante {Fr+6} y {V}; el tenor sube Do, Do♯, Re.' },

    { t: 'h2', h: 'La alemana' },
    { t: 'p', h: 'Es la más llena. Al oído suena igual que una séptima de dominante: Fa, La, Do, Re♯ equivale a Fa, La, Do, Mi♭. Lo que las diferencia es adónde van. Si la nota de arriba sube, es una sexta aumentada; si baja, es una séptima.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Entre el bajo y el 3.er grado hay una quinta justa (Fa–Do). Al bajar las dos voces a {V} aparecen <strong>quintas paralelas</strong> (Fa–Do, Mi–Si). Se las llama «quintas de Mozart», y muchos tratados las toleran fuera de las voces extremas, pero en un ejercicio conviene evitarlas.</p>' },
    { t: 'p', h: 'La solución clásica es retrasar el descenso de esa nota con una <strong>cuarta y sexta cadencial</strong>. El 3.er grado se queda donde está y baja después, cuando el bajo ya ha llegado.' },
    { t: 'ejemplo', tono: 'Cm', prog: 'i iv6 | Al+6 i64 | V7 i', pie: 'En Do menor, el soprano mantiene Mi♭ mientras el bajo baja de La♭ a Sol y el contralto sube de Fa♯ a Sol.' },
    { t: 'p', h: 'La otra salida es que el 3.er grado baje antes que el bajo. La alemana se convierte así en francesa y resuelve sin peligro.' },
    { t: 'ejemplo', tono: 'Em', prog: 'i Al+6 | Fr+6 V | i', pie: 'En Mi menor, solo el soprano cambia de {Al+6} a {Fr+6}: baja de Sol a Fa♯ y se queda allí en la dominante.' },
    { t: 'pregunta', q: {
      enunciado: 'En Re menor, ¿qué notas forman {Al+6}?',
      opciones: ['Si♭, Re, Fa, Sol♯', 'Si♭, Re, Fa, La♭', 'Si♭, Re, Mi, Sol♯', 'Si, Re, Fa, Sol♯'],
      correcta: 'Si♭, Re, Fa, Sol♯',
      explicacion: 'El 6.º grado (Si♭) en el bajo, la tónica (Re), el 3.er grado menor (Fa) y el 4.º elevado (Sol♯). Con La♭ sonaría igual, pero sería una séptima de dominante que va a Mi♭. Con Mi en lugar de Fa es la francesa.',
    } },

    { t: 'h2', h: 'La suiza' },
    { t: 'p', h: 'Suena igual que la alemana, pero se usa en modo mayor. En Do mayor, la alemana tendría Mi♭, que después debe subir a Mi natural. Es más lógico escribir Re♯, que por naturaleza sube. No todos los tratados la reconocen como acorde aparte; muchas partituras escriben Mi♭ y dejan que el intérprete lo entienda.' },
    { t: 'ejemplo', tono: 'F', prog: 'I Su+6 | I64 V7 | I', pie: 'En Fa mayor, el soprano canta La, Sol♯, La. Las otras dos alteraciones, Re♭ en el bajo y Si natural en el tenor, van a Do.' },

    { t: 'nota', tipo: 'historia', h: '<p>Los apellidos nacionales no indican ningún origen demostrado. Se extendieron en los tratados ingleses de hacia 1800, a partir de ideas bastante vagas sobre el gusto de cada país. Se conservan porque son cómodos.</p>' },

    { t: 'h2', h: 'Dónde aparecen' },
    { t: 'p', h: 'En el Clasicismo se reservan para los puntos de articulación: una semicadencia importante, el final de una transición, el momento que anuncia el regreso del tema. En el Romanticismo se usan con más libertad. Para colocar una en una melodía, busca una nota que suba por semitono al 5.º grado, o una tónica que vaya a la sensible o al 2.º grado justo antes de la dominante.' },
    { t: 'practica', gen: 'acordes-cromaticos', nivel: 'unico', n: 5, titulo: 'Distingue las sextas aumentadas' },
    { t: 'nota', tipo: 'resumen', h: '<p>El 6.º grado rebajado baja y el 4.º elevado sube: los dos llegan a la dominante. {It+6} duplica la tónica, {Fr+6} añade el 2.º grado y {Al+6}, el 3.º menor. La alemana pasa por la cuarta y sexta cadencial o por la francesa para evitar las quintas. La mejor preparación es {iv6}.</p>' },
  ],
  practica: [
    { gen: 'acordes-cromaticos', nivel: 'unico' },
    { gen: 'errores', nivel: 'paralelas' },
    { gen: 'dominantes-secundarias', nivel: 'reconocer' },
    { gen: 'cifrar', nivel: 'voces' },
  ],
}
