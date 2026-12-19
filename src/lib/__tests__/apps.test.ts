import { describe, expect, it } from "vitest";
import { isAppPath } from "@/lib/apps";
import { content as recursos } from "@/lib/content/blocks/recursos";

describe("isAppPath", () => {
  it("reconoce las aplicaciones y sus pantallas", () => {
    expect(isAppPath("/proyecto-alfa")).toBe(true);
    expect(isAppPath("/recursos/aula-de-musica")).toBe(true);
    expect(isAppPath("/recursos/aula-de-musica#/analisis")).toBe(true);
    expect(isAppPath("/proyecto-alfa/")).toBe(true);
  });

  it("no confunde otras páginas con ellas", () => {
    for (const p of ["/recursos", "/recursos#aula", "/proyecto-alfabeto", "/", "https://usal.es"]) {
      expect(isAppPath(p), p).toBe(false);
    }
  });
});

describe("contenido de Recursos", () => {
  it("las dos versiones enlazan las mismas pantallas del Aula de música", () => {
    const es = recursos.lists.find((l) => l.blockKey === "list:aula")?.defaultItems ?? [];
    const en = recursos.listsEn["recursos:list:aula"];
    expect(es.length).toBeGreaterThan(0);
    expect(en.map((x) => x.enlace)).toEqual(es.map((x) => x.enlace));
    for (const x of es) expect(isAppPath(String(x.enlace)), String(x.titulo)).toBe(true);
  });
});
