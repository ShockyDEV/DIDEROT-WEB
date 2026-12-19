// Lo que identifica a la web, en un solo sitio para poder cambiarlo.
export const SITIO = {
  nombre: 'Aula de música',
  lema: 'Lenguaje musical, armonía, análisis e historia de la música',
  grupo: 'Grupo de investigación DIDEROT',
  universidad: 'Universidad de Salamanca',
  // Dentro de la web de DIDEROT se vuelve a su página de Recursos; una copia
  // suelta, en otro servidor, enlaza con la dirección completa.
  webGrupo: 'https://diderot.usal.es',
  vuelta: import.meta.env?.BASE_URL?.startsWith('/recursos/') ? '/recursos' : 'https://diderot.usal.es/recursos',
}

export const AREAS = {
  lenguaje: { nombre: 'Lenguaje musical', color: 'var(--a-lenguaje)' },
  armonia: { nombre: 'Armonía', color: 'var(--a-armonia)' },
  analisis: { nombre: 'Análisis', color: 'var(--a-analisis)' },
  historia: { nombre: 'Historia', color: 'var(--a-historia)' },
  practica: { nombre: 'Práctica', color: 'var(--a-practica)' },
}
