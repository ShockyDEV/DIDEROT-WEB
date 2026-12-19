export default {
  id: 'pentagrama-y-claves',
  titulo: 'El pentagrama y las claves',
  resumen: 'Cómo se escribe la altura de una nota: las cinco líneas, la clave de sol, la clave de fa y las líneas adicionales, con unas pocas referencias para leer sin contar siempre desde el principio.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'Para escribir una nota hay que decir dos cosas: qué altura tiene y cuánto dura. La duración depende de la forma del signo y se estudia en la próxima lección. La altura depende de algo más sencillo: <strong>dónde se coloca</strong>.' },

    { t: 'h2', h: 'El pentagrama' },
    { t: 'p', h: 'El <span class="termino">pentagrama</span> es un conjunto de cinco líneas y los cuatro espacios que quedan entre ellas. Tanto las líneas como los espacios se cuentan de abajo arriba, igual que los pisos de una casa: la primera línea es la más baja.' },
    { t: 'p', h: 'Una nota está «en una línea» cuando la línea la atraviesa, y «en un espacio» cuando queda encajada entre dos líneas. Cada línea y cada espacio corresponde a un nombre, siguiendo el orden que ya conoces. Subir un puesto en el papel, de una línea al espacio siguiente, es avanzar un nombre: de Sol a La, de La a Si.' },
    { t: 'p', h: 'Falta un dato: saber qué nombre tiene alguna de las líneas. De eso se encarga la <span class="termino">clave</span>, el signo que se dibuja al principio de cada pentagrama.' },

    { t: 'h2', h: 'La clave de sol' },
    { t: 'p', h: 'La <span class="termino">clave de sol</span> se enrosca alrededor de la segunda línea, y así indica que en ella se escribe Sol4, el que está por encima del Do central. Se usa para los sonidos medios y agudos: el violín, la flauta, la guitarra, las voces de mujeres y niños, la mano derecha del piano.' },
    { t: 'notas', notas: 'E4 G4 B4 D5 F5', etiquetas: ['Mi', 'Sol', 'Si', 'Re', 'Fa'], pie: 'Las cinco líneas en clave de sol, de abajo arriba.' },
    { t: 'notas', notas: 'F4 A4 C5 E5', etiquetas: ['Fa', 'La', 'Do', 'Mi'], pie: 'Los cuatro espacios. Dichos seguidos, Fa-La-Do-Mi, se memorizan como una palabra.' },
    { t: 'nota', tipo: 'truco', titulo: 'Notas faro', h: '<p>No cuentes siempre desde la primera línea. Aprende de memoria unas pocas notas y parte de la más cercana. En clave de sol, las dos primeras son el <strong>Sol de la 2.ª línea</strong>, que marca la propia clave, y el <strong>Do del 3.er espacio</strong>.</p>' },
    { t: 'practica', gen: 'leer-notas', nivel: 'sol', n: 6, titulo: 'Lee en clave de sol' },

    { t: 'h2', h: 'Las líneas adicionales' },
    { t: 'p', h: 'En cinco líneas y cuatro espacios caben nueve notas, muy pocas. Cuando una melodía se sale por arriba o por abajo, se prolonga el pentagrama con trocitos de línea, uno por cada nota que los necesite. Son las <span class="termino">líneas adicionales</span>, y el orden de los nombres sigue igual.' },
    { t: 'notas', notas: 'E4 D4 C4 B3 A3', etiquetas: ['Mi', 'Re', 'Do', 'Si', 'La'], pie: 'Bajando desde la primera línea. El Re cuelga de ella sin necesitar nada; el Do central lleva la primera línea adicional.' },
    { t: 'notas', notas: 'F5 G5 A5 B5 C6', etiquetas: ['Fa', 'Sol', 'La', 'Si', 'Do'], pie: 'Subiendo desde la quinta línea. El Sol se apoya en ella; el La lleva la primera línea adicional superior.' },
    { t: 'p', h: 'El <strong>Do central</strong>, atravesado por su pequeña línea debajo del pentagrama, es el tercer faro de la clave de sol. Es la nota con la que empiezan muchos métodos y la que une las dos claves, como verás enseguida.' },

    { t: 'h2', h: 'La clave de fa' },
    { t: 'p', h: 'Los sonidos graves necesitarían tantas líneas adicionales en clave de sol que leerlos sería un suplicio. Por eso tienen su propia clave. La <span class="termino">clave de fa</span> empieza en la cuarta línea y la rodea con dos puntos: en esa línea se escribe Fa3, el que está por debajo del Do central. La usan el violonchelo, el contrabajo, el fagot, los hombres de voz grave y la mano izquierda del piano.' },
    { t: 'notas', clave: 'fa', notas: 'G2 B2 D3 F3 A3', etiquetas: ['Sol', 'Si', 'Re', 'Fa', 'La'], pie: 'Las líneas en clave de fa, de abajo arriba.' },
    { t: 'notas', clave: 'fa', notas: 'A2 C3 E3 G3', etiquetas: ['La', 'Do', 'Mi', 'Sol'], pie: 'Los espacios en clave de fa.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Quien ya lee en clave de sol suele leer la de fa traduciendo: «parece un Si, pero son dos notas más, Re». Funciona, aunque es lento y cansa. Es mejor aprender sus propios faros: el <strong>Fa de la 4.ª línea</strong>, entre los dos puntos, y el <strong>Do del 2.º espacio</strong>.</p>' },
    { t: 'pregunta', q: {
      enunciado: 'Una nota está en la cuarta línea. ¿Cómo se llama?',
      opciones: ['Re en clave de sol y Fa en clave de fa', 'Fa en clave de sol y Re en clave de fa', 'Re en las dos claves', 'Si en clave de sol y Re en clave de fa'],
      correcta: 'Re en clave de sol y Fa en clave de fa',
      explicacion: 'En clave de sol las líneas son Mi, Sol, Si, Re, Fa: la cuarta es Re. En clave de fa, la cuarta línea es precisamente la que marca la clave.',
    } },
    { t: 'practica', gen: 'leer-notas', nivel: 'fa', n: 6, titulo: 'Lee en clave de fa' },

    { t: 'h2', h: 'Las dos claves juntas' },
    { t: 'p', h: 'La música de piano se escribe en dos pentagramas unidos por una llave: arriba la clave de sol y abajo la de fa. Entre el La de la última línea de abajo y el Mi de la primera de arriba solo quedan tres notas: Si, Do y Re. La del medio es el Do central. Se puede escribir en cualquiera de ellos, con una línea adicional, y es la misma tecla.' },
    { t: 'partitura', abc: `X:1
M:none
L:1/4
% tempo=80
%%score {1 | 2}
V:1 clef=treble
V:2 clef=bass
K:C
[V:1] x x x x "^~t:Do central"C D E F G |]
[V:2] F, G, A, B, C x x x x |]`, pie: 'Una subida de Fa3 a Sol4 que pasa de una clave a otra. El Do central aparece en las dos.' },
    { t: 'nota', tipo: 'historia', h: '<p>Las claves son letras deformadas por siglos de copia a mano. La de sol procede de una G, la letra que nombra el Sol en la notación alfabética, y la de fa, de una F.</p>' },

    { t: 'h2', h: 'Leer con soltura' },
    { t: 'lista', items: [
      '<strong>Mira el dibujo antes que los nombres.</strong> Si la nota siguiente está en el puesto de al lado, el nombre también es el de al lado; si va de línea a línea, se salta uno.',
      '<strong>Di los nombres en voz alta</strong>, sin cantar y a velocidad constante, aunque sea muy despacio.',
      '<strong>Adelanta la vista.</strong> Mientras dices una nota, los ojos deben estar ya en la siguiente.',
      '<strong>Poco y a diario.</strong> Cinco minutos cada día dan mejor resultado que una hora a la semana.',
    ] },
    { t: 'nota', tipo: 'resumen', h: '<p>La altura de una nota la da su posición en el pentagrama, y el nombre de cada posición lo da la clave. En clave de sol, las líneas son Mi, Sol, Si, Re, Fa; en clave de fa, Sol, Si, Re, Fa, La. Las líneas adicionales prolongan el pentagrama. El Do central queda entre las dos claves.</p>' },
  ],
  practica: [
    { gen: 'leer-notas', nivel: 'sol' },
    { gen: 'leer-notas', nivel: 'sol-adicionales' },
    { gen: 'leer-notas', nivel: 'fa' },
    { gen: 'leer-notas', nivel: 'mezcla' },
  ],
}
