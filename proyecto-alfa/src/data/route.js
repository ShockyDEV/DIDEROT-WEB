// SAMPLE DATA. The pilot route has eight signposted listening points; which
// eight is still to be decided. These are close to each other on purpose, as
// the minutes ask, to see how a route reads on the map.
// Each stop is a place and the piece that sounds there. The QR on the sign
// opens /lugar/<place>.
export const ROUTE = {
  name: 'Ruta piloto',
  area: 'Sierra de Francia',
  stops: [
    { place: 'pena-de-francia', piece: 'SA-EJ-001' },
    { place: 'la-alberca', piece: 'SA-EJ-004' },
    { place: 'las-batuecas', piece: 'SA-EJ-008' },
    { place: 'mogarraz', piece: 'SA-EJ-002' },
    { place: 'miranda-del-castanar', piece: 'SA-EJ-003' },
    { place: 'villanueva-del-conde', piece: 'SA-EJ-007' },
    { place: 'sequeros', piece: 'SA-EJ-005' },
    { place: 'san-martin-del-castanar', piece: 'SA-EJ-006' },
  ],
}

// What the project commits to (minutes of the first meeting, 6 Nov 2026)
// (the minutes say "secuencias didácticas": see data/curriculum.js)
export const TARGETS = { pieces: 30, stops: 8, situations: 6 }
