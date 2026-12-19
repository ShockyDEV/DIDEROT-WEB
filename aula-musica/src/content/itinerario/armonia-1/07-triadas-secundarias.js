export default {
  id: 'triadas-secundarias',
  titulo: 'Las tríadas secundarias: ii, vi y iii',
  resumen: 'Cómo las tres tríadas menores del modo mayor sustituyen a las principales, en qué orden se encadenan las funciones y por qué unas progresiones empujan más que otras.',
  minutos: 30,
  bloques: [
    { t: 'p', h: 'Tónica, subdominante y dominante no son tres acordes: son tres <span class="termino">funciones</span>, tres papeles que puede hacer más de un acorde. El {I}, el {IV} y el {V} son los titulares. Las tríadas secundarias, {ii}, {iii} y {vi}, son menores en el modo mayor y entran en su lugar cuando se quiere otro color sin cambiar el rumbo de la frase.' },
    { t: 'acordes', tono: 'C', acordes: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'viio'], pie: 'Las siete tríadas de Do mayor: tres mayores, tres menores y una disminuida.' },

    { t: 'h2', h: 'Sustituir sin perder la función' },
    { t: 'p', h: 'Dos acordes cuyas fundamentales están a distancia de tercera comparten dos notas de tres. Cuanto más se parecen, mejor puede uno ocupar el sitio del otro:' },
    { t: 'tabla', cabecera: ['Función', 'Titular', 'Sustituto', 'Qué comparten en Do mayor'], filas: [
      ['Tónica', '{I}', '{vi}', 'Do y Mi'],
      ['Subdominante', '{IV}', '{ii}', 'Fa y La'],
      ['Dominante', '{V}', '{viio6}', 'Si y Re'],
    ], pie: 'El {iii} no aparece porque está a medio camino: comparte dos notas con {I} (Mi y Sol) y dos con {V} (Sol y Si).' },

    { t: 'h3', h: 'El ii, la subdominante más usada' },
    { t: 'p', h: 'Delante de la dominante, el {ii} funciona incluso mejor que el {IV}: tiene una nota común con el {V} y el bajo hace el mismo salto de cuarta que en {V}–{I}. Se escribe mucho en primera inversión, {ii6}, porque entonces el bajo lleva el cuarto grado, igual que el {IV}, y sube por grado a la dominante.' },
    { t: 'ejemplo', tono: 'C', prog: 'I ii6 | V I', final: 'R', pie: 'La misma línea de bajo que en {I}–{IV}–{V}–{I}. La diferencia con el {IV} es una sola nota, el Re en lugar del Do, que dibuja en el soprano la vuelta Re, Si, Do.' },
    { t: 'nota', tipo: 'truco', h: '<p>En {ii6} puedes duplicar la tercera, que está en el bajo, sin remordimientos: es el cuarto grado, una nota firme de la tonalidad, y los acordes menores toleran mejor esa duplicación.</p>' },

    { t: 'h3', h: 'El vi, una tónica en sombra' },
    { t: 'p', h: 'Ya lo conoces por la cadencia rota. Dentro de la frase suele ir detrás del {I}: prolonga el reposo con un color más oscuro y deja el bajo en buena posición para seguir hacia la subdominante.' },
    { t: 'ejemplo', tono: 'G', prog: 'I vi | IV V | I', final: 'R', pie: 'El bajo baja por terceras (Sol, Mi, Do) y en cada paso cambia una sola nota del acorde. El soprano puede quedarse quieto en Sol mientras la armonía se mueve debajo.' },

    { t: 'h3', h: 'El iii, el menos frecuente' },
    { t: 'p', h: 'Como su función es ambigua, aparece poco. Tiene, eso sí, una especialidad: armonizar el séptimo grado cuando la melodía <strong>baja</strong> de la tónica. En un {V}, esa nota es la sensible y pide subir; en un {iii} es la quinta del acorde y puede descender con naturalidad.' },
    { t: 'ejemplo', tono: 'C', prog: 'I iii | IV I', soprano: 'C5 B4 A4 G4', pie: 'El soprano desciende Do, Si, La, Sol. El Si no resuelve en Do porque aquí no es nota de dominante.' },

    { t: 'h2', h: 'El orden de las funciones' },
    { t: 'p', h: 'Una frase tonal es un viaje de ida y vuelta: se sale del reposo, se toma distancia, se crea tensión y se regresa. De ahí el orden habitual: <strong>tónica, subdominante, dominante, tónica</strong>.' },
    { t: 'lista', items: [
      'Desde la <strong>tónica</strong> se puede ir a cualquier parte.',
      'La <strong>subdominante</strong> lleva a la dominante o vuelve a la tónica, como en la cadencia plagal.',
      'La <strong>dominante</strong> lleva a la tónica: al {I} o, si se quiere sorpresa, al {vi}. No retrocede a la subdominante.',
      'Dentro de una misma función, el titular va primero y el sustituto después: {I}–{vi}, {IV}–{ii}. Al revés, la música pierde fuerza.',
    ] },
    { t: 'pregunta', q: {
      enunciado: 'En Si♭ mayor quieres sustituir el {IV} por otro acorde con la misma función. ¿Cuál eliges?',
      opciones: ['{ii}: Do, Mi♭, Sol', '{iii}: Re, Fa, La', '{V}: Fa, La, Do', '{vi}: Sol, Si♭, Re'],
      correcta: '{ii}: Do, Mi♭, Sol',
      explicacion: 'El {IV} de Si♭ mayor es Mi♭, Sol, Si♭. El {ii} comparte con él Mi♭ y Sol, contiene el cuarto grado y prepara igual de bien la dominante.',
    } },
    { t: 'practica', gen: 'funciones', nivel: 'unico', n: 5, titulo: 'Di la función de cada acorde' },

    { t: 'h2', h: 'Progresiones fuertes y débiles' },
    { t: 'p', h: 'Aparte de la función, importa cómo se mueven las <strong>fundamentales</strong>, estén o no en el bajo. Una progresión es fuerte cuando la fundamental del segundo acorde es una nota nueva, y débil cuando ya sonaba en el primero: entonces nada acaba de llegar.' },
    { t: 'tabla', cabecera: ['La fundamental…', 'Ejemplos', 'Efecto'], filas: [
      ['sube una cuarta (o baja una quinta)', '{V}–{I}, {ii}–{V}, {vi}–{ii}', 'Fuerte: es el motor de la tonalidad'],
      ['baja una tercera', '{I}–{vi}, {vi}–{IV}, {IV}–{ii}', 'Fuerte, aunque suave'],
      ['se mueve de segunda', '{IV}–{V}, {V}–{vi}', 'Fuerte: no hay notas comunes, cambia todo'],
      ['sube una tercera', '{vi}–{I}, {I}–{iii}', 'Débil: la nueva fundamental era la tercera'],
      ['sube una quinta (o baja una cuarta)', '{I}–{V}, {IV}–{I}', 'Débil: la nueva fundamental era la quinta'],
    ] },
    { t: 'p', h: 'Débil no significa incorrecta. {I}–{V} está en todas partes, porque la función de dominante compensa de sobra. Lo que conviene evitar son varias progresiones débiles seguidas: la frase se queda sin impulso.' },
    { t: 'ejemplo', tono: 'D', prog: 'I iii | vi ii | V I', final: 'R', pie: 'Desde el {iii}, cada fundamental sube una cuarta: Fa♯, Si, Mi, La, Re. Cuatro progresiones fuertes seguidas que tiran de la frase hasta la cadencia.' },
    { t: 'nota', tipo: 'resumen', h: '<p>El {vi} sustituye al {I} y el {ii} al {IV}; el {iii} es ambiguo y se reserva para casos concretos. Las funciones siguen el orden tónica, subdominante, dominante, tónica. El movimiento de fundamentales más fuerte es el de cuarta ascendente, y el bajo puede suavizarlo con inversiones.</p>' },
  ],
  practica: [
    { gen: 'funciones', nivel: 'unico' },
    { gen: 'cifrar', nivel: 'mayor' },
    { gen: 'progresiones-oido', nivel: 'mayor' },
  ],
}
