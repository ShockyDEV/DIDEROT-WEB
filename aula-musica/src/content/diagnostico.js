// El diagnóstico: cinco bloques de cinco preguntas, de lo más fácil a lo más
// difícil. Las preguntas las componen los mismos ejercicios de la práctica, de
// modo que quien lo repite no se encuentra las mismas. Las más difíciles pesan más.
export const PESOS = [1, 1, 2, 2, 3]

export const BLOQUES = [
  {
    id: 'lectura', nombre: 'Lectura', corto: 'Lectura', que: 'Notas en clave de sol y de fa',
    preguntas: [['leer-notas', 'sol'], ['leer-notas', 'sol'], ['leer-notas', 'sol-adicionales'], ['leer-notas', 'fa'], ['leer-notas', 'mezcla']],
    lecciones: { inicial: ['sonido-y-notas', 'pentagrama-y-claves'], intermedio: ['pentagrama-y-claves'] },
    practica: [['leer-notas', 'sol'], ['leer-notas', 'fa']],
  },
  {
    id: 'ritmo', nombre: 'Ritmo', corto: 'Ritmo', que: 'Figuras, compás y dictado rítmico', sonido: true,
    preguntas: [['figuras', 'basicas'], ['compas-oido', 'unico'], ['figuras', 'puntillo'], ['ritmos', 'basico'], ['ritmos', 'avanzado']],
    lecciones: { inicial: ['figuras-y-silencios', 'pulso-y-compas'], intermedio: ['pulso-y-compas'] },
    practica: [['figuras', 'basicas'], ['ritmos', 'basico']],
  },
  {
    id: 'oido', nombre: 'Oído', corto: 'Oído', que: 'Melodías, intervalos y acordes escuchados', sonido: true,
    preguntas: [['dictado-melodico', 'grados'], ['intervalos-oido', 'basico'], ['triadas', 'oido'], ['dictado-melodico', 'saltos'], ['progresiones-oido', 'mayor']],
    lecciones: { inicial: ['intervalos', 'triadas'], intermedio: ['triadas', 'cadencias'] },
    practica: [['dictado-melodico', 'grados'], ['intervalos-oido', 'basico'], ['triadas', 'oido']],
  },
  {
    id: 'teoria', nombre: 'Lenguaje musical', corto: 'Lenguaje', que: 'Tonalidades, intervalos y acordes',
    preguntas: [['intervalos', 'numero'], ['grados', 'mayor'], ['armaduras', 'mayores'], ['intervalos', 'especie'], ['triadas', 'especie']],
    lecciones: { inicial: ['alteraciones-tono-y-semitono', 'escala-mayor-y-armaduras', 'intervalos'], intermedio: ['intervalos', 'triadas'] },
    practica: [['intervalos', 'numero'], ['armaduras', 'mayores'], ['triadas', 'especie']],
  },
  {
    id: 'armonia', nombre: 'Armonía', corto: 'Armonía', que: 'Cifrado, cadencias y conducción de voces',
    preguntas: [['cifrar', 'mayor'], ['cadencias', 'ver'], ['cifrar', 'inversiones'], ['dominantes-secundarias', 'notas'], ['errores', 'todas']],
    lecciones: { inicial: ['grados-y-funciones', 'cuatro-voces', 'cadencias'], intermedio: ['septima-de-dominante', 'dominantes-secundarias'] },
    practica: [['cifrar', 'mayor'], ['cadencias', 'ver'], ['errores', 'paralelas']],
  },
]

// No puntúan: ayudan al profesorado a conocer al grupo.
export const SOBRE_TI = [
  { id: 'formacion', enunciado: '¿Qué formación musical tienes, además de la del colegio y el instituto?', opciones: ['Ninguna', 'Algo: clases, coro, banda…', 'Escuela de música o conservatorio'] },
  { id: 'instrumento', enunciado: '¿Tocas algún instrumento?', opciones: ['No', 'Un poco', 'Sí, con soltura'] },
  { id: 'canto', enunciado: '¿Cómo te sientes al cantar delante de otras personas?', opciones: ['Me cuesta mucho', 'Regular', 'Con seguridad'] },
  { id: 'actitud', enunciado: '¿Con qué ánimo empiezas a estudiar música?', opciones: ['Con inseguridad', 'Con normalidad', 'Con confianza y ganas'] },
]

export const nivelDe = (pct) => (pct >= 80 ? { id: 'consolidado', nombre: 'Consolidado', clase: 'bien' } : pct >= 50 ? { id: 'intermedio', nombre: 'Intermedio', clase: 'regular' } : { id: 'inicial', nombre: 'Inicial', clase: 'mal' })
