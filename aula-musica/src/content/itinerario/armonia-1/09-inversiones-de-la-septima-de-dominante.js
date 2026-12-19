export default {
  id: 'inversiones-de-la-septima-de-dominante',
  titulo: 'Las inversiones de la séptima de dominante',
  resumen: 'V65, V43 y V42: qué nota lleva el bajo en cada una, adónde va después y cómo usarlas para que la línea grave camine por grados.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Un acorde de cuatro notas admite tres inversiones, una por cada nota que puede ocupar el bajo aparte de la fundamental. En la séptima de dominante son muy útiles: conservan toda la tensión del {V7} y, a cambio de perder el salto rotundo del bajo, dan líneas graves suaves y con dirección clara.' },
    { t: 'acordes', tono: 'C', acordes: ['V7', 'V65', 'V43', 'V42'], pie: 'Los cuatro estados del mismo acorde en Do mayor. En el bajo, por orden: Sol, Si, Re y Fa.' },
    { t: 'p', h: 'Las cifras dicen a qué distancia del bajo están la fundamental y la séptima, que son las dos notas que forman una segunda al invertir el acorde. En {V65}, la fundamental queda a una sexta y la séptima a una quinta. En {V43}, a una cuarta y a una tercera. En {V42}, la séptima está en el bajo y la fundamental a una segunda; el 4 señala la sensible.' },

    { t: 'h2', h: 'El bajo decide' },
    { t: 'p', h: 'Las reglas de resolución no cambian: la sensible sube y la séptima baja, estén donde estén. Lo que cambia es que ahora le pueden tocar al bajo, y entonces es él quien queda obligado.' },
    { t: 'tabla', cabecera: ['Cifrado', 'El bajo lleva', 'El bajo hace', 'Resuelve en'], filas: [
      ['{V65}', 'la sensible', 'sube un semitono', '{I}'],
      ['{V43}', 'el 2.º grado', 'baja o sube un grado', '{I} o {I6}'],
      ['{V42}', 'la séptima (4.º grado)', 'baja un grado', '{I6}, siempre'],
    ] },
    { t: 'nota', tipo: 'clave', h: '<p>A diferencia del {V7}, las inversiones van <strong>siempre completas</strong>: las cuatro notas, una en cada voz. No cuesta nada, porque la fundamental, que ya no está en el bajo, se queda quieta en una voz superior como nota común con la tónica, y el {I} sale completo por sí solo.</p>' },

    { t: 'h3', h: 'V65: la sensible en el bajo' },
    { t: 'p', h: 'Es la inversión más tensa. El bajo está a un semitono de la tónica y cae hacia arriba sobre ella. Sirve para ir y volver del {I}, como el {V6}, pero con más fuerza.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V65 | I', pie: 'El bajo hace Do, Si, Do. La séptima está en el tenor: Mi, Fa, Mi. El contralto no se mueve.' },

    { t: 'h3', h: 'V43: un acorde de paso' },
    { t: 'p', h: 'Con el segundo grado en el bajo, es el puente natural entre {I} e {I6}. Ya conocías dos acordes para ese trabajo, {V64} y {viio6}. El {V43} reúne las notas de los dos: es la versión más completa del mismo gesto.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V43 | I6', pie: 'El bajo sube Do, Re, Mi. El soprano toca la séptima, Fa, y vuelve a bajar a Mi.' },
    { t: 'nota', tipo: 'truco', h: '<p>Hay aquí una licencia clásica. Cuando el bajo de {V43} <strong>sube</strong> a {I6}, la séptima puede subir con él, en terceras o décimas paralelas: Re–Fa pasa a Mi–Sol. El oído la acepta porque el bajo ya ofrece el Mi que se esperaba. En cualquier otro caso, la séptima baja.</p>' },

    { t: 'h3', h: 'V42: la séptima en el bajo' },
    { t: 'p', h: 'Es la más estricta: el bajo tiene que bajar por grado, y la nota a la que llega es la tercera de la tónica. Por eso {V42} va a {I6} y no puede ir a {I} en estado fundamental. A menudo se llega a él desde la tríada {V}, con el bajo descendiendo de la fundamental a la séptima.' },
    { t: 'ejemplo', tono: 'C', prog: 'I V V42 | I6', pie: 'El bajo baja Sol, Fa, Mi. Entre {V} y {V42} las tres voces superiores no se mueven: basta un paso del bajo para crear la tensión.' },
    { t: 'pregunta', q: {
      enunciado: 'En Fa mayor, un acorde {V42} tiene Si♭ en el bajo. ¿Cuál es el acorde siguiente y qué nota lleva el bajo?',
      opciones: ['{I6}, con La en el bajo', '{I}, con Fa en el bajo', '{I64}, con Do en el bajo', '{IV}, con Si♭ en el bajo'],
      correcta: '{I6}, con La en el bajo',
      explicacion: 'Si♭ es la séptima del acorde Do, Mi, Sol, Si♭, y tiene que bajar por grado a La. La es la tercera de la tónica, así que el acorde es {I6}.',
    } },
    { t: 'practica', gen: 'resoluciones', nivel: 'dominante', n: 4, titulo: 'Elige la resolución correcta' },

    { t: 'h2', h: 'Dónde ponerlas' },
    { t: 'p', h: 'Una dominante invertida no cierra con la misma autoridad. Si la cadencia final es {V65}–{I}, es una auténtica imperfecta, aunque el soprano acabe en la tónica. De ahí un reparto que funciona casi siempre: las inversiones, en el interior de la frase, para alargar la tónica y mover el bajo; el {V7} en estado fundamental, al final.' },
    { t: 'ejemplo', tono: 'G', prog: 'I V65 | I V43 | I6 IV | V7 I', final: 'R', pie: 'Los dos primeros compases y medio son, en el fondo, una larga tónica adornada. El bajo rodea el Sol y luego sube por grados hasta Re: Sol, Fa♯, Sol, La, Si, Do, Re.' },
    { t: 'ejemplo', tono: 'F', prog: 'I IV | V42 I6 | ii6 V7 | I', final: 'R', pie: 'El Si♭ del {IV} se mantiene en el bajo y se convierte en la séptima del {V42}: está preparada y resuelve en La. Después, {V7} en estado fundamental para la cadencia.' },
    { t: 'p', h: 'Fíjate en que, en las dos frases, cada dominante invertida tiene detrás una tónica. Son como pasos intermedios que dan movimiento sin alterar el plan general: el oído sigue entendiendo una tónica que dura, y guarda la sensación de final para el último {V7}.' },
    { t: 'nota', tipo: 'resumen', h: '<p>{V65} lleva la sensible en el bajo y sube a {I}. {V43} lleva el segundo grado y va a {I} o a {I6}. {V42} lleva la séptima y baja siempre a {I6}. Las tres van completas, se usan en el interior de la frase y dejan al {V7} en estado fundamental la tarea de cerrar.</p>' },
  ],
  practica: [
    { gen: 'resoluciones', nivel: 'dominante' },
    { gen: 'cifrar', nivel: 'septimas' },
    { gen: 'errores', nivel: 'todas' },
  ],
}
