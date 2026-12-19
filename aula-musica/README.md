# Aula de música

Recurso educativo del grupo de investigación DIDEROT (Universidad de Salamanca): lenguaje musical, armonía, análisis e historia de la música, con partituras que suenan y ejercicios que se generan y se corrigen solos.

Nace de dos aplicaciones anteriores de Javier F. Merchán Sánchez-Jara: el curso cero de música y Music Teachers Trainer.

## Qué tiene

| Sección | Contenido |
|---|---|
| Itinerario | Cuatro cursos encadenados: Lenguaje musical, Armonía I, Armonía II, y Frase, forma y análisis |
| Práctica | Ejercicios autogenerados por niveles: lectura, oído, escritura en el pentagrama, cifrado, cadencias, errores de conducción de voces, dominantes secundarias, modulación, acordes cromáticos |
| Análisis | Piezas con los acordes, las cadencias y las frases en blanco, pistas graduales y comentario final |
| Historia | Diez capítulos con contexto, rasgos, compositores, música en España, qué escuchar y preguntas de repaso |
| Cuaderno | Hojas de ejercicios imprimibles, distintas cada vez, con soluciones aparte |
| Glosario y Mi progreso | Términos enlazados con las lecciones; todo lo hecho se guarda solo en el navegador |

El **diagnóstico** (25 preguntas, plan personal e informe) está programado pero apagado: se unirá más adelante. Se enciende con `DIAGNOSTICO` en `vite.config.mjs`; mientras esté en `false` no hay página ni enlaces, y no viaja en los archivos publicados.

## Cómo se trabaja

```
npm install
npm run dev        # http://localhost:8091
npm test           # motor musical, ejercicios y contenido
npm run build      # la compila para la web de DIDEROT (../public/recursos/aula-de-musica)
npm run build:suelta  # copia independiente en dist/, para cualquier otro servidor
```

Hace falta Node 22 o superior.

- `src/music/`: el motor musical. Alturas con ortografía, tonalidades, acordes a partir de su cifrado, realización y corrección a cuatro voces, notación y sonido. No depende de Vue.
- `src/exercises/`: los generadores de ejercicios.
- `src/content/`: lecciones, piezas, historia y glosario. Son datos: se explica cómo escribirlos en [CONTENIDO.md](CONTENIDO.md).
- `src/components/` y `src/views/`: la interfaz.
- `scripts/ver.mjs`: realiza una progresión en la terminal (`node scripts/ver.mjs Am "i iiø65 | V7 i"`).
- `scripts/estilos-sueltos.mjs`: avisa de estilos que una vista usa y solo existen en otra.

Las pruebas revisan también el contenido: que cada ejemplo se pueda escribir sin faltas de conducción, que cada cifrado de las piezas coincida con las notas que suenan y que cada compás dure lo que debe.

## Cómo se publica

Vive en la web de DIDEROT, en `diderot.usal.es/recursos/aula-de-musica`, y se publica con ella: la imagen de Docker la compila en su propia etapa. La presenta la página `/recursos`.

Es una web estática con navegación por `#`. `npm run build:suelta` genera en `dist/` una copia con rutas relativas que funciona en la raíz de un dominio o dentro de cualquier carpeta, sin configurar nada.

Cumple la política de seguridad de la web de DIDEROT: no carga nada de otros servidores (tipografías, sonido y notación van incluidos).

Comparte con la web de DIDEROT la preferencia de tema claro u oscuro (clave `diderot-theme` del navegador) cuando las dos están en el mismo dominio.

## Créditos

Contenidos e interfaz: grupo DIDEROT. Bibliografía en la página «Créditos y fuentes». Programas: Vue y abcjs (MIT), iconos de Lucide (ISC), tipografías Instrument Sans e Instrument Serif (OFL).
