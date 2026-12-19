// A qué velocidad suenan los ejemplos de acordes. Está en un solo sitio para
// que cadencias, enlaces, corales y ejercicios vayan todos igual de ágiles:
// alrededor de un segundo por acorde. Quien lo quiera más lento tiene el botón
// «Despacio» en cada partitura.

/** Negras por minuto de la escritura a cuatro voces: una blanca dura 0,95 s. */
export const TEMPO_VOCES = 126

/** Segundos por acorde en los ejercicios de oído (cadencias, progresiones). */
export const PASO_ACORDE = 0.65

/**
 * Tempo de una línea sin compás según lo que dura cada nota o acorde escrito:
 * las redondas y blancas de los ejemplos sueltos no tienen valor rítmico, son
 * la manera de escribir «un acorde», y se tocan a un segundo, más o menos.
 */
export const tempoSuelto = (negras) => (negras >= 4 ? 230 : negras >= 2 ? 130 : 80)
