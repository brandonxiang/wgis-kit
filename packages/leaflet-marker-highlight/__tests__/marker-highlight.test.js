import * as L from "leaflet"
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vite-plus/test"

let map
let container

beforeAll(async () => {
  await import("../index.js")
})

beforeEach(() => {
  container = document.createElement("div")
  Object.defineProperties(container, { clientWidth: { value: 800 }, clientHeight: { value: 600 } })
  document.body.appendChild(container)
  map = new L.Map(container, {
    zoomAnimation: false,
    fadeAnimation: false,
    markerZoomAnimation: false,
  }).setView([51.5, -0.09], 13)
})

afterEach(() => {
  vi.useRealTimers()
  map.remove()
  container.remove()
  vi.restoreAllMocks()
})

function addMarker(options = {}) {
  return new L.Marker([51.5, -0.09], { icon: new L.DivIcon({ html: "marker" }), ...options }).addTo(
    map,
  )
}

function lights() {
  return map.getPane("markerPane").querySelectorAll(".light")
}

describe("Marker highlight", () => {
  it.each([undefined, "temporary", "permanent"])(
    "initializes the %s highlight mode",
    (highlight) => {
      addMarker({ highlight })

      expect(lights()).toHaveLength(1)
      const light = lights()[0]
      expect(light.querySelectorAll(".glow")).toHaveLength(1)
      expect(light.querySelectorAll(".flare")).toHaveLength(1)
      expect(light.classList.contains("temporary")).toBe(highlight === "temporary")
      expect(light.classList.contains("permanent")).toBe(highlight === "permanent")
    },
  )

  it.each([
    ["temporary", "enableTemporaryHighlight", "disableTemporaryHighlight"],
    ["permanent", "enablePermanentHighlight", "disablePermanentHighlight"],
  ])("enables and disables %s highlighting", (mode, enable, disable) => {
    const marker = addMarker()

    marker[enable]()
    expect(marker.options.highlight).toBe(mode)
    expect(lights()[0].classList.contains(mode)).toBe(true)

    marker[disable]()
    expect(marker.options.highlight).toBeUndefined()
    expect(lights()[0].classList.contains(mode)).toBe(false)
    expect(lights()[0].querySelector(".glow")).not.toBeNull()
  })

  it("adds and removes custom highlight classes", () => {
    const marker = addMarker()

    marker.enableDynamicHighlight("selected")
    expect(lights()[0].classList.contains("selected")).toBe(true)

    marker.disableDynamicHighlight("selected")
    expect(lights()[0].classList.contains("selected")).toBe(false)
  })

  it.each([undefined, 250])("removes a timed highlight after %s milliseconds", (duration) => {
    const marker = addMarker()
    vi.useFakeTimers()

    marker.showTimerHighlight("selected", duration)
    vi.advanceTimersByTime((duration ?? 12000) - 1)
    expect(lights()[0].classList.contains("selected")).toBe(true)

    vi.advanceTimersByTime(1)
    expect(lights()[0].classList.contains("selected")).toBe(false)
  })

  it("keeps the highlight aligned when moving a marker", () => {
    const marker = addMarker()
    const originalPosition = L.DomUtil.getPosition(lights()[0])

    marker.setLatLng([51.51, -0.12])

    expect(L.DomUtil.getPosition(lights()[0])).toEqual(L.DomUtil.getPosition(marker.getElement()))
    expect(L.DomUtil.getPosition(lights()[0])).not.toEqual(originalPosition)
  })

  it("preserves marker icon, shadow, title and keyboard positioning", () => {
    const marker = addMarker({
      icon: new L.Icon({
        iconUrl: "/marker.png",
        shadowUrl: "/shadow.png",
        iconSize: [20, 30],
        shadowSize: [30, 40],
      }),
      title: "Selected location",
      alt: "Location marker",
      zIndexOffset: 100,
    })

    marker.setLatLng([51.51, -0.12])

    expect(marker.getElement().title).toBe("Selected location")
    expect(marker.getElement().alt).toBe("Location marker")
    expect(marker.getElement().tabIndex).toBe(0)
    const shadow = map.getPane("shadowPane").querySelector("img")
    expect(shadow).not.toBeNull()
    expect(L.DomUtil.getPosition(shadow)).toEqual(L.DomUtil.getPosition(lights()[0]))
    expect(Number(marker.getElement().style.zIndex)).toBe(
      L.DomUtil.getPosition(lights()[0]).y + 100,
    )
  })

  it("removes the highlight along with its marker and recreates it when re-added", () => {
    const marker = addMarker({ highlight: "permanent" })
    const light = lights()[0]

    marker.remove()
    expect(lights()).toHaveLength(0)
    expect(light.isConnected).toBe(false)

    marker.addTo(map)
    expect(lights()).toHaveLength(1)
    expect(lights()[0].classList.contains("permanent")).toBe(true)
  })

  it("keeps a single highlight when replacing the marker icon", () => {
    const marker = addMarker({ highlight: "permanent" })
    const originalLight = lights()[0]

    marker.setIcon(new L.DivIcon({ html: "updated marker" }))
    marker.setIcon(new L.DivIcon({ html: "another marker" }))

    expect(lights()).toHaveLength(1)
    expect(originalLight.isConnected).toBe(false)
    expect(lights()[0].classList.contains("permanent")).toBe(true)
    expect(L.DomUtil.getPosition(lights()[0])).toEqual(L.DomUtil.getPosition(marker.getElement()))
  })

  it("switches highlight modes without leaving the previous mode active", () => {
    const marker = addMarker({ highlight: "permanent" })

    marker.enableTemporaryHighlight()
    expect(lights()[0].classList.contains("permanent")).toBe(false)
    expect(lights()[0].classList.contains("temporary")).toBe(true)

    marker.enablePermanentHighlight()
    expect(lights()[0].classList.contains("temporary")).toBe(false)
    expect(lights()[0].classList.contains("permanent")).toBe(true)
  })

  it("clears pending highlight timers when the marker is removed", () => {
    const marker = addMarker()
    vi.useFakeTimers()
    marker.showTimerHighlight("permanent", 2000)
    expect(vi.getTimerCount()).toBe(1)

    marker.remove()

    expect(vi.getTimerCount()).toBe(0)
    expect(lights()).toHaveLength(0)
  })

  it("keeps a highlight adjacent to its own marker after reusing an icon", () => {
    const first = addMarker({ highlight: "temporary" })
    addMarker()

    first.setIcon(first.options.icon)

    expect(first.getElement().nextElementSibling.classList.contains("light")).toBe(true)
    expect(first.getElement().nextElementSibling.classList.contains("temporary")).toBe(true)
    expect(lights()).toHaveLength(2)
  })
})
