// SAMPLE DATA. The places are real, but their coordinates are approximate and
// were written by hand to try the map out: before anything is published they
// must be replaced by the ones the two groups agree on ("Coordenadas", block E).
//   coords: [latitude, longitude], WGS84
export const PLACES = [
  { id: 'pena-de-francia', name: 'Peña de Francia', type: 'chapel', area: 'Sierra de Francia', within: 'El Cabaco', coords: [40.5131, -6.1697] },
  { id: 'la-alberca', name: 'La Alberca', type: 'village', area: 'Sierra de Francia', coords: [40.4886, -6.1106] },
  { id: 'las-batuecas', name: 'Las Batuecas', type: 'site', area: 'Sierra de Francia', within: 'La Alberca', coords: [40.4614, -6.1425] },
  { id: 'mogarraz', name: 'Mogarraz', type: 'village', area: 'Sierra de Francia', coords: [40.4928, -6.0531] },
  { id: 'miranda-del-castanar', name: 'Miranda del Castañar', type: 'village', area: 'Sierra de Francia', coords: [40.4856, -5.9972] },
  { id: 'villanueva-del-conde', name: 'Villanueva del Conde', type: 'village', area: 'Sierra de Francia', coords: [40.5042, -6.0114] },
  { id: 'sequeros', name: 'Sequeros', type: 'village', area: 'Sierra de Francia', coords: [40.5131, -6.025] },
  { id: 'san-martin-del-castanar', name: 'San Martín del Castañar', type: 'village', area: 'Sierra de Francia', coords: [40.5236, -6.0625] },
  { id: 'camino-de-la-pena', name: 'Camino de La Alberca a la Peña', type: 'path', area: 'Sierra de Francia', within: 'La Alberca', coords: [40.5005, -6.14] },
  { id: 'ciudad-rodrigo', name: 'Ciudad Rodrigo', type: 'town', area: 'Campo de Ciudad Rodrigo', coords: [40.5997, -6.5325] },
  { id: 'rio-agueda', name: 'Río Águeda', type: 'river', area: 'Campo de Ciudad Rodrigo', within: 'Ciudad Rodrigo', coords: [40.5975, -6.5385] },
  { id: 'alba-de-tormes', name: 'Alba de Tormes', type: 'village', area: 'Tierra de Alba', coords: [40.8253, -5.5133] },
  { id: 'rio-tormes', name: 'Río Tormes', type: 'river', area: 'Tierra de Alba', within: 'Alba de Tormes', coords: [40.827, -5.517] },
  { id: 'salamanca', name: 'Salamanca', type: 'town', area: 'Campo de Salamanca', coords: [40.965, -5.664] },
]
