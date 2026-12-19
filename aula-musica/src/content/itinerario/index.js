// El itinerario: cuatro cursos encadenados, de la primera nota a los acordes
// cromáticos. Cada lección es un archivo de su carpeta; el número con el que
// empieza el nombre del archivo decide el orden.
const archivos = import.meta.glob('./*/*.js', { eager: true })

export const CURSOS = [
  {
    id: 'lenguaje', area: 'lenguaje', titulo: 'Lenguaje musical', nivel: 'Desde cero',
    resumen: 'Leer y escribir música: notas, figuras, compases, escalas, intervalos y los primeros acordes. No hace falta saber nada antes.',
  },
  {
    id: 'armonia-1', area: 'armonia', titulo: 'Armonía I', nivel: 'Nivel medio',
    resumen: 'La escritura a cuatro voces: enlaces, cadencias, inversiones, la séptima de dominante y las notas de adorno.',
  },
  {
    id: 'armonia-2', area: 'armonia', titulo: 'Armonía II', nivel: 'Nivel avanzado',
    resumen: 'Séptimas de sensible y diatónicas, secuencias, dominantes secundarias, modulación, intercambio modal y acordes cromáticos.',
  },
  {
    id: 'formas', area: 'analisis', titulo: 'Frase, forma y análisis', nivel: 'Nivel medio y avanzado',
    resumen: 'Cómo se construye una melodía y cómo se agrupan las frases: motivo, período, sentence y las formas que nacen de ellos.',
  },
]

for (const curso of CURSOS) {
  curso.lecciones = Object.keys(archivos)
    .filter((ruta) => ruta.startsWith(`./${curso.id}/`))
    .sort()
    .map((ruta) => ({ ...archivos[ruta].default, curso: curso.id }))
}

export const LECCIONES = CURSOS.flatMap((c) => c.lecciones)
export const leccion = (id) => LECCIONES.find((l) => l.id === id)
export const cursoDe = (id) => CURSOS.find((c) => c.lecciones.some((l) => l.id === id))

/** La lección anterior y la siguiente dentro de todo el itinerario. */
export function vecinasDe(id) {
  const i = LECCIONES.findIndex((l) => l.id === id)
  return { anterior: LECCIONES[i - 1] ?? null, siguiente: LECCIONES[i + 1] ?? null }
}
