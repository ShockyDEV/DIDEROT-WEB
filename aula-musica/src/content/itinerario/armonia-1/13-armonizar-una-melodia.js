export default {
  id: 'armonizar-una-melodia',
  titulo: 'Armonizar una melodía',
  resumen: 'Un método ordenado para poner acordes a una melodía dada: tonalidad, cadencias, ritmo armónico, elección de acordes, bajo, voces interiores y adornos.',
  minutos: 35,
  bloques: [
    { t: 'p', h: 'Es la prueba en la que se junta todo el curso: te dan un soprano y tienes que escribir las otras tres voces. La tentación es empezar por la primera nota, buscarle un acorde, pasar a la segunda y seguir hasta el final. Así se llega a callejones sin salida. Funciona mucho mejor ir <strong>de lo general a lo particular</strong>: primero los finales, después los acordes, luego el bajo y, por último, las voces interiores.' },
    { t: 'p', h: 'Trabajaremos con esta melodía. Cántala un par de veces antes de seguir leyendo y fíjate en dónde respiras.' },
    { t: 'partitura', ajustar: true, abc: `X:1
M:4/4
L:1/4
% tempo=92
K:G clef=treble
B2 d2 | c2 B2 | G2 c2 | A4 | B2 d2 | e2 d2 | c2 B A | G4 |]`, pie: 'Ocho compases que se reparten en dos frases de cuatro.' },

    { t: 'h2', h: 'Paso 1: tonalidad y frases' },
    { t: 'p', h: 'La armadura tiene un sostenido, así que la melodía está en Sol mayor o en Mi menor. La última nota es Sol y no hay ningún Re♯: es Sol mayor. Las dos frases empiezan igual y terminan distinto. La primera se para en La; la segunda, en Sol.' },

    { t: 'h2', h: 'Paso 2: las cadencias' },
    { t: 'p', h: 'Los finales son lo más fácil de decidir y lo que más condiciona el resto, así que van primero. El La del cuarto compás es el segundo grado: no cabe en {I}, pero es la quinta de {V}. Es una <strong>semicadencia</strong>. El final, La–Sol, pide {V7}–{I} con la tónica en el soprano: una <strong>auténtica perfecta</strong>. Como el Si anterior cae en el tercer tiempo, más fuerte que el cuarto, hay sitio para una cuarta y sexta cadencial.' },
    { t: 'ejemplo', tono: 'G', prog: 'ii6 I64 V7 | I', soprano: 'C5 B4 A4 G4', pie: 'El cierre de la segunda frase. Para que el {I} salga completo, el contralto baja de Fa♯ a Re: es la licencia de la sensible en una voz interior.' },

    { t: 'h2', h: 'Paso 3: el ritmo armónico' },
    { t: 'p', h: 'El <span class="termino">ritmo armónico</span> es la frecuencia con la que cambian los acordes. No tiene por qué haber uno por nota: en una melodía rápida varias notas comparten acorde y algunas serán de adorno. Aquí la melodía va en blancas, y un acorde por blanca es lo natural. En el compás de la cadencia se acelera, que es lo que suele ocurrir al acercarse un final.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Cambia de acorde al cruzar la barra de compás. Si la misma armonía pasa de un tiempo débil al fuerte siguiente, el compás se desdibuja. Puedes repetir acorde <strong>dentro</strong> del compás, mejor cambiando de inversión.</p>' },

    { t: 'h2', h: 'Paso 4: elegir los acordes' },
    { t: 'p', h: 'Cada nota de la escala pertenece a tres tríadas. Esta tabla las ordena por frecuencia de uso en modo mayor:' },
    { t: 'tabla', cabecera: ['Nota de la melodía', 'Primeras opciones', 'Otras'], filas: [
      ['1.º grado', '{I}, {IV}', '{vi}'],
      ['2.º grado', '{V}, {ii}', '{viio6}'],
      ['3.º grado', '{I}', '{vi}, {iii}'],
      ['4.º grado', '{IV}, {ii}, {V7}', '{viio6}'],
      ['5.º grado', '{I}, {V}', '{iii}'],
      ['6.º grado', '{IV}, {ii}', '{vi}'],
      ['7.º grado', '{V}, {V7}', '{viio6}, {iii} si la melodía baja'],
    ] },
    { t: 'p', h: 'Con varias opciones para cada nota, decide el <strong>orden de las funciones</strong>: tónica, subdominante, dominante, tónica. Haz primero una versión con {I}, {IV} y {V}. Será sosa, pero te enseña el esqueleto:' },
    { t: 'ejemplo', tono: 'G', prog: 'I I | IV I | IV I V | I', soprano: 'B4 D5 E5 D5 C5 B4 A4 G4', pie: 'Segunda frase, primer borrador: no tiene faltas, pero el bajo salta sin parar entre Sol y Do.' },
    { t: 'pregunta', q: {
      enunciado: 'Una melodía en Fa mayor termina con las notas Sol–Fa. ¿Qué dos acordes forman el final más conclusivo?',
      opciones: ['{V7}–{I}', '{IV}–{I}', '{I}–{V}', '{V}–{vi}'],
      correcta: '{V7}–{I}',
      explicacion: 'Sol es la quinta del {V7} (Do, Mi, Sol, Si♭) y Fa la fundamental del {I}. {IV} no contiene Sol, {I} tampoco, y {V}–{vi} aplazaría el final.',
    } },

    { t: 'h2', h: 'Paso 5: el bajo' },
    { t: 'p', h: 'Escríbelo entero antes de tocar las voces interiores. Tiene que ser una segunda melodía, y para eso están las inversiones y las tríadas secundarias:' },
    { t: 'lista', items: [
      'Busca el <strong>movimiento contrario</strong> con el soprano, sobre todo si este salta.',
      'Sustituye: un {ii6} donde había un {IV}, un {V43} entre dos tónicas, un {vi} en lugar de repetir {I}.',
      'Deja los estados fundamentales para el principio y las cadencias.',
      'Comprueba la pareja soprano y bajo: ni quintas ni octavas paralelas, ni directas con salto del soprano.',
    ] },

    { t: 'h2', h: 'Paso 6: las voces interiores' },
    { t: 'p', h: 'Si lo anterior está bien, aquí casi no hay decisiones. Completa cada acorde con las notas que falten, lleva cada voz a la más cercana y vigila las duplicaciones, las sensibles y las séptimas.' },
    { t: 'ejemplo', tono: 'G', prog: 'I I6 | V43 I | vi ii6 | V | I I6 | IV I6 | ii6 I64 V7 | I', soprano: 'B4 D5 C5 B4 G4 C5 A4 B4 D5 E5 D5 C5 B4 A4 G4', pie: 'Las dos frases completas. Compara el bajo de la segunda con el del borrador: tras el primer salto camina por grados y guarda la cuarta para el final.' },

    { t: 'h2', h: 'Paso 7: revisar y adornar' },
    { t: 'p', h: 'Repasa las seis parejas de voces, enlace por enlace. Después, si quieres, añade alguna nota de adorno. Con pocas basta, y siempre sobre una armonía que ya funcione sin ellas.' },
    { t: 'partitura', abc: `X:1
M:4/4
L:1/8
% tempo=76
%%score {(S A) | (T B)}
V:S clef=treble stem=up
V:A clef=treble stem=down
V:T clef=bass stem=up
V:B clef=bass stem=down
K:G
[V:S] B3 "^~t:paso"c d4 | e4 d "^~t:floreo"e d2 | c4 B2 A "^~t:anticipación"G | G8 |]
[V:A] G4 G4 | G4 G4 | A4 G2 F2 | D8 |]
[V:T] D4 D4 | C4 D4 | E4 D2 C2 | B,8 |]
[V:B] "_~I"G,4 "_~I6"B,,4 | "_~IV"C,4 "_~I6"B,,4 | "_~ii6"C,4 "_~I64"D,2 "_~V7"D,2 | "_~I"G,8 |]`, pie: 'La segunda frase con tres adornos en el soprano. Los acordes no han cambiado.' },
    { t: 'practica', gen: 'cadencias', nivel: 'ver', n: 4, titulo: 'Reconoce los finales' },
    { t: 'nota', tipo: 'truco', h: '<p>Toca o escucha siempre el resultado. Las reglas dicen si un ejercicio es correcto; si además es musical, solo lo sabrás oyéndolo. Entre dos soluciones sin faltas, quédate con la que tenga mejor bajo.</p>' },
    { t: 'nota', tipo: 'resumen', h: '<p>Tonalidad y frases, cadencias, ritmo armónico, acordes, bajo, voces interiores, revisión. Los finales se deciden antes que los comienzos, y el bajo antes que las voces de en medio. Primero un esqueleto con {I}, {IV} y {V}; después, inversiones y sustituciones para darle vida.</p>' },
  ],
  practica: [
    { gen: 'cadencias', nivel: 'oir' },
    { gen: 'cifrar', nivel: 'voces' },
    { gen: 'errores', nivel: 'todas' },
    { gen: 'progresiones-oido', nivel: 'mayor' },
    { gen: 'resoluciones', nivel: 'dominante' },
  ],
}
