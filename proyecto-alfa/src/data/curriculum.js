// What the curriculum asks of a "situación de aprendizaje", and where it names
// traditional music and oral-tradition texts. Nothing here is from memory:
// every line was read in the official text (BOE for the two royal decrees;
// BOCYL no. 190 of 30-09-2022 for the two decrees of Castilla y León) and
// carries its reference, so that a teacher can check it.
//
// The minutes of the project speak of "secuencias didácticas". Under the
// current law the unit a teacher plans is the "situación de aprendizaje"; the
// decrees keep "secuencia didáctica" for the way it unfolds in class (the
// three phases below). The web follows the decrees.

export const SOURCES = {
  lomloe: {
    name: 'Ley Orgánica 3/2020 (LOMLOE)',
    note: 'Modifica la Ley Orgánica 2/2006, de Educación.',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2020-17264',
  },
  rd157: {
    name: 'Real Decreto 157/2022, de 1 de marzo',
    note: 'Ordenación y enseñanzas mínimas de la Educación Primaria. Define la situación de aprendizaje (art. 2.f) y da orientaciones (anexo III).',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-3296',
  },
  rd217: {
    name: 'Real Decreto 217/2022, de 29 de marzo',
    note: 'Ordenación y enseñanzas mínimas de la Educación Secundaria Obligatoria. Define la situación de aprendizaje (art. 2.f) y da orientaciones (anexo III).',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-4975',
  },
  d38: {
    name: 'Decreto 38/2022, de 29 de septiembre',
    note: 'Ordenación y currículo de la educación primaria en Castilla y León. Situaciones de aprendizaje: art. 14 y anexo II.C.',
    url: 'https://www.educa.jcyl.es/es/informacion/sistema-educativo/educacion-primaria/educacion-primaria-ordenacion-curriculo',
  },
  d39: {
    name: 'Decreto 39/2022, de 29 de septiembre',
    note: 'Ordenación y currículo de la educación secundaria obligatoria en Castilla y León. Situaciones de aprendizaje: art. 14 y anexo II.C.',
    url: 'https://www.educa.jcyl.es/es/informacion/sistema-educativo/educacion-secundaria-obligatoria/educacion-secundaria-obligatoria-ordenacion-curriculo',
  },
}

// Art. 14.1 of both decrees, in our words (the text is the same in the two)
export const DEFINITION = 'Un conjunto de momentos, circunstancias y escenarios, alineados con las competencias clave y las competencias específicas, en los que el alumnado resuelve actividades y tareas secuenciadas movilizando contenidos.'

// Art. 14.2 of both decrees: what every situation must be
export const CONDITIONS = [
  { key: 'global', label: 'Globalizada', text: 'Incluye contenidos de varios bloques.' },
  { key: 'engaging', label: 'Estimulante', text: 'Tiene interés para el alumnado.' },
  { key: 'meaningful', label: 'Significativa', text: 'Parte de lo que el alumnado ya sabe, en contextos cotidianos.' },
  { key: 'inclusive', label: 'Inclusiva', text: 'Todo el alumnado puede acceder a ella, a su ritmo y con su estilo de aprendizaje.' },
]

// Annex II.C of both decrees, "Indicaciones para el desarrollo de la secuencia
// didáctica o de aprendizaje": the three phases, with the question each asks
export const PHASES = [
  { key: 'motivation', label: 'Motivación', question: '¿Qué sabemos?', text: 'Se despierta el interés y se activa lo que el alumnado ya sabe: hipótesis, preguntas, primeras ideas.' },
  { key: 'development', label: 'Desarrollo', question: '¿Qué queremos saber?', text: 'Se observa, se investiga, se experimenta y se explora para resolver el reto.' },
  { key: 'closing', label: 'Cierre o síntesis', question: '¿Qué hemos aprendido?', text: 'Se hace el producto final, se comparte y se reflexiona sobre lo aprendido.' },
]

// Annex II.C of both decrees, "La estructura general de una situación de
// aprendizaje debe contemplar los apartados siguientes". The keys of the
// fields are the keys of `teacher` in data/situations.js.
// `{unit}` is "área" in Primaria and "materia" in ESO.
export const STRUCTURE = [
  { key: 'context', title: 'Título y contextualización', fields: [
    { key: 'challenge', label: 'Reto o problema' },
    { key: 'description', label: 'Descripción' },
    { key: 'motivation', label: 'Motivación' },
    { key: 'product', label: 'Producto final' },
  ] },
  { key: 'curriculum', title: 'Fundamentación curricular', fields: [
    { key: 'goals', label: 'Objetivos de etapa a los que contribuye' },
    { key: 'descriptors', label: 'Descriptores operativos del Perfil de salida' },
    { key: 'competences', label: 'Competencias específicas' },
    { key: 'criteria', label: 'Criterios de evaluación' },
    { key: 'contents', label: 'Contenidos de {unit}' },
    { key: 'transversal', label: 'Contenidos transversales' },
  ] },
  { key: 'method', title: 'Metodología', fields: [
    { key: 'methods', label: 'Métodos: estilos, estrategias y técnicas' },
    { key: 'grouping', label: 'Organización del alumnado y agrupamientos' },
    { key: 'schedule', label: 'Cronograma y organización del tiempo' },
    { key: 'space', label: 'Organización del espacio' },
    { key: 'resources', label: 'Materiales y recursos' },
  ] },
  // the activities are the three phases: they are not a field of `teacher`
  { key: 'plan', title: 'Planificación de actividades y tareas', fields: [] },
  { key: 'diversity', title: 'Atención a las diferencias individuales', fields: [
    { key: 'diversity', label: 'Medidas, siguiendo el Diseño Universal para el Aprendizaje' },
  ] },
  { key: 'assessment', title: 'Proceso de evaluación', fields: [
    { key: 'indicators', label: 'Indicadores de logro' },
    { key: 'tools', label: 'Técnicas e instrumentos de evaluación' },
    { key: 'grading', label: 'Criterios y herramientas de calificación' },
    { key: 'moments', label: 'Momentos en que se evalúa' },
    { key: 'agents', label: 'Agentes evaluadores' },
  ] },
  { key: 'review', title: 'Valoración de la situación de aprendizaje', fields: [
    { key: 'review', label: 'Cómo se valora la propia situación' },
  ] },
]

// What annex II.C says about some of those fields, in our words. The teacher's
// part shows it next to a field while the team has not written it.
export const GUIDANCE = {
  grouping: 'El anexo pide combinar agrupamientos: trabajo individual, por parejas, en pequeño grupo y en gran grupo.',
  resources: 'El anexo pide recursos auténticos, en distintos soportes y formatos.',
  diversity: 'Los tres principios del DUA: varias formas de presentar la información, varias formas de que el alumnado actúe y se exprese, y varias formas de implicarse y participar.',
  indicators: 'Los indicadores de logro subdividen los criterios de evaluación.',
  moments: 'La evaluación es continua, durante toda la secuencia, para poder ajustarla.',
  agents: 'Evalúa el docente (heteroevaluación) y el alumnado se inicia en la autoevaluación y la coevaluación.',
  review: 'Se valora si los elementos curriculares estaban bien definidos, cómo se ha desarrollado la situación, su impacto y la satisfacción de quienes han participado.',
}

// Each stage as the web needs it: how it is called, which decree rules it and
// where the songs fit. `hooks` are the places where the curriculum of
// Castilla y León names traditional music or oral tradition: they are the
// footholds for the team that writes each situation, not a choice made for it.
// They are quoted word for word, with […] where something is left out.
// `field` is the field of the situation each one helps to write (STRUCTURE).
export const FRAMEWORK = {
  primaria: {
    label: 'Primaria',
    courses: '5.º y 6.º de Primaria',
    unit: 'área',
    decree: 'd38',
    royal: 'rd157',
    // annex II.C: "ámbitos de desarrollo"
    scopes: ['personal', 'familiar', 'social', 'educativo'],
    goal: {
      ref: 'Decreto 38/2022, art. 6.a',
      text: 'Conocer y valorar los aspectos básicos de la cultura, tradiciones y valores de la sociedad de Castilla y León.',
    },
    areas: {
      'Música y Danza': {
        when: '5.º y 6.º',
        hooks: [
          { field: 'contents', ref: 'Contenidos · bloque A, Recepción, análisis y reflexión · 5.º y 6.º', text: 'Los instrumentos populares de Castilla y León, de otras regiones y culturas […]' },
          { field: 'contents', ref: 'Contenidos · bloque B, Experimentación, creación e interpretación · 5.º y 6.º', text: 'Repertorio de piezas vocales e instrumentales, danzas y coreografías […] que incluya las tradicionales de Castilla y León.' },
        ],
      },
      'Lengua Castellana y Literatura': {
        when: '5.º y 6.º',
        hooks: [
          { field: 'contents', ref: 'Contenidos · bloque C, Educación literaria · 5.º y 6.º', text: 'Lectura de refranes, retahílas, adivinanzas, trabalenguas y textos de tradición oral.' },
          { field: 'criteria', ref: 'Criterio de evaluación 8.2 · 5.º y 6.º', text: 'Realizar lecturas de […] textos de tradición oral, en diferentes soportes y formatos, con entonación y musicalidad […]' },
        ],
      },
    },
  },
  eso: {
    label: 'ESO',
    courses: 'ESO',
    unit: 'materia',
    decree: 'd39',
    royal: 'rd217',
    scopes: ['personal', 'social', 'profesional', 'educativo'],
    goal: {
      ref: 'Decreto 39/2022, art. 6.a',
      text: 'Conocer, analizar y valorar los aspectos de la cultura, tradiciones y valores de la sociedad de Castilla y León.',
    },
    areas: {
      Música: {
        // art. 15 and 16 of the decree
        when: '2.º, y 3.º y 4.º para quien la elige',
        hooks: [
          { field: 'competences', ref: 'Competencia específica 1, en su descripción', text: '[…] la diversidad de músicas de tradición oral y popular, particularmente las de nuestra Comunidad Autónoma […]' },
          { field: 'contents', ref: 'Contenidos · bloque C, Contextos y culturas · 2.º y 3.º', text: 'Las músicas tradicionales en España y su diversidad cultural, en particular de Castilla y León. Instrumentos, canciones, danzas y bailes.' },
          { field: 'contents', ref: 'Contenidos · bloque B, Interpretación, improvisación y creación escénica · 3.º', text: 'Interpretación y práctica de piezas instrumentales, vocales y danzas españolas, en particular de Castilla y León […]' },
          { field: 'criteria', ref: 'Criterio de evaluación 1.1 · 2.º', text: 'Apreciar la importancia de la conservación y transmisión del patrimonio musical y dancístico internacional, nacional y autonómico […]' },
        ],
      },
      'Lengua Castellana y Literatura': {
        when: '1.º a 4.º',
        // read in full: the ESO curriculum of this subject has no line on oral tradition
        note: 'El currículo de Lengua de ESO no nombra la tradición oral de forma expresa. Las canciones entran por la educación literaria y por las hablas de Castilla y León.',
        hooks: [
          { field: 'competences', ref: 'Competencia específica 8', text: 'Leer, interpretar y valorar obras o fragmentos literarios del patrimonio nacional y universal […]' },
          { field: 'contents', ref: 'Contenidos · bloque C, Educación literaria · 2.º', text: 'La lírica. El ritmo y la rima. Métrica. Versos y estrofas.' },
          { field: 'contents', ref: 'Contenidos · bloque A, Las lenguas y sus hablantes · 2.º', text: 'Las lenguas y dialectos en Castilla y León.' },
        ],
      },
    },
  },
}

export const areasOf = (stage) => Object.keys(FRAMEWORK[stage]?.areas || {})
// Where the curriculum of an area gives a foothold for a field of a situation
export const hooksFor = (stage, area, field) => (FRAMEWORK[stage]?.areas[area]?.hooks || []).filter((hook) => hook.field === field)
export const fieldKeys = () => STRUCTURE.flatMap((section) => section.fields.map((field) => field.key))
