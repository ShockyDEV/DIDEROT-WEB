// Comprueba que cada compás de una partitura ABC dura lo que dice su compás.
// El primero puede ser una anacrusa y el último puede completarla.
import abcjs from 'abcjs'

/** ¿Empieza la pieza con un compás incompleto? */
export function tieneAnacrusa(abc) {
  const metro = /^M:\s*(\d+)\/(\d+)/m.exec(abc)
  if (!metro) return false
  let dura = 0
  for (const el of abcjs.parseOnly(abc)[0].lines?.[0]?.staff?.[0]?.voices?.[0] ?? []) {
    if (el.el_type === 'note') dura += el.duration ?? 0
    else if (el.el_type === 'bar' && dura > 0) return dura < Number(metro[1]) / Number(metro[2]) - 1e-6
  }
  return false
}

export function compasesMalMedidos(abc) {
  const tune = abcjs.parseOnly(abc)[0]
  const metro = /^M:\s*(\d+)\/(\d+)/m.exec(abc)
  if (!metro) return []
  const lleno = Number(metro[1]) / Number(metro[2])
  const porVoz = {}
  for (const linea of tune.lines ?? []) {
    (linea.staff ?? []).forEach((pauta, s) => {
      (pauta.voices ?? []).forEach((voz, v) => {
        const clave = `${s}:${v}`
        const lista = (porVoz[clave] ??= [0])
        for (const el of voz) {
          if (el.el_type === 'note') lista[lista.length - 1] += el.duration ?? 0
          else if (el.el_type === 'bar') lista.push(0)
        }
      })
    })
  }
  const malos = []
  for (const [clave, lista] of Object.entries(porVoz)) {
    const compases = lista.filter((d, i) => !(i === lista.length - 1 && d === 0))
    compases.forEach((d, i) => {
      const extremo = i === 0 || i === compases.length - 1
      const bien = extremo ? d <= lleno + 1e-6 : Math.abs(d - lleno) < 1e-6
      if (!bien) malos.push(`voz ${clave}, compás ${i + 1}: dura ${d.toFixed(3)} y debería durar ${lleno.toFixed(3)}`)
    })
  }
  return malos
}
