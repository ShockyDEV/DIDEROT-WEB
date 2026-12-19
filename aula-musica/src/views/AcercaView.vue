<script setup>
import { RouterLink } from 'vue-router'
import { SITIO } from '@/config.js'
</script>

<template>
  <section class="cabeza-pagina">
    <div class="contenedor">
      <p class="antetitulo">créditos y fuentes</p>
      <h1 class="titulo-l">Quién hace <em>esta web</em></h1>
      <p class="entrada">{{ SITIO.nombre }} es un recurso educativo del grupo de investigación <a :href="SITIO.webGrupo" rel="noopener">DIDEROT</a>, de la {{ SITIO.universidad }}. Nace de dos aplicaciones anteriores de Javier F. Merchán Sánchez-Jara: su curso cero de música y Music Teachers Trainer.</p>
    </div>
  </section>
  <div class="contenedor acerca">
    <section class="prosa">
      <h2>Cómo usarla en clase</h2>
      <ul>
        <li>Como curso cero: cada estudiante sigue el <RouterLink to="/itinerario">itinerario</RouterLink> a su ritmo, desde la lección que necesite.</li>
        <li>Como apoyo a una clase: cada lección, cada ejercicio y cada pieza tiene su propia dirección, que se puede compartir.</li>
        <li>En la pizarra digital: las partituras suenan y señalan lo que se oye, y las <RouterLink to="/analisis">piezas</RouterLink> se pueden analizar entre todos.</li>
        <li>Para trabajar en papel, el <RouterLink to="/cuaderno">cuaderno de ejercicios</RouterLink> genera hojas distintas cada vez, con sus soluciones aparte.</li>
      </ul>
      <h2>Privacidad</h2>
      <p>No hay registro, ni servidor que recoja datos, ni cookies de seguimiento. El progreso se guarda en el navegador y se puede borrar desde <RouterLink to="/progreso">Mi progreso</RouterLink>.</p>
      <h2>La música de los ejemplos</h2>
      <p>Los ejemplos a cuatro voces, los corales y las melodías de las lecciones se han escrito para esta web. Las piezas de Beethoven, Gruber, Pachelbel, Mozart y Bach son de dominio público, y la melodía de «Los peces en el río» es tradicional; sus acompañamientos están reducidos o escritos para el análisis. El sonido lo genera el propio navegador.</p>
    </section>
    <section class="prosa">
      <h2>Para seguir estudiando</h2>
      <p>El temario de Armonía II y la parte de frase y forma siguen el orden de temas de las unidades didácticas de Vicent Adsuara Mora. Las explicaciones y los ejemplos de esta web son propios.</p>
      <ul class="bibliografia">
        <li>Adsuara Mora, V. <em>Armonía 2.º</em>. Unidades didácticas.</li>
        <li>Caplin, W. E. (1998). <em>Classical Form</em>. Oxford University Press.</li>
        <li>De la Motte, D. <em>Armonía</em>. Idea Books.</li>
        <li>Gauldin, R. (2009). <em>La práctica armónica en la música tonal</em>. Akal.</li>
        <li>Kühn, C. <em>Tratado de la forma musical</em>. Idea Books.</li>
        <li>Piston, W. <em>Armonía</em>. SpanPress Universitaria.</li>
      </ul>
      <h2>Programas y tipografías</h2>
      <p>Vue y abcjs (licencia MIT), iconos de Lucide (licencia ISC), tipografías Instrument Sans e Instrument Serif (licencia OFL).</p>
    </section>
  </div>
</template>

<style>
.acerca { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 5rem; }
.bibliografia { list-style: none; padding: 0 !important; }
.bibliografia li { padding-left: 1.4rem; text-indent: -1.4rem; }
@media (max-width: 820px) { .acerca { grid-template-columns: minmax(0, 1fr); } }
</style>
