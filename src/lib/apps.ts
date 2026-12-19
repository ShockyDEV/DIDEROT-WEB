/**
 * Aplicaciones que viven dentro de este sitio pero no son páginas de Next:
 * webs estáticas en Vue que se sirven desde public/ (ver next.config.js).
 * Solo existen en español, así que sus enlaces nunca llevan el prefijo /en,
 * y se enlazan con <a>, no con <Link>.
 */
export const AULA_MUSICA = "/recursos/aula-de-musica";
export const PROYECTO_ALFA = "/proyecto-alfa";

const APPS = [PROYECTO_ALFA, AULA_MUSICA];

/** ¿Lleva esta ruta a una de esas aplicaciones (o a una de sus pantallas)? */
export function isAppPath(path: string): boolean {
  const base = path.split(/[?#]/)[0].replace(/\/+$/, "");
  return APPS.some((app) => base === app || base.startsWith(`${app}/`));
}
