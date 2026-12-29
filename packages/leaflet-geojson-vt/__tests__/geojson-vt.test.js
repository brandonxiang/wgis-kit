import * as L from "leaflet"
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vite-plus/test"

let GeojsonVt
let geojsonVt
let context

const collection = (geometry) => ({
  type: "FeatureCollection",
  features: geometry ? [{ type: "Feature", properties: {}, geometry }] : [],
})
const ring = [
  [10, 10],
  [20, 10],
  [20, 20],
  [10, 20],
  [10, 10],
]

beforeAll(async () => {
  window.L = { ...L }
  ;({ GeojsonVt, geojsonVt } = await import("../src/index.js"))
})

beforeEach(() => {
  context = Object.fromEntries(
    ["beginPath", "moveTo", "lineTo", "arc", "fill", "stroke"].map((name) => [name, vi.fn()]),
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context)
})

afterEach(() => vi.restoreAllMocks())

describe("GeoJSON vector tiles", () => {
  it("registers the browser factories and preserves Leaflet layer options", () => {
    const layer = geojsonVt(collection(), { tileSize: 512, maxZoom: 12, opacity: 0.4 })

    expect(layer).toBeInstanceOf(GeojsonVt)
    expect(layer).toBeInstanceOf(L.GridLayer)
    expect(layer.options).toMatchObject({ tileSize: 512, maxZoom: 12, opacity: 0.4 })
    expect(window.L.GridLayer.GeoJSON).toBe(GeojsonVt)
    expect(window.L.geojsonVt).toBe(geojsonVt)
  })

  it("returns a correctly sized empty canvas when the requested tile has no features", () => {
    const layer = geojsonVt(collection(), { tileSize: 512 })
    const tile = layer.createTile({ z: 0, x: 0, y: 0 })

    expect(tile).toBeInstanceOf(HTMLCanvasElement)
    expect(tile.classList.contains("leaflet-tile")).toBe(true)
    expect([tile.width, tile.height]).toEqual([512, 512])
    expect(context.beginPath).not.toHaveBeenCalled()
    expect(context.stroke).not.toHaveBeenCalled()
  })

  it("indexes real GeoJSON and draws a point at the center of the world tile", () => {
    const layer = geojsonVt(collection({ type: "Point", coordinates: [0, 0] }))

    layer.createTile({ z: 0, x: 0, y: 0 })

    expect(layer.tileIndex.getTile(0, 0, 0).features[0].type).toBe(1)
    expect(context.arc).toHaveBeenCalledExactlyOnceWith(128, 128, 2, 0, Math.PI * 2, true)
    expect(context.stroke).toHaveBeenCalledOnce()
  })

  it("scales vector coordinates using the configured tile size and extent", () => {
    const layer = geojsonVt(collection({ type: "Point", coordinates: [0, 0] }), {
      extent: 1024,
      tileSize: 512,
    })

    layer.createTile({ z: 0, x: 0, y: 0 })

    expect(context.arc).toHaveBeenCalledWith(256, 256, 2, 0, Math.PI * 2, true)
  })

  it.each([
    ["Point", [15, 15], "arc"],
    [
      "MultiPoint",
      [
        [10, 10],
        [20, 20],
      ],
      "arc",
    ],
    [
      "LineString",
      [
        [10, 10],
        [20, 20],
      ],
      "lineTo",
    ],
    [
      "MultiLineString",
      [
        [
          [10, 10],
          [20, 20],
        ],
      ],
      "lineTo",
    ],
    ["Polygon", [ring], "fill"],
    ["MultiPolygon", [[ring]], "fill"],
  ])("renders %s features produced by geojson-vt", (type, coordinates, operation) => {
    const layer = geojsonVt(collection({ type, coordinates }), {
      style: { color: "#123456", fillColor: "#abcdef" },
    })

    layer.createTile({ z: 0, x: 0, y: 0 })

    expect(context[operation]).toHaveBeenCalled()
    expect(context.strokeStyle).toBe("#123456")
    expect(context.fillStyle).toBe("#abcdef")
  })

  it("renders polygons with default styling when no style option is supplied", () => {
    const layer = geojsonVt(collection({ type: "Polygon", coordinates: [ring] }))

    expect(() => layer.createTile({ z: 0, x: 0, y: 0 })).not.toThrow()
    expect(context.fill).toHaveBeenCalledWith("evenodd")
    expect(context.strokeStyle).toBe("#03f")
    expect(context.fillStyle).toBe("#03f")
  })

  it("honors polygon fill rules", () => {
    const layer = geojsonVt(collection(), { style: { fillRule: "nonzero" } })

    layer.drawFeature(context, {
      type: 3,
      geometry: [
        [
          [0, 0],
          [160, 0],
          [160, 160],
          [0, 0],
        ],
      ],
    })

    expect(context.moveTo).toHaveBeenCalledWith(0, 0)
    expect(context.lineTo).toHaveBeenCalledWith(10, 10)
    expect(context.fill).toHaveBeenCalledExactlyOnceWith("nonzero")
  })

  it.each(["stroke", "fill"])("respects %s: false", (operation) => {
    const layer = geojsonVt(collection({ type: "Polygon", coordinates: [ring] }), {
      style: { [operation]: false },
    })

    layer.createTile({ z: 0, x: 0, y: 0 })

    expect(context[operation]).not.toHaveBeenCalled()
    expect(context[operation === "stroke" ? "fill" : "stroke"]).toHaveBeenCalledOnce()
  })

  it("applies independent stroke and fill colors, weights and opacity", () => {
    const layer = geojsonVt(collection())

    layer.setStyle(context, {
      weight: 2,
      color: "#f80",
      opacity: 0.5,
      fillColor: "#112233",
      fillOpacity: 0,
    })

    expect(context.lineWidth).toBe(2)
    expect(context.strokeStyle).toBe("rgba(255,136,0,0.5)")
    expect(context.fillStyle).toBe("rgba(17,34,51,0)")
  })

  it.each([
    ["#abc", 0.5, "rgba(170,187,204,0.5)"],
    ["#AABBCC", 1, "rgba(170,187,204,1)"],
    ["#123456", 0, "rgba(18,52,86,0)"],
    ["red", 0.5, "red"],
    ["rgb(1, 2, 3)", 0.5, "rgb(1, 2, 3)"],
    ["#abcdef", undefined, "#abcdef"],
  ])("converts %s at opacity %s", (color, opacity, expected) => {
    expect(geojsonVt(collection()).setOpacity(color, opacity)).toBe(expected)
  })
})
