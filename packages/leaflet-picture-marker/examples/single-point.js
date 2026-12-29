import { Canvas, Map, TileLayer } from "leaflet"
import "leaflet/dist/leaflet.css"
import { pictureMarker } from "../src/Leaflet.PictureMarker.js"

const map = new Map("map", { renderer: new Canvas() }).setView([37.77, -122.43], 5)
new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map)

pictureMarker([45.51, -122.68], { icon: new URL("./test.png", import.meta.url).href }).addTo(map)
