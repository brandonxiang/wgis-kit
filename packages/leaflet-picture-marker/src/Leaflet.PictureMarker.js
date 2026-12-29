import { Bounds, Canvas, LatLng, Path, Util } from "leaflet"

const DEFAULT_ICON = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="25" height="41" viewBox="0 0 25 41"><path fill="#3388ff" stroke="#fff" d="M12.5 40S1 23 1 13a11.5 11.5 0 0 1 23 0c0 10-11.5 27-11.5 27Z"/><circle cx="12.5" cy="13" r="4" fill="#fff"/></svg>')}`

function toLatLng(value) {
  if (value instanceof LatLng) return value
  if (Array.isArray(value)) return new LatLng(...value)
  return new LatLng(value.lat, value.lng ?? value.lon, value.alt)
}

/** A canvas image anchored at its bottom center. Supports Leaflet 1.9 and 2.0. */
export class PictureMarker extends Path {
  constructor(latlng, options) {
    super(options)
    Util.setOptions(this, {
      draggable: false,
      fill: false,
      stroke: false,
      icon: DEFAULT_ICON,
      ...options,
    })
    this._latlng = toLatLng(latlng)
    this._icon = this.options.icon
    this._image = new Image()
    this._image.onload = () => this.redraw()
    this._image.src = this._icon
  }

  setLatLng(latlng) {
    this._latlng = toLatLng(latlng)
    return this.redraw()
  }

  getLatLng() {
    return this._latlng
  }

  _project() {
    this._point = this._map.latLngToLayerPoint(this._latlng)
    this._updateBounds()
  }

  _updateBounds() {
    this._width = this._image.naturalWidth || this._image.width
    this._height = this._image.naturalHeight || this._image.height
    const tolerance = this._clickTolerance()
    this._pxBounds = new Bounds(
      this._point.subtract([this._width / 2 + tolerance, this._height + tolerance]),
      this._point.add([this._width / 2 + tolerance, tolerance]),
    )
  }

  _update() {
    if (this._map) this._updatePath()
  }

  _updatePath() {
    this._renderer._updatePicMarker(this)
  }

  _empty() {
    return !this._width || !this._height || !this._renderer._bounds.intersects(this._pxBounds)
  }

  _containsPoint(point) {
    return this._pxBounds.contains(point)
  }
}

export function pictureMarker(latlng, options) {
  return new PictureMarker(latlng, options)
}

Canvas.prototype._updatePicMarker = function (layer) {
  if (!this._drawing || layer._empty() || !layer._image.complete) return
  const point = layer._point
  this._ctx.drawImage(layer._image, point.x - layer._width / 2, point.y - layer._height)
}

// Keep the factory available when loaded after Leaflet's browser global build.
if (globalThis.L && Object.isExtensible(globalThis.L)) {
  globalThis.L.PictureMarker = PictureMarker
  globalThis.L.pictureMarker = pictureMarker
}
