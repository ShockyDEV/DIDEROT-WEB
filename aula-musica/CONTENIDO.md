# Cómo se escribe el contenido

La web es un proyecto Vue en esta carpeta. El contenido son **datos** (archivos `.js` que exportan un objeto): no hay que tocar componentes ni estilos para añadir una lección.

Modelo terminado: `src/content/itinerario/armonia-2/01-septimas-de-sensible.js`. Léelo antes de escribir.

## Reglas de redacción (obligatorias)

- Español de España, tratando de tú. Frases claras y directas, sin relleno ni frases de cortesía. Tono de buen manual: explica el porqué, no solo la regla.
- Contenido **original**. Los materiales de referencia que se te indiquen sirven para saber qué conceptos cubre cada tema, nunca para copiar frases, ejemplos ni ejercicios.
- Datos ciertos. Nada de fechas, citas, obras o anécdotas de las que no estés seguro: si dudas, no lo pongas.
- Nunca el punto medio «·». Usa comas, dos puntos o paréntesis.
- Sin emojis, sin mayúsculas enfáticas, sin numeraciones decorativas.
- Términos técnicos la primera vez: `<span class="termino">sensible</span>`. Negrita con `<strong>` solo para lo esencial.
- Nombres de notas en español (Do, Re, Mi, Fa, Sol, La, Si) con ♯ y ♭. Tonalidades: «La menor», «Si♭ mayor».
- Los cifrados en el texto van entre llaves y se componen solos: `{V7}`, `{viio65}`, `{V65/V}`, `{N6}`. Nunca escribas el cifrado a mano con superíndices.
- Cada lección: entre 600 y 1000 palabras de texto, de 5 a 10 ejemplos musicales, al menos una `pregunta` y una `practica` intercaladas, y termina con una nota de tipo `resumen`.
- Las voces se nombran en masculino: el soprano, el contralto, el tenor, el bajo.

## Sintaxis de los cifrados

| Escribes | Significa |
|---|---|
| `I ii iii IV V vi viio` | tríadas: mayúscula mayor, minúscula menor, `o` disminuida, `+` aumentada |
| `I6 I64` | primera y segunda inversión |
| `V7 V65 V43 V42` | séptima y sus tres inversiones |
| `viio7 viiø7 iiø65` | `o7` séptima disminuida, `ø7` semidisminuida |
| `V9 Vb9 V11 V13 Iadd6 Iadd9` | novenas, undécimas, decimoterceras, notas añadidas |
| `V7/V viio7/ii V65/IV` | dominantes secundarias (destino tras la barra) |
| `bVI bVII bII iv` (en mayor) | grados rebajados y acordes prestados |
| `N6 It+6 Fr+6 Al+6 Su+6` | sexta napolitana y sextas aumentadas |

En modo menor: `i iio III iv V VI viio`; `V` y `viio` llevan la sensible; `VII` (mayúscula) es el acorde sobre el 7.º grado natural. Las séptimas sin signo son las diatónicas (`I7` en Do mayor es Do, Mi, Sol, Si).

Tonalidades: `C`, `G`, `Bb`, `F#`, `Am`, `Dm`, `F#m`, `Cm`…

## Estructura de una lección

```js
export default {
  id: 'septimas-de-sensible',      // único, en minúsculas con guiones
  titulo: 'Las séptimas de sensible',
  resumen: 'Una o dos frases que digan qué se aprende.',
  minutos: 25,
  bloques: [ /* ver abajo */ ],
  practica: [ { gen: 'cifrar', nivel: 'septimas' } ],   // ejercicios recomendados al final
}
```

El archivo va en la carpeta de su curso y su nombre empieza por dos cifras que dan el orden: `03-enlace-de-triadas.js`. No importes nada: el archivo solo exporta datos.

## Bloques

| `t` | Campos | Qué hace |
|---|---|---|
| `p` | `h` | Párrafo (HTML sencillo). |
| `h2`, `h3` | `h` | Título de sección (los `h2` forman el índice lateral) y de apartado. |
| `lista` | `items: []`, `ordenada?` | Lista. |
| `nota` | `tipo`, `h`, `titulo?` | Aviso destacado. Tipos: `clave` (idea clave), `ojo` (cuidado), `truco`, `historia`, `ejemplo` (en el repertorio), `resumen`. |
| `tabla` | `cabecera: []`, `filas: [[]]`, `pie?` | Tabla. |
| `definiciones` | `items: [[término, definición]]` | Lista de definiciones. |
| `ejemplo` | `tono`, `prog`, `pie?`, `compas?`, `inicio?`, `final?` | **Armonía a cuatro voces generada**: escribes el cifrado y el motor lo realiza bien conducido, lo dibuja y lo hace sonar. |
| `acordes` | `tono`, `acordes: []`, `pie?`, `cerca?` | Acordes en posición cerrada sobre un pentagrama, con su cifrado debajo. |
| `escala` | `tono`, `forma?` (`natural`, `armonica`, `melodica`), `marcas?: []`, `pie?` | Una escala de ocho notas con los grados debajo. |
| `notas` | `notas`, `clave?` (`sol`, `fa`), `etiquetas?: []`, `dur?`, `pie?` | Notas sueltas: `'C4 E4 G4'` una tras otra, `'[C4 E4 G4]'` a la vez. `etiquetas` pone un texto bajo cada una. |
| `partitura` | `abc`, `pie?`, `ajustar?` | Notación ABC escrita a mano (ver más abajo). Para melodías y ritmos. |
| `teclado` | `notas?`, `desde?`, `octavas?`, `etiquetas?`, `pie?` | Teclado de piano que suena, con teclas marcadas. |
| `pregunta` | `q: { enunciado, opciones: [], correcta, explicacion }` | Pregunta de comprobación dentro del texto. |
| `practica` | `gen`, `nivel?`, `n?`, `titulo?` | Ronda breve de un ejercicio autogenerado. |
| `cita` | `h`, `autor?` | Cita destacada. Solo citas reales y seguras. |

### El bloque `ejemplo`

```js
{ t: 'ejemplo', tono: 'Am', prog: 'i viio65 | i6 iiø65 | V7 i', pie: 'Texto bajo la partitura.' }
```

- Las barras `|` separan compases. En 4/4: un acorde ocupa el compás, dos se lo reparten, tres hacen blanca y dos negras, cuatro son negras. `V7:1` fuerza la duración en negras.
- `inicio: 'R' | '3' | '5'`: qué nota del primer acorde lleva el soprano. `final`: lo mismo para el último (para una cadencia perfecta, `final: 'R'`).
- `soprano: 'E5 F5 D5 C5'`: fija la melodía del soprano, una nota por acorde (para armonizar una melodía dada).
- **Modulación con acorde pivote**: `'I vi=[G]ii | V7 I'`. El acorde es `vi` en el tono de partida y `ii` en Sol mayor; lo que sigue se lee en Sol mayor. Los dos cifrados deben ser exactamente el mismo acorde.
- **Cambio de tono sin pivote**: `'I [G]V65 | I'`.

**Todo ejemplo debe poder escribirse sin faltas.** Compruébalo antes de darlo por bueno:

```
node scripts/ver.mjs Am "i viio65 | i6 iiø65 | V7 i"
```

Imprime las cuatro voces y dice «Sin faltas.» o qué falta no se ha podido evitar. Si hay faltas, cambia la progresión (otra inversión, otro acorde intermedio) hasta que salga limpia. Los ejemplos se realizan solos: no describas en el texto qué nota exacta lleva cada voz, salvo que lo hayas comprobado con ese comando.

Los ejemplos de acordes suenan a un segundo por acorde, más o menos (`src/music/tempos.js`): no hace falta indicar el tempo.

### El bloque `partitura` (ABC)

Para melodías, ritmos y ejemplos que no son acordes a cuatro voces. Usa siempre esta cabecera:

```
X:1
M:4/4
L:1/8
% tempo=90
K:C
```

- Notas: `C D E F G A B` (octava central), `c d e` (la de arriba), `C, D,` (la de abajo). Alteraciones delante: `^F` sostenido, `_B` bemol, `=F` becuadro. Duraciones tras la nota: con `L:1/8`, `C2` es una negra, `C4` una blanca, `C` una corchea, `C/2` una semicorchea. Silencios con `z`. Acordes entre corchetes: `[CEG]4`.
- No pongas `T:` ni `Q:` (el tempo va en el comentario `% tempo=`). Si la partitura es de acordes en blancas, usa `% tempo=126`: más lento se hace pesado, y quien lo necesite tiene el botón «Despacio».
- **Marcas** bajo o sobre una nota: se escriben como anotaciones que empiezan por `~`.
  - `"_~V7"` un cifrado bajo la nota.
  - `"_~c:SC"` una cadencia. Claves: `CAP` auténtica perfecta, `CAI` auténtica imperfecta, `SC` semicadencia, `CP` plagal, `CR` rota.
  - `"^~f:a"` una letra de frase sobre la nota. `"^~t:motivo"` un texto libre encima; `"_~t:texto"` debajo.
  - `"_~p:vi|Sol M|ii"` un acorde pivote con sus dos cifrados; `"_~m:Sol M|V7"` un cambio de tono sin pivote.
- Se pueden enlazar otras páginas de la web: `<a href="#/analisis/sonata-k331">…</a>`.
- Dos pentagramas (melodía y bajo):
  ```
  %%score {1 | 2}
  V:1 clef=treble
  V:2 clef=bass
  K:C
  [V:1] e2 d2 c4 |]
  [V:2] "_~V"G,4 "_~I"C,4 |]
  ```
- Las piezas largas llevan `ajustar: true` en el bloque (reparte los compases en líneas). `ancho` limita la anchura en píxeles.
- Evita los rótulos largos seguidos: dos marcas de texto en notas contiguas se pisan en pantallas estrechas.
- Música original o de dominio público, y solo si sabes las notas con certeza.

## Ejercicios disponibles (`gen` y `nivel`)

| `gen` | Niveles | Qué practica |
|---|---|---|
| `leer-notas` | `sol`, `sol-adicionales`, `fa`, `mezcla` | Leer notas en el pentagrama |
| `figuras` | `basicas`, `puntillo`, `silencios` | Duración de figuras y silencios |
| `armaduras` | `mayores`, `menores`, `todas` | Armaduras y tonalidades |
| `grados` | `mayor`, `menor` | Grados de la escala |
| `intervalos` | `numero`, `especie`, `todos` | Intervalos en el pentagrama |
| `escribir-intervalo` | `naturales`, `todos` | Escribir un intervalo |
| `escalas` | `ver`, `oir` | Escala mayor y formas de la menor |
| `triadas` | `especie`, `inversion`, `oido` | Tríadas: especie y estado |
| `escribir-triada` | `unico` | Escribir una tríada |
| `compas-oido` | `unico` | Binario, ternario o cuaternario de oído |
| `ritmos` | `basico`, `avanzado` | Dictado rítmico |
| `dictado-melodico` | `grados`, `saltos` | Dictado melódico |
| `intervalos-oido` | `basico`, `medio`, `todos`, `descendentes` | Intervalos de oído |
| `progresiones-oido` | `mayor`, `menor` | Progresiones de oído |
| `cifrar` | `mayor`, `menor`, `inversiones`, `septimas`, `voces` | Cifrar acordes |
| `funciones` | `unico` | Funciones tonales |
| `cadencias` | `ver`, `oir` | Reconocer cadencias |
| `errores` | `paralelas`, `todas` | Encontrar faltas de conducción |
| `resoluciones` | `dominante`, `sensible`, `secundarias` | Elegir la resolución correcta |
| `septimas` | `ver`, `oir` | Especies de acordes de séptima |
| `dominantes-secundarias` | `notas`, `reconocer` | Dominantes secundarias |
| `tonos-vecinos` | `vecinas`, `pivote` | Tonos vecinos y acordes pivote |
| `acordes-cromaticos` | `unico` | Napolitana y sextas aumentadas |

## Comprobación

```
npx vitest run tests/contenido.test.js -t "id-de-la-leccion"
```

Revisa que cada lección tiene lo básico, que sus bloques están bien formados, que todos los ejemplos se realizan sin faltas, que las partituras ABC no dan avisos y que los ejercicios nombrados existen. Una lección no está terminada hasta que sus cuatro comprobaciones pasan.
