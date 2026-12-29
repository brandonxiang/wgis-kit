import { DomUtil, Marker } from "leaflet"
import "./index.css"

const installed = Symbol.for("wgis.marker-highlight.installed")

if (!Marker.prototype[installed]) {
  const initIcon = Marker.prototype._initIcon
  const setPos = Marker.prototype._setPos
  const removeIcon = Marker.prototype._removeIcon

  Object.assign(Marker.prototype, {
    _initIcon() {
      initIcon.call(this)
      this._removeHighlight()
      this._light = DomUtil.create("div", "leaflet-marker-icon light")
      this._light.classList.add(
        this._icon.classList.contains("leaflet-zoom-animated")
          ? "leaflet-zoom-animated"
          : "leaflet-zoom-hide",
      )
      this._light.setAttribute("aria-hidden", "true")
      DomUtil.create("span", "glow", this._light)
      DomUtil.create("span", "flare", this._light)
      if (["temporary", "permanent"].includes(this.options.highlight)) {
        this._light.classList.add(this.options.highlight)
      }
      this._icon.after(this._light)
    },

    _setPos(position) {
      setPos.call(this, position)
      if (this._light) DomUtil.setPosition(this._light, position)
    },

    _removeIcon() {
      this._removeHighlight()
      removeIcon.call(this)
    },

    _removeHighlight() {
      this._light?.remove()
      delete this._light
      for (const timer of this._highlightTimers || []) clearTimeout(timer)
      this._highlightTimers?.clear()
    },

    enableTemporaryHighlight() {
      this.disablePermanentHighlight()
      this.options.highlight = "temporary"
      this._light?.classList.add("temporary")
      return this
    },

    disableTemporaryHighlight() {
      if (this.options.highlight === "temporary") delete this.options.highlight
      this._light?.classList.remove("temporary")
      return this
    },

    enablePermanentHighlight() {
      this.disableTemporaryHighlight()
      this.options.highlight = "permanent"
      this._light?.classList.add("permanent")
      return this
    },

    disablePermanentHighlight() {
      if (this.options.highlight === "permanent") delete this.options.highlight
      this._light?.classList.remove("permanent")
      return this
    },

    enableDynamicHighlight(value) {
      this.disableTemporaryHighlight()
      this.disablePermanentHighlight()
      this._light?.classList.add(value)
      return this
    },

    disableDynamicHighlight(value) {
      this._light?.classList.remove(value)
      return this
    },

    showTimerHighlight(value, time = 12000) {
      this.enableDynamicHighlight(value)
      this._highlightTimers ||= new Set()
      const timer = setTimeout(() => {
        this.disableDynamicHighlight(value)
        this._highlightTimers.delete(timer)
      }, time)
      this._highlightTimers.add(timer)
      return this
    },
  })

  Object.defineProperty(Marker.prototype, installed, { value: true })
}
