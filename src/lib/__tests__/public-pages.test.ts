import { describe, expect, it } from "vitest";
import { PUBLIC_PAGES, PUBLIC_SECTIONS } from "@/lib/content/public-pages";

describe("secciones ocultables", () => {
  // Una sección oculta retira su ruta del menú: si esa ruta fuera la de una
  // página entera, la página desaparecería del menú y del sitemap.
  it("tienen ruta con ancla, nunca la de una página entera", () => {
    const paginas = new Set(PUBLIC_PAGES.map((p) => p.path));
    for (const s of PUBLIC_SECTIONS) {
      expect(s.path, s.slug).toMatch(/^\/[a-z-]*#[a-z-]+$/);
      expect(paginas.has(s.path), s.slug).toBe(false);
    }
  });

  it("no comparten ruta ni clave entre sí", () => {
    const rutas = PUBLIC_SECTIONS.map((s) => s.path);
    const claves = PUBLIC_SECTIONS.map((s) => s.slug);
    expect(new Set(rutas).size).toBe(rutas.length);
    expect(new Set(claves).size).toBe(claves.length);
  });

  // Las que nacen ocultas no pueden apuntar a un apartado del menú: lo
  // quitarían del desplegable (p. ej. «/grupo#afiliacion»).
  it("las ocultas por defecto no usan el ancla de un apartado del menú", () => {
    const apartados = new Set([
      "/grupo#presentacion",
      "/grupo#equipo",
      "/grupo#afiliacion",
      "/investigacion#lineas",
    ]);
    for (const s of PUBLIC_SECTIONS.filter((x) => x.defaultHidden)) {
      expect(apartados.has(s.path), s.slug).toBe(false);
    }
  });
});
