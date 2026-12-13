// Each part of the web has a colour of the territory (styles/tokens.css). The
// header, the page banners and the logo take the colour of the current one.
//   color  the colour as a surface: the same in the light and the dark theme
//   on     what is written on top of it: ochre is too light for paper-coloured
//          text, so it carries ink
//   text   the colour when it is itself text or a thin line on the page
export const SECTIONS = {
  home: { color: 'var(--holm-fill)', on: 'var(--on-fill)', text: 'var(--holm)', tint: 'var(--holm-tint)' },
  map: { color: 'var(--river-fill)', on: 'var(--on-fill)', text: 'var(--river)', tint: 'var(--river-tint)' },
  songbook: { color: 'var(--vitor-fill)', on: 'var(--on-fill)', text: 'var(--vitor)', tint: 'var(--vitor-tint)' },
  route: { color: 'var(--stone-fill)', on: 'var(--on-fill-dark)', text: 'var(--stone-deep)', tint: 'var(--stone-tint)' },
  classroom: { color: 'var(--heather-fill)', on: 'var(--on-fill)', text: 'var(--heather)', tint: 'var(--heather-tint)' },
  project: { color: 'var(--slate-fill)', on: 'var(--on-fill)', text: 'var(--slate)', tint: 'var(--slate-tint)' },
}

export function sectionOf(route) {
  return route?.meta?.section || 'home'
}
