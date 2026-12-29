import { Map, TileLayer } from "leaflet"
import { createApp, defineComponent, h, inject, isProxy, nextTick, ref, toRaw } from "vue"
import { LMap, LTileLayer, MAP_PROVIDE, getMapInjectKey } from "vueleaflet"
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test"
import MapTools from "../src/components/MapTools.vue"

vi.mock("../src/draw-tool", () => ({
  createDrawTool: () => ({ container: document.createElement("div"), destroy: vi.fn() }),
}))
vi.mock("../src/components/tool-panel", () => ({
  createToolPanel: () => document.createElement("div"),
}))

let app
let host
let provider

beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(800)
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(600)
  host = document.createElement("div")
  document.body.appendChild(host)
})

afterEach(() => {
  app?.unmount()
  host.remove()
  vi.restoreAllMocks()
})

async function mountMap(url, onReady) {
  const probe = defineComponent({
    setup() {
      provider = inject(MAP_PROVIDE)
      return () => null
    },
  })
  app = createApp({
    setup() {
      return () =>
        h(
          LMap,
          { id: "integration-map", options: { center: [26.33, 114.78], zoom: 5 } },
          {
            default: () => [
              h(LTileLayer, { urlTemplate: url.value }),
              h(probe),
              ...(onReady ? [h(MapTools, { mapId: "integration-map", onReady })] : []),
            ],
          },
        )
    },
  })
  app.mount(host)
  const key = getMapInjectKey("integration-map")
  await vi.waitFor(() => expect(provider.getMap(key)).toBeInstanceOf(Map))
  await nextTick()
  return provider.getMap(key)
}

describe("VueLeaflet 4 and Leaflet 2 integration", () => {
  it("passes an unproxied native map to imperative plugins and GIS tools", async () => {
    const onReady = vi.fn()
    const provided = await mountMap(ref("https://example.com/tiles/{z}/{x}/{y}.png"), onReady)
    await vi.waitFor(() => expect(onReady).toHaveBeenCalledOnce())
    expect(isProxy(onReady.mock.calls[0][0])).toBe(false)
    expect(onReady.mock.calls[0][0]).toBe(toRaw(provided))
  })
  it("provides the native map and mounts a tile layer", async () => {
    const map = await mountMap(ref("https://example.com/tiles/{z}/{x}/{y}.png"))
    const tiles = []
    map.eachLayer((layer) => {
      if (layer instanceof TileLayer) tiles.push(layer)
    })

    expect(map.getZoom()).toBe(5)
    expect(map.getCenter().lat).toBeCloseTo(26.33)
    expect(map.getCenter().lng).toBeCloseTo(114.78)
    expect(tiles).toHaveLength(1)
    expect(tiles[0].getTileUrl({ x: 1, y: 2, z: 5 })).toBe("https://example.com/tiles/5/1/2.png")
  })

  it("updates tile URLs reactively and removes the provided map on unmount", async () => {
    const url = ref("https://example.com/first/{z}/{x}/{y}.png")
    const map = await mountMap(url)
    let tileLayer
    map.eachLayer((layer) => {
      if (layer instanceof TileLayer) tileLayer = layer
    })

    url.value = "https://example.com/second/{z}/{x}/{y}.png"
    await nextTick()
    expect(tileLayer.getTileUrl({ x: 1, y: 2, z: 5 })).toBe("https://example.com/second/5/1/2.png")

    app.unmount()
    app = null
    expect(provider.getMap(getMapInjectKey("integration-map"))).toBeNull()
  })
})
