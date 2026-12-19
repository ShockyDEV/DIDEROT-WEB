// Historia de la música: un archivo por época, en orden cronológico.
const archivos = import.meta.glob('./[0-9]*.js', { eager: true })

export const EPOCAS = Object.keys(archivos).sort().map((ruta) => archivos[ruta].default)
export const epoca = (id) => EPOCAS.find((e) => e.id === id)

/** «s. V a. C.», «1600». */
export const anio = (n) => (n < 0 ? `${-n} a. C.` : String(n))
