import { describe, expect, it } from 'vitest'
import {
  PIECES, PLACES, ROUTE, SITUATIONS, TARGETS, TASK_USES, TEACHER_FIELDS,
  formatCoords, getPiece, getPlace, getSituation, mainAnchor, mapPoints, phasesOf,
  piecesAtPlace, piecesOfSituation, placesOfPiece, plainLyrics, progressOf,
  relationsAtPlace, routeStops, searchPieces, sheetOf, stopNumber,
} from '../src/data/index.js'
import { CONDITIONS, FRAMEWORK, PHASES, SOURCES, STRUCTURE, areasOf } from '../src/data/curriculum.js'
import { CERTAINTY, PLACE_TYPES, RELATION_ORDER, STAGES } from '../src/data/vocabulary.js'

// The web trusts the data: a piece tied to a place that does not exist would
// break a page that somebody opens from a sign in the street. These checks are
// what has to hold when the sample pieces give way to the real ones.

const placeMarks = (piece) => [...piece.text.flat().join('\n').matchAll(/\{([^|}]+)\|([^}]+)\}/g)].map((m) => ({ id: m[1], words: m[2] }))

describe('places', () => {
  it('have unique ids that are safe in an address', () => {
    const ids = PLACES.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    // the id is printed inside a QR: lower case, no accents, no spaces
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('have a known type and coordinates inside the province', () => {
    for (const place of PLACES) {
      expect(PLACE_TYPES[place.type], place.id).toBeTruthy()
      const [lat, lng] = place.coords
      // a swapped pair or a missing sign would send the pin out of Salamanca
      expect(lat, place.id).toBeGreaterThan(40.2)
      expect(lat, place.id).toBeLessThan(41.4)
      expect(lng, place.id).toBeGreaterThan(-7.0)
      expect(lng, place.id).toBeLessThan(-5.0)
    }
  })
})

describe('pieces', () => {
  it('have unique codes', () => {
    const codes = PIECES.map((p) => p.code)
    expect(new Set(codes).size).toBe(codes.length)
  })

  it('are tied only to places that exist, with a known relation and certainty', () => {
    for (const piece of PIECES) {
      expect(piece.anchors.length, piece.code).toBeGreaterThan(0)
      for (const anchor of piece.anchors) {
        expect(getPlace(anchor.place), `${piece.code} → ${anchor.place}`).not.toBeNull()
        expect(RELATION_ORDER, piece.code).toContain(anchor.relation)
        expect(CERTAINTY[anchor.certainty], piece.code).toBeTruthy()
        expect(anchor.reason, piece.code).toBeTruthy()
      }
    }
  })

  it('have exactly one main anchor', () => {
    for (const piece of PIECES) {
      expect(piece.anchors.filter((a) => a.main).length, piece.code).toBe(1)
      expect(mainAnchor(piece).main).toBe(true)
    }
  })

  it('do not repeat the same relation with the same place', () => {
    for (const piece of PIECES) {
      const ties = piece.anchors.map((a) => `${a.place}/${a.relation}`)
      expect(new Set(ties).size, piece.code).toBe(ties.length)
    }
  })

  it('mark in the text only places that exist, each with its "mentioned" anchor', () => {
    for (const piece of PIECES) {
      for (const mark of placeMarks(piece)) {
        expect(getPlace(mark.id), `${piece.code} → ${mark.id}`).not.toBeNull()
        const anchor = piece.anchors.find((a) => a.place === mark.id && a.relation === 'mentioned')
        expect(anchor, `${piece.code}: «${mark.words}» is marked but has no anchor`).toBeTruthy()
      }
    }
  })

  it('give the exact form for every place the text names, and the place is marked in the text', () => {
    for (const piece of PIECES) {
      const marked = new Set(placeMarks(piece).map((m) => m.id))
      for (const anchor of piece.anchors.filter((a) => a.relation === 'mentioned')) {
        expect(anchor.form, `${piece.code} → ${anchor.place}`).toBeTruthy()
        expect(marked.has(anchor.place), `${piece.code}: ${anchor.place} is "mentioned" but not marked in the text`).toBe(true)
      }
    }
  })

  it('point to situations and variant places that exist', () => {
    for (const piece of PIECES) {
      if (piece.situation) expect(getSituation(piece.situation), piece.code).not.toBeNull()
      for (const variant of piece.variants) expect(getPlace(variant.place), piece.code).not.toBeNull()
    }
  })
})

describe('route', () => {
  it('has the eight stops the project commits to, each a different place', () => {
    expect(ROUTE.stops.length).toBe(TARGETS.stops)
    expect(new Set(ROUTE.stops.map((s) => s.place)).size).toBe(ROUTE.stops.length)
  })

  it('plays at each stop a piece that is tied to that place', () => {
    for (const stop of routeStops()) {
      expect(stop.place).not.toBeNull()
      expect(stop.piece).not.toBeNull()
      expect(stop.piece.anchors.some((a) => a.place === stop.place.id), `${stop.place.id} ← ${stop.piece.code}`).toBe(true)
    }
  })

  it('numbers the stops from 1 and gives 0 to a place off the route', () => {
    expect(stopNumber(ROUTE.stops[0].place)).toBe(1)
    expect(stopNumber(ROUTE.stops.at(-1).place)).toBe(TARGETS.stops)
    expect(stopNumber('salamanca')).toBe(0)
  })
})

describe('curriculum', () => {
  it('describes both stages with decrees that are in the list of sources', () => {
    expect(Object.keys(FRAMEWORK).sort()).toEqual(Object.keys(STAGES).sort())
    for (const [key, stage] of Object.entries(FRAMEWORK)) {
      expect(SOURCES[stage.decree], key).toBeTruthy()
      expect(SOURCES[stage.royal], key).toBeTruthy()
      expect(areasOf(key).length, key).toBeGreaterThan(0)
      // every area says where the curriculum gives a foothold, and in which words
      for (const area of Object.values(stage.areas)) {
        expect(area.hooks.length).toBeGreaterThan(0)
        for (const hook of area.hooks) expect(hook.ref && hook.text).toBeTruthy()
      }
    }
    for (const source of Object.values(SOURCES)) expect(source.url).toMatch(/^https:\/\/(www\.boe\.es|www\.educa\.jcyl\.es)\//)
  })

  it('has the seven sections of a situation, three phases and four conditions', () => {
    expect(STRUCTURE.length).toBe(7)
    expect(PHASES.map((p) => p.key)).toEqual(['motivation', 'development', 'closing'])
    expect(CONDITIONS.length).toBe(4)
    const keys = STRUCTURE.flatMap((section) => section.fields.map((f) => f.key))
    expect(new Set(keys).size).toBe(keys.length)
  })
})

describe('situations', () => {
  it('are the six the project commits to, each for a stage and an area of its curriculum', () => {
    expect(SITUATIONS.length).toBe(TARGETS.situations)
    expect(new Set(SITUATIONS.map((s) => s.id)).size).toBe(SITUATIONS.length)
    for (const situation of SITUATIONS) {
      expect(STAGES[situation.stage], situation.id).toBeTruthy()
      // "Música" is an ESO subject; in Primaria the area is "Música y Danza"
      expect(areasOf(situation.stage), situation.id).toContain(situation.area)
      // the address of a situation is printed in worksheets
      expect(situation.id).toMatch(/^sa-[0-9]+$/)
    }
  })

  it('each have at least one piece, a challenge and a final product', () => {
    for (const situation of SITUATIONS) {
      expect(piecesOfSituation(situation.id).length, situation.id).toBeGreaterThan(0)
      expect(situation.challenge, situation.id).toMatch(/\?$/)
      expect(situation.product, situation.id).toBeTruthy()
    }
  })

  it('have tasks in the three phases, each with a known tool and a piece of their own', () => {
    for (const situation of SITUATIONS) {
      expect(Object.keys(situation.tasks).sort(), situation.id).toEqual(PHASES.map((p) => p.key).sort())
      const own = piecesOfSituation(situation.id).map((p) => p.code)
      for (const phase of phasesOf(situation)) {
        expect(phase.tasks.length, `${situation.id} / ${phase.key}`).toBeGreaterThan(0)
        for (const task of phase.tasks) {
          expect(TASK_USES[task.use], `${situation.id}: ${task.use}`).toBeTruthy()
          expect(task.do, situation.id).toBeTruthy()
          // a task that names a piece must find it, and it must be one of this situation
          const named = situation.tasks[phase.key].find((t) => t.do === task.do).piece
          if (named) {
            expect(task.piece, `${situation.id} → ${named}`).not.toBeNull()
            expect(own, `${situation.id} → ${named}`).toContain(named)
          }
        }
      }
      // and every piece of the situation is used by some task
      const used = new Set(Object.values(situation.tasks).flat().map((t) => t.piece).filter(Boolean))
      for (const code of own) expect(used.has(code), `${situation.id}: ${code} is never used`).toBe(true)
    }
  })

  it('keep a slot for every section the curriculum asks of the teacher', () => {
    for (const situation of SITUATIONS) {
      expect(Object.keys(situation.teacher).sort(), situation.id).toEqual([...TEACHER_FIELDS].sort())
    }
  })

  it('lay out the whole situation, with what is written and what is not', () => {
    const situation = getSituation('sa-1')
    const sheet = sheetOf(situation)
    expect(sheet.map((s) => s.key)).toEqual(STRUCTURE.map((s) => s.key))
    const fields = Object.fromEntries(sheet.flatMap((s) => s.fields).map((f) => [f.key, f]))
    // read from the face the class sees
    expect(fields.challenge.value).toBe(situation.challenge)
    expect(fields.product.value).toBe(situation.product)
    // not written yet: null, never an invented text
    expect(fields.criteria.value).toBeNull()
    // "área" in Primaria, "materia" in ESO
    expect(fields.contents.label).toBe('Contenidos de área')
    expect(sheetOf(getSituation('sa-5')).flatMap((s) => s.fields).find((f) => f.key === 'contents').label).toBe('Contenidos de materia')
    const { done, total } = progressOf(situation)
    expect(done).toBe(3)
    expect(total).toBe(TEACHER_FIELDS.length + 3)
  })
})

describe('reading the data', () => {
  it('puts the main place of a piece first and each place only once', () => {
    const piece = getPiece('SA-EJ-001')
    const places = placesOfPiece(piece)
    expect(places[0].main).toBe(true)
    expect(places[0].place.id).toBe(mainAnchor(piece).place)
    expect(new Set(places.map((p) => p.place.id)).size).toBe(places.length)
    // tied twice to the Peña (named in the text, and sung there): one entry, two ties
    expect(places[0].anchors.map((a) => a.relation)).toEqual(['mentioned', 'performed'])
  })

  it('finds from a place every piece tied to it', () => {
    for (const piece of PIECES) {
      for (const anchor of piece.anchors) {
        expect(piecesAtPlace(anchor.place).some((e) => e.piece.code === piece.code)).toBe(true)
      }
    }
    expect(relationsAtPlace('pena-de-francia')).toEqual(expect.arrayContaining(['mentioned', 'performed']))
  })

  it('draws on the map only places that have a piece', () => {
    for (const point of mapPoints()) {
      expect(point.count).toBeGreaterThan(0)
      expect(point.relations.length).toBeGreaterThan(0)
    }
  })

  it('finds a piece by its title, its places or its lyrics, with or without accents', () => {
    expect(searchPieces('').length).toBe(PIECES.length)
    expect(searchPieces('  ').length).toBe(PIECES.length)
    expect(searchPieces('nana').map((p) => p.code)).toEqual(['SA-EJ-006'])
    // "pena" is how "Peña" is typed in a hurry; the piece names it in its lyrics
    expect(searchPieces('pena de francia').map((p) => p.code)).toContain('SA-EJ-001')
    // a word that is only in the lyrics
    expect(searchPieces('hoz al hombro').map((p) => p.code)).toEqual(['SA-EJ-005'])
    expect(searchPieces('no hay nada así')).toEqual([])
    // the marks of the annotation are not part of the words
    expect(plainLyrics(getPiece('SA-EJ-001'))).not.toMatch(/[{}[\]|]/)
    expect(plainLyrics(getPiece('SA-EJ-001'))).toContain('sube en romería a la Peña de Francia')
  })

  it('writes coordinates the Spanish way', () => {
    expect(formatCoords([40.4886, -6.1106])).toBe('40,4886° N · 6,1106° O')
  })
})
