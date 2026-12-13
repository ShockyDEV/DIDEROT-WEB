// The shape of each relation, as in the key of a map: a dot where the piece
// was collected, a diamond where the text names a place, a ring (a sound
// spreading) where it is sung. Shared by the Vue component and by the pins of
// the map, which Leaflet builds from plain HTML.
export const MARKS = {
  collected: '<circle cx="6" cy="6" r="4.7" fill="currentColor"/>',
  mentioned: '<path d="M6 .7 11.3 6 6 11.3.7 6Z" fill="currentColor"/>',
  performed: '<circle cx="6" cy="6" r="4.1" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="6" cy="6" r="1.5" fill="currentColor"/>',
}

export function markSvg(relation, size = 12) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" style="color:var(--rel-${relation})" aria-hidden="true">${MARKS[relation]}</svg>`
}
