import { Canvas, DivIcon, LayerGroup, Marker } from "leaflet"
import { pictureMarker } from "leafletpicturemarker"
import { geojsonVt } from "leaflet-geojson"
import "leaflet.marker.highlight"
import "leaflet.marker.highlight/style.css"

export const DEMO_CENTER = [37.776, -122.424]
export const DEMO_BOUNDS = [
  [37.746, -122.474],
  [37.808, -122.376],
]

export function createSampleData(count = 2500) {
  let seed = 73
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  const features = Array.from({ length: count }, (_, index) => ({
    type: "Feature",
    properties: { name: `Sample ${index + 1}` },
    geometry: {
      type: "Point",
      coordinates: [-122.467 + random() * 0.085, 37.75 + random() * 0.052],
    },
  }))
  for (let index = 0; index < 7; index++) {
    const lng = -122.46 + index * 0.011
    features.push({
      type: "Feature",
      properties: {},
      geometry: {
        type: "LineString",
        coordinates: [
          [lng, 37.751],
          [lng + 0.006, 37.776],
          [lng - 0.002, 37.802],
        ],
      },
    })
  }
  features.push({
    type: "Feature",
    properties: { name: "Sample area" },
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [-122.445, 37.767],
          [-122.421, 37.767],
          [-122.421, 37.788],
          [-122.445, 37.788],
          [-122.445, 37.767],
        ],
      ],
    },
  })
  return { type: "FeatureCollection", features }
}

export function pointCoordinates(data) {
  const points = []
  const visit = (geometry) => {
    if (geometry?.type === "Point") points.push(geometry.coordinates)
    if (geometry?.type === "MultiPoint") points.push(...geometry.coordinates)
    if (geometry?.type === "GeometryCollection") geometry.geometries.forEach(visit)
  }
  data.features.forEach((feature) => visit(feature.geometry))
  return points.filter((point) => Number.isFinite(point[0]) && Number.isFinite(point[1]))
}

const markerImage = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="27" height="33" viewBox="0 0 27 33"><path d="M13.5 32S1 21 1 13.5a12.5 12.5 0 0 1 25 0C26 21 13.5 32 13.5 32Z" fill="#b6f275" stroke="#213426" stroke-width="1.5"/><path d="m7 12 6.5-3 6.5 3-6.5 3L7 12Zm0 4 6.5 3 6.5-3" fill="none" stroke="#213426" stroke-width="1.5" stroke-linejoin="round"/></svg>')}`

export function createDemoLayers(map, options = {}) {
  const renderer = new Canvas({ padding: 0.2 })
  let data = options.data || createSampleData()
  let count = options.count || 50
  let mode = options.mode || "permanent"
  const visible = { picture: true, vectors: true, highlight: true, ...options.visible }
  const layers = {}

  function replace(id, layer) {
    layers[id]?.remove()
    layers[id] = layer
    if (visible[id]) layer.addTo(map)
  }

  function refreshPictures() {
    const group = new LayerGroup()
    pointCoordinates(data)
      .slice(0, count)
      .forEach(([lng, lat], index) => {
        const marker = pictureMarker([lat, lng], { icon: markerImage, renderer })
        const popup = document.createElement("div")
        popup.textContent = `PictureMarker · ${index + 1} · ${lat.toFixed(4)}, ${lng.toFixed(4)}`
        marker.bindPopup(popup).addTo(group)
      })
    replace("picture", group)
  }

  function refreshVectors() {
    replace(
      "vectors",
      geojsonVt(data, {
        maxZoom: 18,
        tolerance: 3,
        style: {
          color: "#64bfa2",
          opacity: 0.6,
          weight: 1.2,
          fillColor: "#b6f275",
          fillOpacity: 0.11,
        },
      }),
    )
  }

  function refreshHighlights() {
    const points = pointCoordinates(data)
    const selected = points.length
      ? [...new Set([0, Math.floor(points.length / 2), points.length - 1])].map(
          (index) => points[index],
        )
      : []
    const group = new LayerGroup()
    selected.forEach(([lng, lat]) => {
      new Marker([lat, lng], {
        highlight: mode === "timed" ? undefined : mode,
        icon: new DivIcon({
          className: "demo-highlight-pin",
          iconSize: [22, 22],
          iconAnchor: [11, 11],
          html: "<span></span>",
        }),
      }).addTo(group)
    })
    replace("highlight", group)
  }

  refreshVectors()
  refreshPictures()
  refreshHighlights()

  return {
    layers,
    setVisible(id, enabled) {
      visible[id] = enabled
      if (enabled) layers[id].addTo(map)
      else layers[id].remove()
    },
    setData(value) {
      data = value
      refreshVectors()
      refreshPictures()
      refreshHighlights()
    },
    setPictureCount(value) {
      count = value
      refreshPictures()
    },
    setHighlightMode(value) {
      mode = value
      refreshHighlights()
    },
    pulse() {
      layers.highlight.eachLayer((marker) => marker.showTimerHighlight("permanent", 2000))
    },
    destroy() {
      Object.values(layers).forEach((layer) => layer.remove())
      renderer.remove()
    },
  }
}
