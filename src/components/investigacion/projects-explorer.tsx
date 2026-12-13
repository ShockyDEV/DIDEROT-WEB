"use client";

import { useId, useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, Search, Star } from "lucide-react";
import { buttonClassName } from "@/components/ui/button";
import { Gota } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locale";
import type { PublicProject } from "@/lib/projects-service";

const PAGE_SIZE = 12;

// Color de la gota que marca cada ámbito (texto + marcador, sin píldora).
const SCOPE_COLORS: Record<string, string> = {
  Europeo: "text-[#1D4ED8] dark:text-blue-300",
  Internacional: "text-[#0F766E] dark:text-teal-300",
  Nacional: "text-[#B91C1C] dark:text-red-300",
  Autonómico: "text-[#A16207] dark:text-amber-300",
  Institucional: "text-diderot-violet",
  Local: "text-gray-500",
};

/**
 * Etiquetas de ámbito en inglés SOLO para mostrar: los valores de datos
 * (p.scope) y el filtrado siguen usando el texto español de la BD.
 */
const SCOPE_EN: Record<string, string> = {
  Europeo: "European",
  Internacional: "International",
  Nacional: "National",
  Autonómico: "Regional",
  Institucional: "Institutional",
  Local: "Local",
};

// Textos fijos de la interfaz en ambos idiomas (los datos de cada proyecto
// llegan ya localizados desde projects-service).
const T = {
  es: {
    placeholder: "Título, acrónimo, IP o financiador…",
    buscarAria: "Buscar proyectos",
    proyecto: "proyecto",
    proyectos: "proyectos",
    enCursoContador: "en curso",
    estadoAria: "Filtrar por estado",
    ambitoAria: "Filtrar por ámbito",
    chipTodos: "Todos",
    chipEnCurso: "En curso",
    chipFinalizados: "Finalizados",
    todosAmbitos: "Todos los ámbitos",
    ordenar: "Ordenar",
    ordenRecientes: "Más recientes",
    ordenAntiguos: "Más antiguos",
    ordenTitulo: "Título (A–Z)",
    limpiarFiltros: "Limpiar filtros",
    vacio:
      "Ningún proyecto coincide con la búsqueda. Prueba con otros términos o limpia los filtros.",
    financiacion: "Financiación",
    ip: "IP",
    ipTitle: "Investigador/a principal",
    referencia: "Referencia",
    enCursoBadge: "En curso",
    comienza: (anio: number) => `Comienza en ${anio}`,
    grupoEnCurso: "En curso",
    grupoEnCursoYProximos: "En curso y próximos",
    grupoFinalizados: "Finalizados",
    masDatos: "Más datos",
    destacado: "Destacado",
    web: "Web del proyecto",
    fichaPortal: "Ficha en el Portal",
    logoDe: (n: string) => `Logotipo de ${n}`,
    mostrarMas: "Mostrar más",
    restante: "restante",
    restantes: "restantes",
  },
  en: {
    placeholder: "Title, acronym, PI or funder…",
    buscarAria: "Search projects",
    proyecto: "project",
    proyectos: "projects",
    enCursoContador: "ongoing",
    estadoAria: "Filter by status",
    ambitoAria: "Filter by scope",
    chipTodos: "All",
    chipEnCurso: "Ongoing",
    chipFinalizados: "Completed",
    todosAmbitos: "All scopes",
    ordenar: "Sort by",
    ordenRecientes: "Most recent",
    ordenAntiguos: "Oldest",
    ordenTitulo: "Title (A–Z)",
    limpiarFiltros: "Clear filters",
    vacio:
      "No projects match your search. Try other terms or clear the filters.",
    financiacion: "Funding",
    ip: "PI",
    ipTitle: "Principal investigator",
    referencia: "Reference",
    enCursoBadge: "Ongoing",
    comienza: (anio: number) => `Starts in ${anio}`,
    grupoEnCurso: "Ongoing",
    grupoEnCursoYProximos: "Ongoing and upcoming",
    grupoFinalizados: "Completed",
    masDatos: "More details",
    destacado: "Featured",
    web: "Project website",
    fichaPortal: "Research Portal record",
    logoDe: (n: string) => `${n} logo`,
    mostrarMas: "Show more",
    restante: "remaining",
    restantes: "remaining",
  },
} as const;

type Estado = "todos" | "curso" | "finalizados";
type Orden = "recientes" | "antiguos" | "titulo";

function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/** Fichas del Portal de Producción Científica de la USAL. */
const PORTAL = "https://produccioncientifica.usal.es/";

const enlaceClass =
  "link-sub inline-flex min-h-6 items-center gap-1 rounded-sm text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diderot-violet focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card";

/**
 * Título sin el acrónimo inicial cuando ya se muestra aparte
 * («EA-DIGIFOLK: An European…» → «An European…»).
 */
function tituloSinAcronimo(p: PublicProject): string {
  if (!p.acronym) return p.title;
  const escaped = p.acronym.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rest = p.title.replace(new RegExp(`^${escaped}\\s*[:–—-]\\s*`, "i"), "");
  return rest.trim() ? rest : p.title;
}

/** «2023–2026», un solo año o, sin años, el periodo en texto. */
function periodo(p: PublicProject): string | null {
  if (p.startYear && p.endYear) {
    return p.startYear === p.endYear
      ? String(p.startYear)
      : `${p.startYear}–${p.endYear}`;
  }
  if (p.endYear || p.startYear) return String(p.endYear ?? p.startYear);
  return p.period;
}

/**
 * Explorador de proyectos: búsqueda instantánea (título, acrónimo,
 * referencia, IP, financiador, resumen), filtros por estado (en curso /
 * finalizados) y ámbito, orden y «mostrar más». Los datos vienen del panel
 * (Proyectos); solo se listan los marcados como visibles.
 *
 * Los proyectos vigentes llevan ficha completa; los finalizados, una línea
 * (periodo, nombre, financiación y enlaces) con el resto en «Más datos»: la
 * página deja de ser una pared de trece fichas iguales.
 */
export function ProjectsExplorer({
  projects,
  currentYear,
  locale = "es",
}: Readonly<{
  projects: PublicProject[];
  currentYear: number;
  locale?: Locale;
}>) {
  const [query, setQuery] = useState("");
  const [estado, setEstado] = useState<Estado>("todos");
  const [scope, setScope] = useState<string>("todos");
  const [orden, setOrden] = useState<Orden>("recientes");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const ordenId = useId();
  const t = T[locale];
  // Ámbitos: en inglés solo cambia el texto mostrado, nunca el valor filtrado.
  const scopeLabel = (s: string) => (locale === "en" ? (SCOPE_EN[s] ?? s) : s);
  const enCurso = (p: PublicProject) =>
    p.endYear !== null && p.endYear >= currentYear;
  const finalizado = (p: PublicProject) =>
    p.endYear !== null && p.endYear < currentYear;
  // Concedido pero aún sin empezar: es vigente, pero no «en curso».
  const proximo = (p: PublicProject) =>
    p.startYear !== null && p.startYear > currentYear;

  const scopes = useMemo(
    () =>
      [...new Set(projects.map((p) => p.scope).filter(Boolean))] as string[],
    [projects],
  );

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    const list = projects.filter((p) => {
      if (estado === "curso" && !enCurso(p)) return false;
      if (estado === "finalizados" && !finalizado(p)) return false;
      if (scope !== "todos" && p.scope !== scope) return false;
      if (q) {
        const hay = normalize(
          [p.title, p.acronym, p.reference, p.ip, p.funder, p.summary]
            .filter(Boolean)
            .join(" "),
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    // El servicio ya entrega «más recientes primero» (año de fin desc).
    if (orden === "antiguos") {
      return [...list].sort(
        (a, b) =>
          (a.startYear ?? a.endYear ?? 9999) - (b.startYear ?? b.endYear ?? 9999) ||
          a.title.localeCompare(b.title, locale),
      );
    }
    if (orden === "titulo") {
      return [...list].sort((a, b) =>
        (a.acronym ?? a.title).localeCompare(b.acronym ?? b.title, locale, {
          sensitivity: "base",
        }),
      );
    }
    return list;
    // enCurso depende solo de currentYear.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects, query, estado, scope, orden, currentYear, locale]);

  // Si solo quedarían unos pocos detrás del «Mostrar más», se enseñan ya.
  const shown = filtered.slice(0, filtered.length - visible <= 3 ? filtered.length : visible);
  const restantes = filtered.length - shown.length;
  const activos = projects.filter((p) => enCurso(p) && !proximo(p)).length;
  const vigentes = shown.filter((p) => !finalizado(p));
  const cerrados = shown.filter(finalizado);
  // Con los dos grupos a la vista, cada uno lleva su rótulo y los títulos de
  // los proyectos bajan un nivel.
  const dosGrupos = vigentes.length > 0 && cerrados.length > 0;
  const Titulo = dosGrupos ? "h4" : "h3";
  const enlaces = (p: PublicProject) =>
    p.url || p.portalUrl ? (
      <>
        {p.url ? (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className={enlaceClass}>
            {p.url.startsWith(PORTAL) ? t.fichaPortal : t.web}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
        {p.portalUrl && p.portalUrl !== p.url ? (
          <a href={p.portalUrl} target="_blank" rel="noopener noreferrer" className={enlaceClass}>
            {t.fichaPortal}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </>
    ) : null;
  const rotuloGrupo = (texto: string, n: number) => (
    <h3 className="mb-6 flex items-baseline gap-3 text-xl font-semibold tracking-tight text-gray-900">
      {texto}
      <span className="font-serif text-lg font-normal italic tabular-nums text-gray-500">{n}</span>
    </h3>
  );
  const hayFiltros =
    query.trim() !== "" || estado !== "todos" || scope !== "todos";

  function resetPage() {
    setVisible(PAGE_SIZE);
  }

  return (
    <div>
      {/* Búsqueda + orden + resumen */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[380px]">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetPage();
            }}
            placeholder={t.placeholder}
            aria-label={t.buscarAria}
            className="h-11 w-full rounded-md border border-gray-300 bg-surface-card pl-10 pr-4 text-sm text-gray-900 outline-none transition-colors focus:border-diderot-violet focus:ring-2 focus:ring-diderot-violet/25"
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex items-center gap-2">
            <label htmlFor={ordenId} className="text-sm text-gray-500">
              {t.ordenar}
            </label>
            <select
              id={ordenId}
              value={orden}
              onChange={(e) => {
                setOrden(e.target.value as Orden);
                resetPage();
              }}
              className="h-9 rounded-md border border-gray-300 bg-surface-card px-3 text-sm text-gray-700 outline-none transition-colors focus:border-diderot-violet focus:ring-2 focus:ring-diderot-violet/25"
            >
              <option value="recientes">{t.ordenRecientes}</option>
              <option value="antiguos">{t.ordenAntiguos}</option>
              <option value="titulo">{t.ordenTitulo}</option>
            </select>
          </div>
          <p className="text-sm text-gray-500" aria-live="polite">
            <strong className="tabular-nums text-gray-900">{filtered.length}</strong>{" "}
            {filtered.length === 1 ? t.proyecto : t.proyectos}
            {!hayFiltros && activos > 0 ? (
              <span>
                , <span className="tabular-nums">{activos}</span> {t.enCursoContador}
              </span>
            ) : null}
          </p>
        </div>
      </div>

      {/* Filtros: pestañas de texto con el indicador que se traza debajo */}
      <div className="tabs mb-8 items-end">
        <div role="group" aria-label={t.estadoAria} className="flex flex-wrap gap-x-5">
          {(
            [
              ["todos", t.chipTodos],
              ["curso", t.chipEnCurso],
              ["finalizados", t.chipFinalizados],
            ] as Array<[Estado, string]>
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={estado === value}
              onClick={() => {
                setEstado(value);
                resetPage();
              }}
              className="tab"
            >
              {label}
            </button>
          ))}
        </div>
        {scopes.length > 1 ? (
          <>
            <span className="mb-2.5 hidden h-4 w-px self-end bg-gray-300 sm:block" aria-hidden="true" />
            <div role="group" aria-label={t.ambitoAria} className="flex flex-wrap gap-x-5">
              <button
                type="button"
                aria-pressed={scope === "todos"}
                onClick={() => {
                  setScope("todos");
                  resetPage();
                }}
                className="tab"
              >
                {t.todosAmbitos}
              </button>
              {scopes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={scope === s}
                  onClick={() => {
                    setScope(scope === s ? "todos" : s);
                    resetPage();
                  }}
                  className="tab"
                >
                  <Gota className={SCOPE_COLORS[s] ?? "text-gray-500"} />
                  {scopeLabel(s)}
                </button>
              ))}
            </div>
          </>
        ) : null}
        {hayFiltros ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setEstado("todos");
              setScope("todos");
              resetPage();
            }}
            className="link-sub mb-2 ml-auto self-end rounded-sm text-[13px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diderot-violet"
          >
            {t.limpiarFiltros}
          </button>
        ) : null}
      </div>

      {/* Resultados */}
      {shown.length === 0 ? (
        <p className="note border-y border-gray-200 py-10 text-center text-base">{t.vacio}</p>
      ) : null}

      {/* Vigentes: ficha completa */}
      {vigentes.length > 0 ? (
        <>
          {dosGrupos
            ? rotuloGrupo(
                vigentes.some(proximo) ? t.grupoEnCursoYProximos : t.grupoEnCurso,
                vigentes.length,
              )
            : null}
          <ul className="grid list-none grid-cols-1 gap-x-10 gap-y-12 p-0 md:grid-cols-2">
            {vigentes.map((p, i) => {
              const fechas = periodo(p);
              // Con un número impar de fichas, la última ocupa las dos columnas
              // en lugar de quedarse huérfana.
              const ultimaSola = i === vigentes.length - 1 && vigentes.length % 2 === 1;
              return (
                <li key={p.id} className={cn(ultimaSola && "md:col-span-2")}>
                  <article
                    className={cn(
                      "flex h-full flex-col pt-5",
                      p.featured ? "border-t-2 border-diderot-gold" : "border-t border-gray-300",
                    )}
                  >
                    {/* Ámbito, estado y destacado: texto con marcador, sin píldoras */}
                    <p className="mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      {p.scope ? (
                        <span className="status">
                          <Gota className={SCOPE_COLORS[p.scope] ?? "text-gray-500"} />
                          {scopeLabel(p.scope)}
                        </span>
                      ) : null}
                      {proximo(p) && p.startYear !== null ? (
                        <span className="status">
                          <Gota className="text-diderot-violet" />
                          {t.comienza(p.startYear)}
                        </span>
                      ) : enCurso(p) ? (
                        <span className="status">
                          <Gota className="text-[#15803D] dark:text-emerald-300" />
                          {t.enCursoBadge}
                        </span>
                      ) : null}
                      {p.featured ? (
                        <span className="status text-diderot-amber">
                          <Star className="h-3.5 w-3.5 self-center fill-current" aria-hidden="true" />
                          {t.destacado}
                        </span>
                      ) : null}
                    </p>

                    {p.image ? (
                      // Placa blanca fija: los logotipos deben verse igual en
                      // tema claro y oscuro (como los de grupos en el IUCE).
                      <div className="mb-3 flex h-14 w-fit max-w-full items-center rounded bg-white px-3 ring-1 ring-gray-200">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt={t.logoDe(p.acronym ?? p.title)}
                          loading="lazy"
                          className="max-h-10 max-w-[180px] object-contain"
                        />
                      </div>
                    ) : null}

                    <Titulo>
                      {p.acronym ? (
                        <span className="block text-lg font-bold tracking-tight text-ink">
                          {p.acronym}
                        </span>
                      ) : null}
                      <span
                        className={cn(
                          "block max-w-[60ch] font-semibold leading-snug text-gray-900",
                          p.acronym ? "mt-0.5 text-[15px]" : "text-base",
                        )}
                      >
                        {tituloSinAcronimo(p)}
                      </span>
                    </Titulo>

                    {p.summary ? (
                      <p className="mt-2.5 max-w-[75ch] text-sm leading-relaxed text-gray-600">
                        {p.summary}
                      </p>
                    ) : null}

                    {p.funder || p.ip || p.reference ? (
                      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[13px] leading-snug">
                        {p.funder ? (
                          <>
                            <dt className="data-label">{t.financiacion}</dt>
                            <dd className="text-gray-700">{p.funder}</dd>
                          </>
                        ) : null}
                        {p.ip ? (
                          <>
                            <dt className="data-label">
                              <abbr title={t.ipTitle} className="no-underline">
                                {t.ip}
                              </abbr>
                            </dt>
                            <dd className="text-gray-700">{p.ip}</dd>
                          </>
                        ) : null}
                        {p.reference ? (
                          <>
                            <dt className="data-label">{t.referencia}</dt>
                            <dd className="text-gray-700 [overflow-wrap:anywhere]">{p.reference}</dd>
                          </>
                        ) : null}
                      </dl>
                    ) : null}

                    {fechas || p.url || p.portalUrl ? (
                      <div className="mt-auto flex flex-wrap items-baseline justify-between gap-3 pt-5">
                        {fechas ? (
                          <span className="whitespace-nowrap font-serif text-lg italic tabular-nums text-gray-600">
                            {fechas}
                          </span>
                        ) : (
                          <span />
                        )}
                        {enlaces(p) ? (
                          <span className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1">
                            {enlaces(p)}
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ul>
        </>
      ) : null}

      {/* Finalizados: una línea por proyecto, con el resto en «Más datos» */}
      {cerrados.length > 0 ? (
        <div className={cn(dosGrupos && "mt-14")}>
          {dosGrupos ? rotuloGrupo(t.grupoFinalizados, cerrados.length) : null}
          <ul className="list-none divide-y divide-gray-200 border-y border-gray-200 p-0">
            {cerrados.map((p) => {
              const fechas = periodo(p);
              return (
                <li key={p.id}>
                  <article className="grid gap-x-6 gap-y-1.5 py-5 sm:grid-cols-[7rem_minmax(0,1fr)] lg:grid-cols-[7rem_minmax(0,1fr)_auto] lg:items-baseline">
                    <p className="whitespace-nowrap font-serif text-lg italic tabular-nums text-gray-600">
                      {fechas}
                    </p>
                    <div className="min-w-0">
                      <Titulo className="max-w-[80ch] text-[15px] font-medium leading-snug text-gray-900">
                        {p.acronym ? (
                          <>
                            <span className="font-bold tracking-tight text-ink">{p.acronym}</span>
                            {": "}
                          </>
                        ) : null}
                        {tituloSinAcronimo(p)}
                      </Titulo>
                      {p.scope || p.funder || p.featured ? (
                        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-0.5 text-[13px] text-gray-600">
                          {p.scope ? (
                            <span className="status">
                              <Gota className={SCOPE_COLORS[p.scope] ?? "text-gray-500"} />
                              {scopeLabel(p.scope)}
                            </span>
                          ) : null}
                          {p.funder ? <span>{p.funder}</span> : null}
                          {p.featured ? (
                            <span className="status text-diderot-amber">
                              <Star className="h-3.5 w-3.5 self-center fill-current" aria-hidden="true" />
                              {t.destacado}
                            </span>
                          ) : null}
                        </p>
                      ) : null}
                      {p.summary || p.ip || p.reference ? (
                        <details className="group/mas mt-1.5">
                          <summary className="inline-flex min-h-6 cursor-pointer list-none items-center gap-1 rounded-sm text-[13px] font-medium text-diderot-violet hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diderot-violet focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card [&::-webkit-details-marker]:hidden">
                            <ChevronDown
                              className="h-3.5 w-3.5 flex-none transition-transform group-open/mas:rotate-180"
                              aria-hidden="true"
                            />
                            {t.masDatos}
                          </summary>
                          {p.summary ? (
                            <p className="mt-2 max-w-[75ch] text-sm leading-relaxed text-gray-600">
                              {p.summary}
                            </p>
                          ) : null}
                          {p.ip || p.reference ? (
                            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[13px] leading-snug">
                              {p.ip ? (
                                <>
                                  <dt className="data-label">
                                    <abbr title={t.ipTitle} className="no-underline">
                                      {t.ip}
                                    </abbr>
                                  </dt>
                                  <dd className="text-gray-700">{p.ip}</dd>
                                </>
                              ) : null}
                              {p.reference ? (
                                <>
                                  <dt className="data-label">{t.referencia}</dt>
                                  <dd className="text-gray-700 [overflow-wrap:anywhere]">{p.reference}</dd>
                                </>
                              ) : null}
                            </dl>
                          ) : null}
                        </details>
                      ) : null}
                    </div>
                    {enlaces(p) ? (
                      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:col-start-2 lg:col-start-3 lg:justify-end">
                        {enlaces(p)}
                      </p>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {filtered.length > shown.length ? (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className={buttonClassName({ variant: "outline" })}
          >
            {t.mostrarMas} ({restantes} {restantes === 1 ? t.restante : t.restantes})
          </button>
        </div>
      ) : null}
    </div>
  );
}
