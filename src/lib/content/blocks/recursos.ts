import type { PageContentModule } from "./types";

/**
 * Contenido editable de «Recursos» (pageSlug "recursos"): materiales del
 * grupo para aprender y enseñar música. El principal es el Aula de música,
 * una aplicación propia que vive en /recursos/aula-de-musica (carpeta
 * aula-musica/ del repositorio).
 *
 * La lista «list:otros» nace vacía: cuando el grupo publique más recursos se
 * añaden desde el panel y la sección aparece sola.
 */
const AULA = "/recursos/aula-de-musica";

export const content: PageContentModule = {
  blocks: {
    pageSlug: "recursos",
    label: "Recursos",
    blocks: [
      {
        blockKey: "intro",
        title: "Recursos: párrafo de cabecera",
        defaultContent: `<p>Materiales del grupo para aprender y enseñar música, en abierto y sin registro.</p>`,
      },
      {
        blockKey: "aula-texto",
        title: "Aula de música: descripción",
        defaultContent: `<p>Un curso completo, desde leer la primera nota hasta analizar una modulación. Las partituras suenan, los ejercicios se generan y se corrigen al momento, y las piezas tienen huecos para poner los acordes, las cadencias y las frases.</p>
<p>Nace del diagnóstico inicial y del curso cero que Javier F. Merchán Sánchez-Jara creó para sus estudiantes del Grado en Maestro.</p>`,
      },
      {
        blockKey: "clase",
        title: "Aula de música: cómo usarla en clase",
        defaultContent: `<p><strong>Al empezar el curso</strong>, cada estudiante hace el diagnóstico y entrega el informe, que puede copiar o guardar en PDF.</p>
<p><strong>Durante unas semanas</strong> sigue su plan: las lecciones y los ejercicios que el diagnóstico le recomienda.</p>
<p><strong>Al terminar</strong>, lo repite. El informe compara el primer resultado con el último.</p>`,
      },
    ],
  },
  lists: [
    {
      pageSlug: "recursos",
      blockKey: "list:aula",
      title: "Aula de música: qué tiene (con enlace a cada parte)",
      itemLabel: "apartado",
      fields: [
        { key: "titulo", label: "Título", type: "text" },
        { key: "texto", label: "Texto", type: "textarea" },
        { key: "enlace", label: "Enlace", type: "url", hint: "vacío = sin enlace" },
      ],
      defaultItems: [
        {
          titulo: "Itinerario",
          texto: "Cuatro cursos encadenados: lenguaje musical, armonía I y II, y frase, forma y análisis.",
          enlace: `${AULA}#/itinerario`,
        },
        {
          titulo: "Práctica",
          texto: "Lectura, oído, cifrado, cadencias y errores de conducción de voces. Ninguna ronda es igual a la anterior.",
          enlace: `${AULA}#/practica`,
        },
        {
          titulo: "Análisis",
          texto: "De la «Oda a la alegría» a un coral cromático, con pistas graduales y un comentario final.",
          enlace: `${AULA}#/analisis`,
        },
        {
          titulo: "Historia de la música",
          texto: "Diez capítulos, de la Antigüedad a la música popular urbana y la tradicional española.",
          enlace: `${AULA}#/historia`,
        },
        {
          titulo: "Diagnóstico",
          texto: "Veinticinco preguntas para saber por dónde empezar, con un plan personal y un informe.",
          enlace: `${AULA}#/diagnostico`,
        },
        {
          titulo: "Cuaderno imprimible",
          texto: "Hojas de ejercicios distintas cada vez, con las soluciones aparte.",
          enlace: `${AULA}#/cuaderno`,
        },
      ],
    },
    {
      pageSlug: "recursos",
      blockKey: "list:otros",
      title: "Otros recursos del grupo (vacío = la sección no aparece)",
      itemLabel: "recurso",
      fields: [
        { key: "titulo", label: "Título", type: "text" },
        { key: "texto", label: "Qué es y para quién", type: "textarea" },
        { key: "enlace", label: "Enlace", type: "url" },
      ],
      defaultItems: [],
    },
  ],
  blocksEn: {
    "recursos:intro": `<p>Materials by the group for learning and teaching music, openly available and with no sign-up.</p>`,
    "recursos:aula-texto": `<p>A complete course, from reading your first note to analysing a modulation. The scores play, the exercises are generated and marked on the spot, and the pieces have gaps to fill in with chords, cadences and phrases. It is in Spanish.</p>
<p>It grew out of the initial diagnostic test and foundation course that Javier F. Merchán Sánchez-Jara created for his students on the Primary Education degree.</p>`,
    "recursos:clase": `<p><strong>At the start of the course</strong>, each student takes the diagnostic test and hands in the report, which can be copied or saved as a PDF.</p>
<p><strong>Over a few weeks</strong> they follow their plan: the lessons and exercises the test recommends.</p>
<p><strong>At the end</strong>, they take it again. The report compares the first result with the latest one.</p>`,
  },
  listsEn: {
    "recursos:list:aula": [
      {
        titulo: "Lessons",
        texto: "Four linked courses: music theory, harmony I and II, and phrase, form and analysis.",
        enlace: `${AULA}#/itinerario`,
      },
      {
        titulo: "Practice",
        texto: "Reading, ear training, chord labelling, cadences and voice-leading errors. No two rounds are the same.",
        enlace: `${AULA}#/practica`,
      },
      {
        titulo: "Analysis",
        texto: "From the “Ode to Joy” to a chromatic chorale, with step-by-step hints and a closing commentary.",
        enlace: `${AULA}#/analisis`,
      },
      {
        titulo: "History of music",
        texto: "Ten chapters, from Antiquity to urban popular music and Spanish traditional music.",
        enlace: `${AULA}#/historia`,
      },
      {
        titulo: "Diagnostic test",
        texto: "Twenty-five questions to find out where to start, with a personal plan and a report.",
        enlace: `${AULA}#/diagnostico`,
      },
      {
        titulo: "Printable workbook",
        texto: "Exercise sheets that change every time, with separate answers.",
        enlace: `${AULA}#/cuaderno`,
      },
    ],
    "recursos:list:otros": [],
  },
};
