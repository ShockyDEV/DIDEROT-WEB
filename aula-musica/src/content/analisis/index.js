// Piezas para analizar, de menor a mayor dificultad.
const archivos = import.meta.glob('./[0-9]*.js', { eager: true })

export const PIEZAS = Object.keys(archivos).sort().map((ruta) => archivos[ruta].default)
export const pieza = (id) => PIEZAS.find((p) => p.id === id)
export const NIVELES = { 1: 'Inicial', 2: 'Medio', 3: 'Avanzado' }
