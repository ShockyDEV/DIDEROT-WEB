import { metadataBilingue } from "@/lib/metadata";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { buttonClassName } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { AULA_MUSICA, isAppPath } from "@/lib/apps";
import { cn } from "@/lib/cn";
import { getBlock, getListBlock } from "@/lib/content-blocks-service";
import { withLocale } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { assertVisible } from "@/lib/page-visibility";
import { safeHref } from "@/lib/validations";

export const dynamic = "force-dynamic";

export const generateMetadata = metadataBilingue(
  {
    title: "Recursos",
    description:
      "Recursos de DIDEROT para aprender y enseñar música. Aula de música: lecciones de lenguaje musical y armonía, ejercicios que se corrigen solos, análisis de piezas e historia de la música.",
  },
  {
    title: "Resources",
    description:
      "DIDEROT's resources for learning and teaching music. Aula de música (in Spanish): music theory and harmony lessons, self-marking exercises, score analysis and history of music.",
  },
);

const T = {
  es: {
    inicio: "Inicio",
    recursos: "Recursos",
    eyebrow: "Para aprender y enseñar música",
    aulaEyebrow: "Curso en línea",
    aulaTitulo: "Aula de música",
    abrir: "Abrir el Aula de música",
    diagnostico: "Averigua tu nivel",
    altImagen:
      "Partitura de «Los peces en el río» en el Aula de música: algunos acordes ya están cifrados y otros son huecos por rellenar",
    claseTitulo: "En clase",
    otrosTitulo: "Otros recursos",
    nuevaVentana: "(se abre en una ventana nueva)",
  },
  en: {
    inicio: "Home",
    recursos: "Resources",
    eyebrow: "For learning and teaching music",
    aulaEyebrow: "Online course, in Spanish",
    aulaTitulo: "Aula de música",
    abrir: "Open Aula de música",
    diagnostico: "Find out your level",
    altImagen:
      "Score of the carol “Los peces en el río” in Aula de música: some chords are already labelled and others are gaps to fill in",
    claseTitulo: "In the classroom",
    otrosTitulo: "Other resources",
    nuevaVentana: "(opens in a new window)",
  },
} as const;

export default async function RecursosPage() {
  await assertVisible("recursos");

  const locale = getLocale();
  const t = T[locale];
  const href = (path: string) => withLocale(path, locale);
  const linkFor = (value: unknown): string | null => {
    const url = safeHref(value);
    if (!url || isAppPath(url)) return url;
    return url.startsWith("/") ? href(url) : url;
  };

  const [intro, aulaTexto, clase, apartados, otros] = await Promise.all([
    getBlock("recursos", "intro"),
    getBlock("recursos", "aula-texto"),
    getBlock("recursos", "clase"),
    getListBlock("recursos", "list:aula"),
    getListBlock("recursos", "list:otros"),
  ]);

  return (
    <>
      <PageHeader
        breadcrumb={[{ label: t.inicio, href: href("/") }, { label: t.recursos }]}
        eyebrow={t.eyebrow}
        title={t.recursos}
        intro={intro}
      />

      {/* Aula de música: qué es, con una muestra real de la aplicación */}
      <section id="aula" className="scroll-mt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <Reveal>
            <Eyebrow className="mb-3">{t.aulaEyebrow}</Eyebrow>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-ink sm:text-[36px]">
              {t.aulaTitulo}
            </h2>
            <div
              className="page-block max-w-[58ch] text-[17px] leading-relaxed text-gray-600"
              dangerouslySetInnerHTML={{ __html: aulaTexto }}
            />
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={AULA_MUSICA} className={cn(buttonClassName({ size: "lg" }), "gap-2")}>
                {t.abrir}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={`${AULA_MUSICA}#/diagnostico`} className="link-sub text-[15px] font-medium">
                {t.diagnostico}
              </a>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <a
              href={`${AULA_MUSICA}#/analisis/los-peces-en-el-rio`}
              className="block overflow-hidden rounded border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diderot-violet focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page"
            >
              <Image
                src="/images/recursos/aula-de-musica.webp"
                alt={t.altImagen}
                width={1400}
                height={875}
                sizes="(max-width: 1024px) 100vw, 560px"
                className="h-auto w-full"
              />
            </a>
          </Reveal>
        </div>

        {apartados.length > 0 ? (
          <div className="mx-auto max-w-6xl px-6 pb-14">
            <ul className="grid list-none grid-cols-1 gap-x-12 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {apartados.map((a, i) => {
                const enlace = linkFor(a.enlace);
                const titulo = String(a.titulo ?? "");
                return (
                  <li key={i} className="border-t border-gray-200 py-5">
                    <h3 className="mb-1 text-base font-semibold text-gray-900">
                      {enlace ? (
                        <a href={enlace} className="link-sub">
                          {titulo}
                        </a>
                      ) : (
                        titulo
                      )}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-gray-600">{String(a.texto ?? "")}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </section>

      {/* Uso en clase */}
      {clase.replace(/<[^>]+>/g, "").trim() ? (
        <section className="border-t border-gray-200 bg-surface-tinted">
          <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-5 px-6 py-12 lg:grid-cols-[minmax(0,260px)_1fr]">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-[28px]">
              {t.claseTitulo}
            </h2>
            <div
              className="page-block max-w-[66ch] text-[17px] leading-relaxed text-gray-600"
              dangerouslySetInnerHTML={{ __html: clase }}
            />
          </div>
        </section>
      ) : null}

      {/* Otros recursos: aparece cuando se añaden desde el panel */}
      {otros.length > 0 ? (
        <section id="otros" className="scroll-mt-20 border-t border-gray-200">
          <div className="mx-auto max-w-6xl px-6 py-14">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-gray-900 sm:text-[28px]">
              {t.otrosTitulo}
            </h2>
            <ul className="grid list-none grid-cols-1 gap-x-12 gap-y-8 p-0 md:grid-cols-2">
              {otros.map((r, i) => {
                const enlace = linkFor(r.enlace);
                const externo = enlace?.startsWith("http") ?? false;
                const titulo = String(r.titulo ?? "");
                return (
                  <li key={i} className="border-t-2 border-diderot-gold pt-4">
                    <h3 className="mb-1 text-lg font-semibold text-ink">
                      {enlace ? (
                        <a
                          href={enlace}
                          {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="link-sub"
                        >
                          {titulo}
                          {externo ? (
                            <>
                              {"\u00a0"}
                              <ArrowUpRight className="inline h-4 w-4" aria-hidden="true" />
                              <span className="sr-only">{t.nuevaVentana}</span>
                            </>
                          ) : null}
                        </a>
                      ) : (
                        titulo
                      )}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-gray-600">{String(r.texto ?? "")}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
