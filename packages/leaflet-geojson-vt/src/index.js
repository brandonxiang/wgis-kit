import { DomUtil, GridLayer } from "leaflet"
import geojsonvt from "geojson-vt"

/** A canvas grid layer backed by a geojson-vt index. */
export class GeojsonVt extends GridLayer {
  constructor(geojson, options) {
    super(options)
    this.tileIndex = geojsonvt(geojson, this.options)
  }

  createTile(coords) {
    const tile = DomUtil.create("canvas", "leaflet-tile")
    const size = this.getTileSize()
    tile.width = size.x
    tile.height = size.y
    const context = tile.getContext("2d")
    const features = this.tileIndex.getTile(coords.z, coords.x, coords.y)?.features || []
    for (const feature of features) this.drawFeature(context, feature)
    return tile
  }

  drawFeature(context, feature) {
    const style = this.options.style || {}
    const size = this.getTileSize()
    const extent = this.options.extent || 4096
    const scaleX = size.x / extent
    const scaleY = size.y / extent
    context.beginPath()
    this.setStyle(context, style)

    if (feature.type === 2 || feature.type === 3) {
      for (const ring of feature.geometry) {
        ring.forEach((point, index) => {
          if (index) context.lineTo(point[0] * scaleX, point[1] * scaleY)
          else context.moveTo(point[0] * scaleX, point[1] * scaleY)
        })
      }
    } else if (feature.type === 1) {
      for (const point of feature.geometry) {
        context.moveTo(point[0] * scaleX + 2, point[1] * scaleY)
        context.arc(point[0] * scaleX, point[1] * scaleY, 2, 0, Math.PI * 2, true)
      }
    }

    if (feature.type === 3 && style.fill !== false) context.fill(style.fillRule || "evenodd")
    if (style.stroke !== false) context.stroke()
  }

  setStyle(context, style) {
    context.lineWidth = style.weight ?? 5
    context.strokeStyle = this.setOpacity(style.color || "#03f", style.opacity)
    context.fillStyle = this.setOpacity(style.fillColor || "#03f", style.fillOpacity)
  }

  setOpacity(color = "#03f", opacity) {
    if (opacity === undefined || opacity === null || !/^#([\da-f]{3}|[\da-f]{6})$/i.test(color))
      return color
    const hex = color.length === 4 ? color.slice(1).replace(/./g, "$&$&") : color.slice(1)
    const channels = [0, 2, 4].map((index) => parseInt(hex.slice(index, index + 2), 16))
    return `rgba(${channels.join(",")},${opacity})`
  }
}

export function geojsonVt(geojson, options) {
  return new GeojsonVt(geojson, options)
}

if (globalThis.L && Object.isExtensible(globalThis.L)) {
  globalThis.L.GridLayer.GeoJSON = GeojsonVt
  if (globalThis.L.gridLayer) globalThis.L.gridLayer.geoJson = geojsonVt
  globalThis.L.geojsonVt = geojsonVt
}
