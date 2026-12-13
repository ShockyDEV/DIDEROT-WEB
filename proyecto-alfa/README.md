# Cartografía sonora

Web del proyecto **«Cartografía sonora, escucha situada y transferencia educativa del patrimonio musical y textual de tradición oral en la provincia de Salamanca»** (proyecto ALFA, de enero a diciembre de 2027; grupo DIDEROT, de la Universidad de Salamanca).

Un mapa para escuchar la música de tradición oral de la provincia: cada pieza se sitúa en los lugares a los que pertenece —donde se recogió, los que nombra su letra, donde se cantaba— y se escucha desde allí, con el móvil y un código QR, o desde el aula.

> **Versión de trabajo.** Todo el contenido es de ejemplo: los lugares son reales pero sus coordenadas son aproximadas, y las piezas y sus letras son relleno que dice de sí mismo que lo es. «Cartografía sonora» es un nombre provisional.

## Dentro de la web de DIDEROT

Esta web vive dentro de la del grupo DIDEROT, en **diderot.usal.es/proyecto-alfa**, y se publica con ella: esta carpeta (`proyecto-alfa/`) está en su repositorio. Sigue siendo una web aparte, en Vue y con su propio diseño; la de DIDEROT solo la sirve.

- `npm run build` deja la web compilada en `../public/proyecto-alfa`, que es de donde la sirve la web de DIDEROT. La imagen de producción la compila en una etapa propia (`alfa`, en el `Dockerfile` de la raíz).
- La dirección no lleva barra final (`/proyecto-alfa#/mapa`); por eso los archivos se piden por su ruta completa (`base` en `vite.config.mjs`).
- En la web de DIDEROT se entra por «Proyecto ALFA», en el menú. De vuelta, la franja de arriba y el pie enlazan con DIDEROT (`src/utils/host.js`).
- Rige la política de seguridad de la web de DIDEROT (`next.config.js` de la raíz): scripts, tipografías y audio solo del propio sitio; imágenes, de cualquier sitio con https (las teselas del mapa).

## Arrancar

```
npm install
npm run dev        # http://localhost:8090/proyecto-alfa/
npm test           # comprueba la coherencia de los datos
npm run build      # deja la web en ../public/proyecto-alfa
```

Desde la raíz del repositorio son `npm run alfa:install`, `alfa:dev`, `alfa:test` y `alfa:build`. Para verla dentro de la web de DIDEROT en local: `npm run alfa:build` y abrir `/proyecto-alfa` en su servidor de desarrollo.

Node 22.12 o superior (lo piden las herramientas de test; la imagen de Docker lo compila con Node 22).

## Qué hay

| Dirección | Página |
| --- | --- |
| `#/` | Portada |
| `#/mapa` | Visor: lugares, piezas de cada lugar y los otros lugares de cada pieza. `?lugar=…&pieza=…` abre una vista concreta |
| `#/cancionero` | Las piezas, con buscador y filtros |
| `#/pieza/<código>` | Ficha de una pieza: audio, letra anotada, partitura, variantes, lugares |
| `#/ruta` | Ruta piloto de 8 puntos y los QR de las señales |
| `#/lugar/<id>` | **Lo que abre un QR.** Pensada para el móvil, de pie en el sitio |
| `#/aula` | Buscador de canciones para la clase y las 6 situaciones de aprendizaje |
| `#/aula/<id>` | Una situación, **parte del alumnado**: el reto, las canciones y las tareas, para proyectar |
| `#/aula/<id>/profesorado` | La misma situación, **parte del profesorado**: completa, con los apartados que pide el currículo. Se puede imprimir |
| `#/pieza/<código>/clase` | Una pieza en la pantalla del aula: grabación, letra en grande y mapa. `?ver=letra|mapa|partitura` |
| `#/proyecto` | Qué es, el modelo de localización, calendario y lo que falta por decidir |

Dos modos, **visitante** y **aula**, con el conmutador de la cabecera o con `?modo=aula` / `?modo=visitante` en cualquier dirección. El modo aula añade la justificación y el grado de certeza de cada localización, las notas de vocabulario de la letra y el análisis musical.

## El modelo: una pieza, varios lugares

Es lo que distingue a este proyecto y lo que ordena el código. Una pieza no se pinta solo donde se recogió: tiene **anclajes**, y cada anclaje une la pieza a un lugar con una relación (bloques E y F de la ficha de análisis):

| Relación | En el código | Marca |
| --- | --- | --- |
| Lugar de recogida | `collected` | círculo |
| Lugar mencionado en el texto | `mentioned` | rombo |
| Lugar de práctica o recepción | `performed` | anillo |

Cada anclaje lleva además la forma exacta en que el texto nombra el lugar, el grado de certeza y la justificación. Uno, y solo uno, es el anclaje principal: donde se pinta la pieza cuando solo cabe en un sitio.

```js
{ place: 'pena-de-francia', relation: 'mentioned', main: true,
  form: 'la Peña de Francia', certainty: 'high', reason: '…' }
```

## Aula: situaciones de aprendizaje

El acta habla de «secuencias didácticas». En el currículo vigente (LOMLOE) lo que programa el profesorado es la **situación de aprendizaje**, y así se llama aquí. Cada una tiene dos caras, que son dos páginas:

- **Para el alumnado**: lo que se hace en clase, escrito para ellos. Reto, canciones y tareas en las tres fases que describe el currículo (motivación, desarrollo, cierre), y el producto final.
- **Para el profesorado**: la situación completa, con los siete apartados del anexo II.C de los decretos de Castilla y León (38/2022 para Primaria, 39/2022 para ESO).

`src/data/curriculum.js` recoge lo que pide la norma —la estructura, las fases, las condiciones, y dónde nombra el currículo de cada área la música tradicional o la tradición oral—, **leído en el texto oficial y con su referencia**. Las citas son literales. Si cambia un decreto, se cambia ahí.

`src/data/situations.js` son las seis situaciones. Hoy son de ejemplo, y la parte del profesorado está casi toda a `null`: la web la enseña como «por definir» y pone al lado lo que el currículo ofrece para escribirla, pero no rellena el hueco. Redactar una situación es dar valor a esos campos.

## Dónde está cada cosa

```
src/
  data/           los datos (hoy, de ejemplo) y sus vocabularios
    index.js      la única puerta a los datos: las páginas solo leen de aquí
    curriculum.js lo que pide la normativa educativa, con su referencia
  views/          una página por archivo
  components/     SoundMap (Leaflet), AudioPlayer, AnnotatedText, QrCode…
  composables/    useMode: visitante / aula
  styles/         tokens.css: colores, tipografía y clases comunes
  utils/          curvas de nivel y forma de onda (dibujos generados), marcas
tests/            coherencia de los datos
```

**Cambiar los datos de ejemplo por los reales** es tocar `src/data/`. Cuando haya servidor, se cambia `src/data/index.js` y las páginas no se enteran.

**Lo que aún no existe no se inventa.** Un audio, una partitura o un informante que falta es `null` en los datos y la web lo enseña como «pendiente».

**Los identificadores de lugar van impresos en las señales** (dentro del QR: `#/lugar/<id>`). Una vez impresa una señal, ese `id` no se puede cambiar. `npm test` comprueba que son seguros para una dirección.

## Diseño

Identidad propia, con [DigiFolk](https://digifolk.usal.es) como referencia de gusto y no como plantilla. La idea es *un mapa que se escucha*:

- **Curvas de nivel** que son a la vez relieve y onda sonora; se generan con una semilla, no son imágenes.
- **Forma de onda** bajo los títulos y en el reproductor.
- **Marcas de leyenda** (círculo, rombo, anillo) para las tres relaciones, siempre las mismas en el mapa, las listas y las fichas.
- **Colores del territorio**, uno por sección: encina (portada), Tormes (mapa), vítor (cancionero), piedra dorada (ruta), brezo (aula), pizarra (proyecto).
- Dos tipografías, servidas desde la propia web: Newsreader (títulos y, en cursiva, los rótulos pequeños) e Instrument Sans (texto y controles). Ninguna monoespaciada.
- **Sin cápsulas ni mayúsculas espaciadas**: las pestañas, los filtros y el conmutador de modo son palabras con una línea debajo de la que está activa; los estados («Por definir», «Anclaje principal») son notas en cursiva; un único radio pequeño (`--radius`) para todo lo que tiene esquinas. Solo son redondos los puntos: marcas, paradas numeradas y el botón de escuchar.
- **Sin punto medio «·»** para unir datos: comas, paréntesis o maquetación. Los títulos de pestaña van como en la web de DIDEROT («Mapa | Cartografía sonora»).
- **Tema claro y oscuro**, el mismo que se haya elegido en la web de DIDEROT (comparten la clave `diderot-theme` del navegador; `src/utils/theme.js`). Cada color del territorio tiene dos variables: la de escribir (`--holm`, más clara de noche) y la de pintar superficies (`--holm-fill`, igual en los dos temas); lo que se escribe sobre una superficie pintada es `--on-fill`.

Sin biblioteca de componentes: la página que abre un QR tiene que cargar rápido con poca cobertura.

## Convenciones

Las del equipo de DigiFolk: el código y sus comentarios en inglés, y los comentarios explican el porqué; los textos de la web y las direcciones, en español; los commits en español. Lo que no se ha comprobado no está terminado.

## Pendiente

Lo que la primera reunión dejó abierto está recogido en la propia web, en `#/proyecto` («Qué falta por decidir»). Para el código, lo que falta es:

- Los datos reales: las 30 piezas, sus lugares y los 8 puntos de la ruta.
- Las seis situaciones de aprendizaje, redactadas: curso, fundamentación curricular, metodología y evaluación de cada una.
- Los bloques A–D de la ficha de análisis (aquí solo están modelados el E y el F).
- La partitura: el visor de DigiFolk (Verovio) se puede traer cuando haya archivos MEI.
- Servidor y edición de fichas, si se decide que hagan falta.
- Nombre y logotipos definitivos. La dirección ya está decidida (`diderot.usal.es/proyecto-alfa`) y es la que va dentro de los QR: **una vez impresas las señales, no se puede cambiar.**
- Mapas base de OpenStreetMap: sirven para desarrollar; para el uso público hay que elegir un proveedor de teselas acorde con su política de uso.
