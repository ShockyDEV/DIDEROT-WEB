export default {
  id: 'figuras-y-silencios',
  titulo: 'Figuras y silencios',
  resumen: 'Cuánto dura cada sonido y cómo se escribe: de la redonda a la semicorchea, los silencios, el puntillo y la ligadura.',
  minutos: 25,
  bloques: [
    { t: 'p', h: 'La posición en el pentagrama dice qué nota suena. Su forma dice cuánto dura. Las figuras no miden segundos, sino proporciones: una vale el doble que otra, o la mitad. Para contarlas se toma como unidad un <span class="termino">tiempo</span>, cada uno de los golpes iguales que das con el pie mientras cuentas «uno, dos, tres, cuatro». En esta lección, un tiempo será siempre una negra.' },

    { t: 'h2', h: 'Las figuras' },
    { t: 'p', h: 'Una figura puede tener tres partes: la <span class="termino">cabeza</span>, hueca o rellena; la <span class="termino">plica</span>, que es el palito vertical, y uno o más <span class="termino">corchetes</span>, las colitas que cuelgan de la plica. Cuantas más cosas se añaden, menos dura la nota.' },
    { t: 'tabla', cabecera: ['Figura', 'Cómo se dibuja', 'Duración'], filas: [
      ['Redonda', 'Cabeza hueca, sin plica', '4 tiempos'],
      ['Blanca', 'Cabeza hueca con plica', '2 tiempos'],
      ['Negra', 'Cabeza rellena con plica', '1 tiempo'],
      ['Corchea', 'Como la negra, con un corchete', '1/2 tiempo'],
      ['Semicorchea', 'Como la negra, con dos corchetes', '1/4 de tiempo'],
    ] },
    { t: 'partitura', abc: `X:1
M:none
L:1/4
% tempo=84
K:C clef=perc stafflines=1
"^~t:redonda"B4 y y | "^~t:blancas"B2 B2 | "^~t:negras"B B B B | "^~t:corcheas"B/2B/2 B/2B/2 B/2B/2 B/2B/2 | "^~t:semicorcheas"B/4B/4B/4B/4 B/4B/4B/4B/4 B/4B/4B/4B/4 B/4B/4B/4B/4 |]`, pie: 'Los cinco tramos duran lo mismo, cuatro tiempos. Cuenta en voz alta mientras suena: las notas se aprietan, pero tu cuenta no cambia de velocidad.' },
    { t: 'nota', tipo: 'clave', h: '<p>Cada figura vale <strong>la mitad que la anterior</strong>. Una redonda equivale a 2 blancas, a 4 negras, a 8 corcheas o a 16 semicorcheas.</p>' },
    { t: 'p', h: 'Cuando van varias corcheas o semicorcheas seguidas, los corchetes se sustituyen por <strong>barras</strong> que unen las plicas. La duración no cambia: solo se lee mejor, porque cada grupo suele llenar un tiempo. Tampoco influye hacia dónde mire la plica: va hacia arriba en las notas de la mitad inferior del pentagrama y hacia abajo en las demás, para que no se salga.' },
    { t: 'nota', tipo: 'truco', h: '<p>Antes de tocar un ritmo, dilo con sílabas: «ta» para la negra, «ti-ti» para dos corcheas, «ta-a» para la blanca y «ti-ri-ti-ri» para cuatro semicorcheas. Da palmas en cada ataque mientras lo dices.</p>' },
    { t: 'partitura', abc: `X:1
M:none
L:1/4
% tempo=84
K:C clef=perc stafflines=1
"_~t:ta"B "_~t:ta"B "_~t:ti"B/2"_~t:ti"B/2 "_~t:ta"B "_~t:ti"B/2"_~t:ti"B/2 "_~t:ti"B/2"_~t:ti"B/2 "_~t:ta-a"B2 |]`, pie: 'Ocho tiempos con negras, corcheas y una blanca.' },
    { t: 'practica', gen: 'figuras', nivel: 'basicas', n: 5, titulo: '¿Cuánto dura cada figura?' },
    { t: 'nota', tipo: 'historia', h: '<p>Las figuras se han ido volviendo lentas con los siglos. La redonda, hoy la más larga de uso corriente, se llamaba antes semibreve, porque era una fracción de otra figura, la breve, que a su vez tenía por encima la longa. Cada vez que hicieron falta notas más rápidas se inventó una figura nueva, y las antiguas quedaron para los sonidos largos.</p>' },

    { t: 'h2', h: 'Los silencios' },
    { t: 'p', h: 'Callar también se mide. Cada figura tiene su <span class="termino">silencio</span>, un signo que ocupa exactamente el mismo tiempo sin que suene nada. Durante un silencio se sigue contando por dentro: es lo que hace que la siguiente entrada caiga en su sitio. El fallo más común al principio es acortarlo, porque callar parece no hacer nada.' },
    { t: 'partitura', abc: `X:1
M:none
L:1/4
% tempo=96
K:C clef=treble
"_~t:redonda"B4 z4 | "_~t:blanca"B2 z2 | "_~t:negra"B z | "_~t:corchea"B/2 z/2 | "_~t:semicorchea"B/4 z/4 y y y |]`, pie: 'Cada figura y, a su lado, el silencio que dura lo mismo.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Los silencios de redonda y de blanca son dos rectángulos casi iguales. El de <strong>redonda cuelga</strong> de la cuarta línea; el de <strong>blanca se apoya</strong> en la tercera. Para no confundirlos: el que más dura pesa más y se descuelga.</p>' },

    { t: 'h2', h: 'El puntillo' },
    { t: 'p', h: 'Con las cinco figuras no se puede escribir, por ejemplo, un sonido de tres tiempos. El <span class="termino">puntillo</span>, un punto a la derecha de la cabeza, alarga la nota: <strong>le suma la mitad de su propio valor</strong>.' },
    { t: 'tabla', cabecera: ['Figura', 'Cuenta', 'Duración'], filas: [
      ['Blanca con puntillo', '2 + 1', '3 tiempos'],
      ['Negra con puntillo', '1 + 1/2', '1 tiempo y medio'],
      ['Corchea con puntillo', '1/2 + 1/4', '3/4 de tiempo'],
    ] },
    { t: 'p', h: 'La nota con puntillo suele ir seguida de la figura que completa la cuenta. Negra con puntillo y corchea hacen dos tiempos; corchea con puntillo y semicorchea hacen uno. Es una pareja de larga y corta muy reconocible, la de tantas marchas e himnos.' },
    { t: 'partitura', abc: `X:1
M:none
L:1/4
% tempo=84
K:C clef=perc stafflines=1
B B B B | B3/2B/2 B3/2B/2 | B3/4B/4 B3/4B/4 B2 |]`, pie: 'Primero, cuatro negras para situarte. Después, negra con puntillo y corchea, dos veces. Por último, corchea con puntillo y semicorchea.' },
    { t: 'pregunta', q: {
      enunciado: '¿Cuántas corcheas duran lo mismo que una blanca con puntillo?',
      opciones: ['Tres', 'Cuatro', 'Cinco', 'Seis'],
      correcta: 'Seis',
      explicacion: 'La blanca con puntillo dura 2 + 1 = 3 tiempos. En cada tiempo caben dos corcheas, así que son seis.',
    } },

    { t: 'h2', h: 'La ligadura' },
    { t: 'p', h: 'Hay otra manera de alargar una nota: unirla a la siguiente, de la misma altura, con una línea curva. Es la <span class="termino">ligadura de unión</span>. Solo se ataca la primera nota, y el sonido se mantiene lo que suman las dos. Sirve para duraciones que ninguna figura da por sí sola, como dos tiempos y medio: una blanca ligada a una corchea.' },
    { t: 'partitura', abc: `X:1
M:none
L:1/4
% tempo=84
K:C clef=treble
"^~t:sin ligadura"G2 G/2 z/2 G | "^~t:con ligadura"G2- G/2 z/2 G |]`, pie: 'En el primer tramo se oyen tres ataques; en el segundo, dos, porque la corchea es la prolongación de la blanca.' },
    { t: 'nota', tipo: 'ojo', h: '<p>Si la línea curva une notas de <strong>distinta altura</strong>, es otra cosa: una ligadura de expresión, que pide tocarlas sin separarlas. La verás en la lección 11.</p>' },
    { t: 'practica', gen: 'figuras', nivel: 'puntillo', n: 5, titulo: 'Figuras con puntillo' },
    { t: 'nota', tipo: 'resumen', h: '<p>Redonda, blanca, negra, corchea y semicorchea: cada una dura la mitad que la anterior, y cada una tiene su silencio. El puntillo suma a la figura la mitad de su valor. La ligadura de unión suma dos notas de la misma altura en un solo sonido.</p>' },
  ],
  practica: [
    { gen: 'figuras', nivel: 'basicas' },
    { gen: 'figuras', nivel: 'silencios' },
    { gen: 'figuras', nivel: 'puntillo' },
  ],
}
