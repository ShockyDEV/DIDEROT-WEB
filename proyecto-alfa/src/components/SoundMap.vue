<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { markSvg } from '@/utils/marks'

// The map. It only draws what it is given and says which point was chosen:
// what to show and what a choice means is decided by the page that uses it.
//   points    [{ id, name, lat, lng, relations, stop, dim }]
//   selected  id of the point that is open
//   links     [{ from: [lat, lng], to: [lat, lng], relation }]  the other
//             places of the piece that is open, tied to its main one
//   path      [[lat, lng], …]  the line of the route
//   numbered  pins show the number of the stop instead of the relations
//   focus     [[lat, lng], …]  what must fit in view (default: every point)
const props = defineProps({
  points: { type: Array, required: true },
  selected: { type: String, default: null },
  links: { type: Array, default: () => [] },
  path: { type: Array, default: () => [] },
  numbered: { type: Boolean, default: false },
  interactive: { type: Boolean, default: true },
  focus: { type: Array, default: null },
  maxZoom: { type: Number, default: 13 },
})
const emit = defineEmits(['select'])

// Below this zoom the whole province is in view and the pins of nearby
// villages pile up on each other
const FAR_ZOOM = 10.5

const root = ref(null)
let map = null
let layer = null
let resizeObserver = null
// A map can be behind a tab, in a box with no size. What is done then comes
// out wrong (the points cannot be fitted in nothing, and Leaflet measures the
// label of a pin as zero), so it is done again when the box gets its size.
let fitted = false
let stale = false
const hasSize = () => Boolean(root.value && root.value.clientWidth > 0 && root.value.clientHeight > 0)

function icon(point) {
  const selected = point.id === props.selected
  const inner = props.numbered && point.stop
    ? `<b>${point.stop}</b>`
    : point.relations.map((r) => markSvg(r, 11)).join('') + (point.stop ? `<b class="cs-pin__stop">${point.stop}</b>` : '')
  const classes = ['cs-pin', selected && 'is-selected', point.dim && 'is-dim', props.numbered && 'cs-pin--number'].filter(Boolean).join(' ')
  return L.divIcon({
    className: 'cs-pin-anchor',
    iconSize: [0, 0],
    html: `<span class="${classes}">${selected ? '<i class="cs-pin__ping"></i>' : ''}${inner}</span>`,
  })
}

function draw() {
  if (!map) return
  layer.clearLayers()
  if (props.path.length > 1) {
    L.polyline(props.path, { className: 'cs-map__path', interactive: false }).addTo(layer)
  }
  for (const link of props.links) {
    L.polyline([link.from, link.to], { className: `cs-map__link cs-map__link--${link.relation}`, interactive: false }).addTo(layer)
  }
  for (const point of props.points) {
    const selected = point.id === props.selected
    L.marker([point.lat, point.lng], { icon: icon(point), title: point.name, alt: point.name, keyboard: true, riseOnHover: true, zIndexOffset: selected ? 1000 : point.dim ? -500 : 0 })
      .bindTooltip(point.name, { direction: 'top', offset: [0, -18], className: 'cs-tip', permanent: selected })
      .on('click', () => emit('select', point.id))
      .addTo(layer)
  }
  stale = !hasSize()
}

function fit(animate = true) {
  if (!map) return
  const target = props.focus?.length ? props.focus : props.points.map((p) => [p.lat, p.lng])
  if (!target.length) return
  if (target.length === 1) map.setView(target[0], Math.min(props.maxZoom, 13), { animate })
  else map.fitBounds(L.latLngBounds(target), { padding: [56, 56], maxZoom: props.maxZoom, animate })
  fitted = hasSize()
}

onMounted(() => {
  map = L.map(root.value, {
    zoomControl: false,
    scrollWheelZoom: props.interactive,
    dragging: props.interactive,
    doubleClickZoom: props.interactive,
    touchZoom: props.interactive,
    keyboard: props.interactive,
    zoomSnap: 0.25,
  })
  if (props.interactive) L.control.zoom({ position: 'bottomright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(map)
  map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>')
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  }).addTo(map)
  layer = L.layerGroup().addTo(map)
  fit(false)
  draw()
  // Seen from far, a pin shrinks to its number or its first mark until there
  // is room for all of it. (classList and not a bound class: Leaflet keeps
  // its own classes on this node, and Vue would write over them.)
  const scale = () => root.value?.classList.toggle('cs-map--far', map.getZoom() < FAR_ZOOM)
  map.on('zoomend', scale)
  scale()
  // The box of the map changes with the panel next to it and with the window
  resizeObserver = new ResizeObserver(() => {
    if (!map) return
    map.invalidateSize()
    if (!hasSize()) return
    if (!fitted) fit(false)
    if (stale) draw()
  })
  resizeObserver.observe(root.value)
})

watch(() => [props.points, props.selected, props.links, props.path, props.numbered], draw, { deep: true })
watch(() => props.focus, () => fit(true), { deep: true })

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  map?.remove()
  map = null
})

defineExpose({ fit })
</script>

<template>
  <div ref="root" class="cs-map" :class="{ 'cs-map--still': !interactive }"></div>
</template>

<style>
.cs-map { width: 100%; height: 100%; min-height: 280px; background: var(--soft); font-family: var(--sans); z-index: 0; }
/* The base map turns into warm grey paper, so that it is the pieces that
   carry the colour and not the roads. */
.cs-map .leaflet-tile-pane { filter: grayscale(1) sepia(0.32) contrast(0.9) brightness(1.03); }
/* at night, the same paper seen in the dark */
:root[data-theme='dark'] .cs-map .leaflet-tile-pane { filter: grayscale(1) invert(1) sepia(0.22) contrast(0.82) brightness(0.92); }
.cs-map--still { cursor: default; }
.cs-map .leaflet-control-attribution { background: color-mix(in srgb, var(--paper) 85%, transparent); color: var(--muted); font: 11px var(--sans); }
.cs-map .leaflet-control-attribution a { color: var(--ink); }
.cs-map .leaflet-bar { border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; box-shadow: 0 6px 16px var(--shadow); }
.cs-map .leaflet-bar a { width: 38px; height: 38px; line-height: 38px; background: var(--surface); color: var(--ink); border-color: var(--line); }
.cs-map .leaflet-bar a:hover { background: var(--soft); }

.cs-pin-anchor { overflow: visible; }
.cs-pin {
  position: absolute; left: 0; top: 0;
  display: inline-flex; align-items: center; gap: 4px;
  padding: 6px 8px; border: 1.5px solid var(--ink); border-radius: 5px;
  background: var(--surface); color: var(--ink); white-space: nowrap;
  box-shadow: 0 3px 8px rgba(33, 28, 23, 0.22);
  transform: translate(-50%, -50%);
  transition: transform 0.25s var(--spring), background-color 0.2s var(--ease), opacity 0.2s var(--ease);
  cursor: pointer;
}
/* The pin hangs from a marker with no size, so "100%" is 0 here: without
   this the base rule (svg { max-width: 100% }) squeezes the marks to nothing. */
.cs-pin svg { display: block; flex: none; max-width: none; }
.cs-pin b { font: 700 12px/1 var(--sans); font-variant-numeric: tabular-nums; }
.cs-pin__stop { margin-left: 2px; padding-left: 6px; border-left: 1px solid var(--line); }
.cs-pin--number { min-width: 30px; height: 30px; justify-content: center; padding: 0 8px; border-radius: 15px; background: var(--ink); color: var(--paper); }
.cs-pin--number b { font-size: 13px; }
.leaflet-marker-icon:hover .cs-pin, .leaflet-marker-icon:focus-visible .cs-pin { transform: translate(-50%, -50%) scale(1.14); }
.cs-pin.is-selected { background: var(--ink); border-color: var(--ink); transform: translate(-50%, -50%) scale(1.22); }
.cs-pin.is-selected b { color: var(--paper); }
.cs-pin.is-selected .cs-pin__stop { border-color: color-mix(in srgb, var(--paper) 35%, transparent); }
.cs-pin--number.is-selected { background: var(--stone-fill); border-color: var(--on-fill-dark); color: var(--on-fill-dark); }
.cs-pin--number.is-selected b { color: var(--on-fill-dark); }
.cs-pin.is-dim { opacity: 0.38; }
.cs-map--far .cs-pin:not(.cs-pin--number):not(.is-selected) { gap: 0; justify-content: center; min-width: 24px; height: 24px; padding: 0 5px; }
.cs-map--far .cs-pin:not(.cs-pin--number):not(.is-selected) svg + svg,
.cs-map--far .cs-pin:not(.cs-pin--number):not(.is-selected):has(.cs-pin__stop) svg { display: none; }
.cs-map--far .cs-pin:not(.cs-pin--number):not(.is-selected) .cs-pin__stop { margin: 0; padding: 0; border: none; font-size: 11px; }
.cs-pin__ping { position: absolute; left: 50%; top: 50%; width: 76px; height: 76px; margin: -38px 0 0 -38px; border: 2px solid var(--ink); border-radius: 50%; pointer-events: none; animation: cs-ping 1.8s var(--ease) infinite; }
.leaflet-marker-icon:focus-visible { outline: none; }
.leaflet-marker-icon:focus-visible .cs-pin { outline: 3px solid var(--river); outline-offset: 2px; }

.cs-tip { padding: 5px 10px; border: none; border-radius: 4px; background: var(--ink); color: var(--paper); font: 600 13px var(--sans); box-shadow: 0 6px 14px rgba(33, 28, 23, 0.25); }
.cs-tip::before { border-top-color: var(--ink) !important; }

.cs-map__path { fill: none; stroke: var(--ink); stroke-width: 2.5; stroke-dasharray: 2 8; stroke-linecap: round; }
.cs-map__link { fill: none; stroke-width: 2.5; stroke-dasharray: 7 7; stroke-linecap: round; }
.cs-map__link--collected { stroke: var(--rel-collected); }
.cs-map__link--mentioned { stroke: var(--rel-mentioned); }
.cs-map__link--performed { stroke: var(--rel-performed); }
</style>
