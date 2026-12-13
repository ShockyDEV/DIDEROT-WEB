import type { PageContentModule } from "./types";

/**
 * Contenido editable de «Eventos» (pageSlug "eventos"). Los eventos en sí
 * (título, fechas, lugar, cartel, crónica…) se gestionan en el panel →
 * Eventos; aquí solo quedan los textos fijos de la página.
 */
export const content: PageContentModule = {
  blocks: {
    pageSlug: "eventos",
    label: "Eventos",
    blocks: [
      {
        blockKey: "intro",
        title: "Eventos — párrafo de cabecera",
        defaultContent: `<p>Seminarios, jornadas, congresos, conciertos y talleres organizados por DIDEROT o con participación del grupo.</p>`,
      },
      {
        blockKey: "seminario",
        title: "Eventos — línea del Seminario Internacional (enlaza a Formación; vacío = ocultar)",
        defaultContent: `<p>Tres de estos eventos son las jornadas de su primera edición (2026).</p>`,
      },
    ],
  },
  lists: [],
  blocksEn: {
    "eventos:intro": `<p>Seminars, study days, conferences, concerts and workshops organised by DIDEROT or with the group's participation.</p>`,
    "eventos:seminario": `<p>Three of these events are the sessions of its first edition (2026).</p>`,
  },
  listsEn: {},
};
