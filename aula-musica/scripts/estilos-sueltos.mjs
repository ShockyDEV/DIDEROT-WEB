// Avisa de clases que una vista usa pero que solo están definidas en el
// estilo de otra vista (las vistas se cargan por separado: no se verían).
import { readFileSync, readdirSync } from 'node:fs'
const leer = (d) => readdirSync(d).filter((f) => f.endsWith('.vue')).map((f) => [f, readFileSync(d + '/' + f, 'utf8')])
const clasesCss = (s) => new Set([...s.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map((m) => m[1]))
const estilo = (s) => [...s.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n')
const comunes = clasesCss(readFileSync('src/styles/main.css', 'utf8') + estilo(readFileSync('src/App.vue', 'utf8')))
const comp = Object.fromEntries(leer('src/components').map(([f, s]) => [f, clasesCss(estilo(s))]))
const vistas = leer('src/views')
const propias = Object.fromEntries(vistas.map(([f, s]) => [f, clasesCss(estilo(s))]))
let mal = 0
for (const [f, s] of vistas) {
  const plantilla = s.slice(s.indexOf('<template>'), s.lastIndexOf('</template>'))
  const usadas = new Set([...plantilla.matchAll(/(?<![:\w-])class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)))
  const imp = [...s.matchAll(/components\/(\w+\.vue)/g)].map((m) => m[1])
  for (const c of usadas) {
    if (comunes.has(c) || propias[f].has(c) || imp.some((i) => comp[i]?.has(c))) continue
    const donde = Object.entries(propias).filter(([g, set]) => g !== f && set.has(c)).map(([g]) => g)
    if (donde.length) { mal++; console.log(`${f}: .${c} solo está en ${donde.join(', ')}`) }
  }
}
console.log(mal ? `${mal} clases sueltas` : 'Ninguna clase suelta.')
