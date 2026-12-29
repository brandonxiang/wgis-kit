import * as L from "leaflet"
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test"

const images = []
let PictureMarker
let pictureMarker

class TestImage {
  width = 40
  height = 60
  complete = false

  constructor() {
    images.push(this)
  }
}

beforeAll(async () => {
  vi.stubGlobal("L", { ...L })
  const plugin = await import("../src/Leaflet.PictureMarker.js")
  PictureMarker = plugin.PictureMarker
  pictureMarker = plugin.pictureMarker
})

beforeEach(() => {
  images.length = 0
  vi.stubGlobal("Image", TestImage)
})

afterEach(() => vi.restoreAllMocks())
afterAll(() => vi.unstubAllGlobals())

function projectMarker() {
  const marker = pictureMarker([10, 20], { icon: "/marker.png" })
  L.Util.stamp(marker)
  marker._renderer = new L.Canvas({ tolerance: 3 })
  marker._renderer._bounds = new L.Bounds([0, 0], [300, 300])
  marker._map = { latLngToLayerPoint: vi.fn(() => new L.Point(100, 200)) }
  marker._project()
  return marker
}

describe("PictureMarker", () => {
  it("registers a Leaflet path with the supplied position and options", () => {
    const marker = pictureMarker([10, 20], { icon: "/custom.png", interactive: false })

    expect(marker).toBeInstanceOf(PictureMarker)
    expect(marker).toBeInstanceOf(L.Path)
    expect(marker.getLatLng()).toEqual(new L.LatLng(10, 20))
    expect(marker.options).toMatchObject({
      icon: "/custom.png",
      interactive: false,
      fill: false,
      stroke: false,
    })
  })

  it("updates its position and requests a redraw", () => {
    const marker = pictureMarker([10, 20])
    const redraw = vi.spyOn(marker, "redraw")

    marker.setLatLng({ lat: 30, lng: 40 })

    expect(marker.getLatLng()).toEqual(new L.LatLng(30, 40))
    expect(redraw).toHaveBeenCalledOnce()
  })

  it("projects the position and includes image size and click tolerance in its bounds", () => {
    const marker = projectMarker()

    expect(marker._map.latLngToLayerPoint).toHaveBeenCalledWith(new L.LatLng(10, 20))
    expect(marker._pxBounds.min).toEqual(new L.Point(77, 137))
    expect(marker._pxBounds.max).toEqual(new L.Point(123, 203))
    expect(images[0].src).toBe("/marker.png")
  })

  it.each([
    [[100, 170], true],
    [[77, 137], true],
    [[123, 203], true],
    [[76, 170], false],
    [[124, 170], false],
    [[100, 136], false],
    [[100, 204], false],
  ])("hit-tests %j against the image bounds", (point, expected) => {
    expect(projectMarker()._containsPoint(new L.Point(...point))).toBe(expected)
  })

  it("culls an image outside the renderer bounds", () => {
    const marker = projectMarker()
    expect(marker._empty()).toBe(false)

    marker._renderer._bounds = new L.Bounds([400, 400], [500, 500])
    expect(marker._empty()).toBe(true)
  })

  it("only updates the canvas while attached to a map", () => {
    const marker = pictureMarker([10, 20])
    marker._renderer = { _updatePicMarker: vi.fn() }

    marker._update()
    expect(marker._renderer._updatePicMarker).not.toHaveBeenCalled()

    marker._map = {}
    marker._update()
    expect(marker._renderer._updatePicMarker).toHaveBeenCalledExactlyOnceWith(marker)
  })

  it("draws the loaded image with its bottom center anchored at the projected point", () => {
    const marker = projectMarker()
    const renderer = marker._renderer
    renderer._ctx = { drawImage: vi.fn() }
    renderer._drawing = true

    renderer._updatePicMarker(marker)
    const image = images.at(-1)
    expect(renderer._ctx.drawImage).not.toHaveBeenCalled()

    renderer._drawing = false
    image.complete = true
    image.onload()
    renderer._drawing = true
    renderer._updatePicMarker(marker)

    expect(renderer._ctx.drawImage).toHaveBeenCalledExactlyOnceWith(image, 80, 140)
    expect(images).toHaveLength(1)
  })

  it("does not allocate or draw an image outside the visible bounds", () => {
    const marker = projectMarker()
    const renderer = marker._renderer
    renderer._bounds = new L.Bounds([400, 400], [500, 500])
    renderer._ctx = { drawImage: vi.fn() }
    const imageCount = images.length

    renderer._updatePicMarker(marker)

    expect(images).toHaveLength(imageCount)
    expect(renderer._ctx.drawImage).not.toHaveBeenCalled()
  })

  it("redraws and refreshes hit bounds after an initially unloaded image finishes loading", () => {
    const marker = projectMarker()
    const image = images[0]
    image.width = 0
    image.height = 0
    marker._project()
    expect(marker._empty()).toBe(true)
    const redraw = vi.spyOn(marker, "redraw")

    image.width = 40
    image.height = 60
    image.complete = true
    image.onload()

    expect(redraw).toHaveBeenCalledOnce()
    expect(marker._containsPoint(new L.Point(100, 170))).toBe(true)
    expect(marker._empty()).toBe(false)
  })
})
