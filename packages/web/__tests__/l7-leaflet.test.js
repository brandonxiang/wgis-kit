import { Map } from "leaflet"
import { Map as L7Map } from "@antv/l7-leaflet"
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test"

let map
let service
let host

beforeEach(() => {
  host = document.createElement("div")
  document.body.appendChild(host)
  map = new Map(host, { zoomAnimation: false }).setView([26.33, 114.78], 5)
  const Service = new L7Map({}).getServiceConstructor()
  service = new Service({ mapConfig: {}, globalConfigService: {}, coordinateSystemService: {} })
  service.map = map
})

afterEach(() => {
  map.remove()
  host.remove()
})

describe("L7 Leaflet 2 compatibility patch", () => {
  it("cleans up scene events without destroying a map owned by VueLeaflet", () => {
    service.config.mapInstance = map
    const handler = vi.fn()
    service.on("mousemove", handler)

    service.destroy()
    map.fire("pointermove")

    expect(handler).not.toHaveBeenCalled()
    expect(map.getCenter()).toMatchObject({ lat: 26.33, lng: 114.78 })
    expect(map.getContainer()).toBe(host)
  })
  it.each([
    ["mousedown", "pointerdown"],
    ["mouseup", "pointerup"],
    ["mousemove", "pointermove"],
    ["mouseover", "pointerover"],
    ["mouseout", "pointerout"],
  ])("subscribes and unsubscribes %s handlers using %s", (legacyEvent, pointerEvent) => {
    const handler = vi.fn()
    service.on(legacyEvent, handler)
    map.fire(pointerEvent, { latlng: map.getCenter() })
    expect(handler).toHaveBeenCalledOnce()

    service.off(legacyEvent, handler)
    map.fire(pointerEvent, { latlng: map.getCenter() })
    expect(handler).toHaveBeenCalledOnce()
  })

  it("creates and transforms an overlay using the Leaflet 2 DOM APIs", () => {
    const overlay = service.getOverlayContainer()

    expect(overlay.parentElement).toBe(map.getPane("overlayPane"))
    expect(() => service.updateTransform(map.getCenter(), map.getZoom())).not.toThrow()
    expect(overlay.style.transform).toContain("translate3d")
  })
})
