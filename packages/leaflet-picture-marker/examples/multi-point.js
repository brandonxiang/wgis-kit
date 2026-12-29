import { Canvas, Map, TileLayer } from "leaflet"
import "leaflet/dist/leaflet.css"
import { pictureMarker } from "../src/Leaflet.PictureMarker.js"

const map = new Map("map", { renderer: new Canvas() }).setView([37.77, -122.43], 5)
new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map)

const icon = new URL("./test.png", import.meta.url).href
for (let index = 0; index < 1000; index++) {
  pictureMarker([37.77 + Math.random() * 10 - 5, -122.43 + Math.random() * 10 - 5], { icon }).addTo(
    map,
  )
}
