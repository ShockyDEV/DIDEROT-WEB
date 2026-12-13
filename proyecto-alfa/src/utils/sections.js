// Each part of the web has a colour of the territory (styles/tokens.css). The
// header, the page banners and the logo take the colour of the current one.
//   on    what is written on top of the colour: ochre is too light for
//         paper-coloured text, so it carries ink
//   text  the colour when it is itself text or a thin line on paper
export const SECTIONS = {
  home: { color: 'var(--holm)', on: 'var(--paper)', text: 'var(--holm)', tint: 'var(--holm-tint)' },
  map: { color: 'var(--river)', on: 'var(--paper)', text: 'var(--river)', tint: 'var(--river-tint)' },
  songbook: { color: 'var(--vitor)', on: 'var(--paper)', text: 'var(--vitor)', tint: 'var(--vitor-tint)' },
  route: { color: 'var(--stone)', on: 'var(--ink)', text: 'var(--stone-deep)', tint: 'var(--stone-tint)' },
  classroom: { color: 'var(--heather)', on: 'var(--paper)', text: 'var(--heather)', tint: 'var(--heather-tint)' },
  project: { color: 'var(--slate)', on: 'var(--paper)', text: 'var(--slate)', tint: 'var(--slate-tint)' },
}

export function sectionOf(route) {
  return route?.meta?.section || 'home'
}
