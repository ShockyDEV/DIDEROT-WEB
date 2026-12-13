// The one door to the data. Today it reads the sample files; when there is an
// API, only this file changes and the views stay as they are.
import { PLACES } from './places'
import { PIECES } from './pieces'
import { ROUTE, TARGETS } from './route'
import { SITUATIONS, TASK_USES } from './situations'
import { FRAMEWORK, PHASES, STRUCTURE } from './curriculum'
import { RELATION_ORDER } from './vocabulary'

export { PLACES, PIECES, ROUTE, TARGETS, SITUATIONS, TASK_USES }

const placeById = new Map(PLACES.map((p) => [p.id, p]))
const pieceByCode = new Map(PIECES.map((p) => [p.code, p]))
const situationById = new Map(SITUATIONS.map((s) => [s.id, s]))

export const getPlace = (id) => placeById.get(id) || null
export const getPiece = (code) => pieceByCode.get(code) || null
export const getSituation = (id) => situationById.get(id) || null

const byRelation = (a, b) => RELATION_ORDER.indexOf(a) - RELATION_ORDER.indexOf(b)

// The place where the piece is drawn when it can only be in one
export const mainAnchor = (piece) => piece.anchors.find((a) => a.main) || piece.anchors[0]
export const mainPlace = (piece) => getPlace(mainAnchor(piece).place)

// The places of a piece, each one once, the main one first, with every tie
// the piece has to it: [{ place, anchors, main }]
export function placesOfPiece(piece) {
  const groups = new Map()
  for (const anchor of piece.anchors) {
    if (!groups.has(anchor.place)) groups.set(anchor.place, { place: getPlace(anchor.place), anchors: [], main: false })
    const group = groups.get(anchor.place)
    group.anchors.push(anchor)
    if (anchor.main) group.main = true
  }
  return [...groups.values()]
    .map((g) => ({ ...g, anchors: g.anchors.sort((a, b) => byRelation(a.relation, b.relation)) }))
    .sort((a, b) => Number(b.main) - Number(a.main))
}

// The pieces tied to a place: [{ piece, anchors }]
export function piecesAtPlace(placeId) {
  return PIECES
    .map((piece) => ({ piece, anchors: piece.anchors.filter((a) => a.place === placeId).sort((a, b) => byRelation(a.relation, b.relation)) }))
    .filter((entry) => entry.anchors.length > 0)
}

// Which relations a place holds, over all its pieces (the shapes on its pin)
export function relationsAtPlace(placeId) {
  const found = new Set()
  for (const piece of PIECES) for (const a of piece.anchors) if (a.place === placeId) found.add(a.relation)
  return RELATION_ORDER.filter((r) => found.has(r))
}

export const relationsOf = (anchors) => RELATION_ORDER.filter((r) => anchors.some((a) => a.relation === r))

// 1-based position of a place on the route, or 0
export const stopNumber = (placeId) => ROUTE.stops.findIndex((s) => s.place === placeId) + 1
export const routeStops = () => ROUTE.stops.map((s, i) => ({ n: i + 1, place: getPlace(s.place), piece: getPiece(s.piece) }))

export const piecesOfSituation = (id) => PIECES.filter((p) => p.situation === id)

// What the class does, phase by phase, with each task tied to its piece:
// [{ key, label, question, text, tasks: [{ use, do, piece }] }]
export function phasesOf(situation) {
  return PHASES.map((phase) => ({
    ...phase,
    tasks: (situation.tasks[phase.key] || []).map((task) => ({ ...task, piece: task.piece ? getPiece(task.piece) : null })),
  }))
}

// The whole situation as the curriculum lays it out (curriculum.js,
// STRUCTURE): every section with its fields, each with what the project has
// written, or null while it is still to be written. Three fields are read
// from the face the class sees, so that nothing is written twice.
const FROM_CLASS = { challenge: (s) => s.challenge, description: (s) => s.summary, product: (s) => s.product }
export const TEACHER_FIELDS = STRUCTURE.flatMap((section) => section.fields.map((f) => f.key)).filter((key) => !FROM_CLASS[key])
export function sheetOf(situation) {
  const unit = FRAMEWORK[situation.stage].unit
  return STRUCTURE.map((section) => ({
    key: section.key,
    title: section.title,
    fields: section.fields.map((field) => ({
      key: field.key,
      label: field.label.replace('{unit}', unit),
      value: (FROM_CLASS[field.key] ? FROM_CLASS[field.key](situation) : situation.teacher[field.key]) ?? null,
    })),
  }))
}
// How much of it is written: { done, total }
export function progressOf(situation) {
  const fields = sheetOf(situation).flatMap((section) => section.fields)
  return { done: fields.filter((f) => f.value !== null).length, total: fields.length }
}

export const genres = () => [...new Set(PIECES.map((p) => p.genre))].sort((a, b) => a.localeCompare(b, 'es'))

// The lyrics as plain words, without the annotation marks
export const plainLyrics = (piece) => piece.text.flat().join(' ').replace(/[{[]([^|}\]]+)\|([^}\]]+)[}\]]/g, (m, a, b) => (m[0] === '{' ? b : a))
// Lower case and no accents: "pena" finds "Peña", as someone types in a hurry
const fold = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
// The pieces that have what was typed in their title, code, genre, places or lyrics
export function searchPieces(query, list = PIECES) {
  const q = fold(query.trim())
  if (!q) return list
  return list.filter((piece) => fold(`${piece.title} ${piece.code} ${piece.genre} ${plainLyrics(piece)} ${placesOfPiece(piece).map((p) => p.place.name).join(' ')}`).includes(q))
}

// 40.4886, -6.1106 → "40,4886° N · 6,1106° O"
export function formatCoords([lat, lng]) {
  const f = (v) => Math.abs(v).toLocaleString('es-ES', { minimumFractionDigits: 4, maximumFractionDigits: 4 })
  return `${f(lat)}° ${lat >= 0 ? 'N' : 'S'} · ${f(lng)}° ${lng >= 0 ? 'E' : 'O'}`
}

// What the map draws: one point per place that has at least one piece
export function mapPoints() {
  return PLACES
    .map((place) => ({ id: place.id, name: place.name, lat: place.coords[0], lng: place.coords[1], relations: relationsAtPlace(place.id), stop: stopNumber(place.id), count: piecesAtPlace(place.id).length }))
    .filter((p) => p.count > 0)
}
