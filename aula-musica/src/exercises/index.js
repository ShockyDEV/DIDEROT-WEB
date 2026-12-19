// Todos los ejercicios autogenerados, por su identificador.
import * as lenguaje from './lenguaje.js'
import * as armonia from './armonia.js'
import * as oido from './oido.js'

export const GENERADORES = {}
for (const modulo of [lenguaje, armonia, oido]) {
  for (const g of Object.values(modulo)) if (g && g.id && typeof g.crear === 'function') GENERADORES[g.id] = g
}

export const generador = (id) => GENERADORES[id]

/** Los ejercicios agrupados para el catálogo de práctica. */
export const CATALOGO = [
  { id: 'lenguaje', titulo: 'Lenguaje musical', texto: 'Leer, medir y escribir: notas, figuras, tonalidades, intervalos y acordes.', ejercicios: ['leer-notas', 'figuras', 'armaduras', 'grados', 'intervalos', 'escribir-intervalo', 'escalas', 'triadas', 'escribir-triada'] },
  { id: 'oido', titulo: 'Oído', texto: 'Escuchar y reconocer: pulso, ritmos, melodías, intervalos y progresiones.', ejercicios: ['compas-oido', 'ritmos', 'dictado-melodico', 'intervalos-oido', 'progresiones-oido'] },
  { id: 'armonia', titulo: 'Armonía', texto: 'Cifrar, enlazar y corregir a cuatro voces, de las tríadas a los acordes cromáticos.', ejercicios: ['cifrar', 'funciones', 'cadencias', 'errores', 'resoluciones', 'septimas', 'dominantes-secundarias', 'tonos-vecinos', 'acordes-cromaticos'] },
]
