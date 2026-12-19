/**
 * Páginas públicas que se pueden ocultar desde el panel (Visualización).
 *
 * Fuera del registro quedan a propósito: la portada, las páginas legales
 * (aviso legal, privacidad, cookies, accesibilidad — obligatorias). Ocultar una página la retira del menú y hace que su URL
 * responda 404 a los visitantes; la administración sí puede seguir viéndola
 * para trabajar en ella.
 */
export interface PublicPageDef {
  /** Clave estable (se guarda en BD). */
  slug: string;
  label: string;
  /** Ruta pública. */
  path: string;
  /** Para qué sirve, en el panel. */
  hint: string;
}

/**
 * Secciones DENTRO de páginas que se pueden ocultar desde el panel. A
 * diferencia de las páginas, una sección oculta simplemente no se pinta (la
 * página sigue existiendo, sin 404) y puede nacer oculta por defecto
 * (defaultHidden) hasta que la administración decida mostrarla.
 */
export interface PublicSectionDef {
  /** Clave estable (comparte la tabla PageVisibility con las páginas). */
  slug: string;
  label: string;
  /**
   * Ruta CON ANCLA PROPIA, para el enlace «ver» del panel. Una sección oculta
   * retira su ruta del menú (getHiddenPaths): si fuera la de la página entera
   * («/formacion») o la de otro apartado del menú («/grupo#afiliacion»), se
   * llevaría por delante esa entrada. Lo vigila public-pages.test.ts.
   */
  path: string;
  hint: string;
  /** Estado cuando nadie ha tocado el interruptor todavía. */
  defaultHidden: boolean;
}

// Texto de ayuda común a las secciones que nacen ocultas porque su contenido
// por defecto era genérico o repetía otra parte de la web.
const SIN_CONTENIDO =
  "Oculta por defecto: su texto era provisional o repetía otra sección. Muéstrala cuando el grupo aporte contenido propio (Contenido → Páginas).";

// Ídem para lo que se ocultó porque ya está, entero, en otra página.
const REPETIDA = "Oculta por defecto para no repetir contenido.";

export const PUBLIC_SECTIONS: PublicSectionDef[] = [
  {
    slug: "seccion-proyectos",
    label: "Investigación (Proyectos)",
    path: "/investigacion#proyectos",
    hint: "Explorador de proyectos del grupo (se gestionan en Proyectos)",
    defaultHidden: false,
  },
  {
    slug: "inicio-accesos",
    label: "Inicio (accesos rápidos)",
    path: "/#accesos",
    hint: `Tarjetas de acceso a las secciones; repiten el menú. ${SIN_CONTENIDO}`,
    defaultHidden: true,
  },
  {
    slug: "inicio-recursos",
    label: "Inicio (franja del Aula de música)",
    path: "/#recursos",
    hint: "Presenta el recurso principal del grupo y enlaza con Recursos",
    defaultHidden: false,
  },
  {
    slug: "grupo-objetivos",
    label: "El grupo (Objetivos)",
    path: "/grupo#objetivos",
    hint: `Objetivos redactados a partir de la presentación. ${SIN_CONTENIDO}`,
    defaultHidden: true,
  },
  {
    slug: "transferencia-lineas",
    label: "Transferencia (líneas y servicios)",
    path: "/transferencia#lineas",
    hint: SIN_CONTENIDO,
    defaultHidden: true,
  },
  {
    slug: "transferencia-divulgacion",
    label: "Transferencia (divulgación)",
    path: "/transferencia#divulgacion",
    hint: SIN_CONTENIDO,
    defaultHidden: true,
  },
  {
    slug: "formacion-profesorado",
    label: "Formación (profesorado, TFG y TFM)",
    path: "/formacion#profesorado",
    hint: SIN_CONTENIDO,
    defaultHidden: true,
  },
  {
    slug: "formacion-movilidad",
    label: "Formación (estancias y movilidad)",
    path: "/formacion#movilidad",
    hint: SIN_CONTENIDO,
    defaultHidden: true,
  },
  {
    slug: "formacion-jornadas",
    label: "Formación (lista de jornadas del Seminario)",
    path: "/formacion#jornadas",
    hint: `Las jornadas ya están en Eventos, con su cartel y su programa. ${REPETIDA}`,
    defaultHidden: true,
  },
  {
    slug: "formacion-contacto",
    label: "Formación (franja final de contacto)",
    path: "/formacion#contactar",
    hint: `El apartado de Doctorado ya invita a escribir y enlaza con Contacto. ${REPETIDA}`,
    defaultHidden: true,
  },
  {
    slug: "eventos-contacto",
    label: "Eventos (franja final de contacto)",
    path: "/eventos#contactar",
    hint: `Contacto ya está en el menú. ${REPETIDA}`,
    defaultHidden: true,
  },
  {
    slug: "grupo-foto-sede",
    label: "El grupo (foto del Edificio Solís en Afiliación)",
    path: "/grupo#sede",
    hint: `La misma foto está en Contacto, donde acompaña al mapa. ${REPETIDA}`,
    defaultHidden: true,
  },
];

export const PUBLIC_PAGES: PublicPageDef[] = [
  {
    slug: "grupo",
    label: "El grupo",
    path: "/grupo",
    hint: "Presentación, objetivos, equipo y afiliación",
  },
  {
    slug: "investigacion",
    label: "Investigación",
    path: "/investigacion",
    hint: "Líneas de investigación y proyectos",
  },
  {
    slug: "publicaciones",
    label: "Publicaciones",
    path: "/publicaciones",
    hint: "Producción científica del grupo (se gestiona en Publicaciones)",
  },
  {
    slug: "transferencia",
    label: "Transferencia",
    path: "/transferencia",
    hint: "DIDEROT TransferLab, recursos y divulgación",
  },
  {
    slug: "formacion",
    label: "Formación",
    path: "/formacion",
    hint: "Doctorado, seminarios, estancias y formación del profesorado",
  },
  {
    slug: "recursos",
    label: "Recursos",
    path: "/recursos",
    hint: "Aula de música y otros materiales del grupo",
  },
  {
    slug: "eventos",
    label: "Eventos",
    path: "/eventos",
    hint: "Seminarios, jornadas y congresos",
  },
  {
    slug: "noticias",
    label: "Noticias",
    path: "/noticias",
    hint: "Actualidad del grupo",
  },
  {
    slug: "contacto",
    label: "Contacto",
    path: "/contacto",
    hint: "Correo, redes sociales, dirección y cómo llegar",
  },
];
