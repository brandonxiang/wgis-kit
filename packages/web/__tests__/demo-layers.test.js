import { Canvas, Map as LeafletMap } from "leaflet"
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test"
import {
  createDemoLayers,
  createSampleData,
  pointCoordinates,
  DEMO_CENTER,
} from "../src/demo-layers"

let map
let host
let controller
beforeEach(() => {
  const context = Object.fromEntries(
    [
      "save",
      "restore",
      "translate",
      "scale",
      "setTransform",
      "clearRect",
      "beginPath",
      "closePath",
      "moveTo",
      "lineTo",
      "arc",
      "fill",
      "stroke",
      "rect",
      "clip",
      "drawImage",
      "setLineDash",
    ].map((name) => [name, vi.fn()]),
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context)
  host = document.createElement("div")
  document.body.appendChild(host)
  map = new LeafletMap(host, { renderer: new Canvas(), zoomAnimation: false }).setView(
    DEMO_CENTER,
    13,
  )
})
afterEach(() => {
  controller?.destroy()
  controller = null
  map.remove()
  host.remove()
  vi.restoreAllMocks()
})

describe("Playground package integration", () => {
  it("generates repeatable GeoJSON sample data with configurable point density", () => {
    const data = createSampleData(100)
    expect(data).toEqual(createSampleData(100))
    expect(pointCoordinates(data)).toHaveLength(100)
    expect(data.features.some((feature) => feature.geometry.type === "Polygon")).toBe(true)
    expect(data.features.some((feature) => feature.geometry.type === "LineString")).toBe(true)
  })

  it("toggles real package layers and updates the picture marker count", () => {
    controller = createDemoLayers(map, { data: createSampleData(100) })
    expect(controller.layers.picture.getLayers()).toHaveLength(50)
    expect(map.hasLayer(controller.layers.vectors)).toBe(true)
    controller.setVisible("vectors", false)
    expect(map.hasLayer(controller.layers.vectors)).toBe(false)
    controller.setVisible("vectors", true)
    expect(map.hasLayer(controller.layers.vectors)).toBe(true)
    controller.setPictureCount(25)
    expect(controller.layers.picture.getLayers()).toHaveLength(25)
  })

  it("replaces sample data with imported points and avoids duplicate highlight markers", () => {
    controller = createDemoLayers(map)
    const data = {
      type: "FeatureCollection",
      features: [
        { type: "Feature", properties: {}, geometry: { type: "Point", coordinates: [10, 20] } },
      ],
    }
    controller.setData(data)
    expect(controller.layers.picture.getLayers()).toHaveLength(1)
    expect(controller.layers.highlight.getLayers()).toHaveLength(1)
    expect(controller.layers.picture.getLayers()[0].getLatLng()).toMatchObject({ lat: 20, lng: 10 })
    controller.setHighlightMode("temporary")
    expect(controller.layers.highlight.getLayers()[0].options.highlight).toBe("temporary")
  })

  it("keeps point layers empty for imported polygon-only datasets", () => {
    const data = createSampleData(0)
    controller = createDemoLayers(map, { data })
    expect(controller.layers.picture.getLayers()).toHaveLength(0)
    expect(controller.layers.highlight.getLayers()).toHaveLength(0)
    expect(map.hasLayer(controller.layers.vectors)).toBe(true)
  })
})
