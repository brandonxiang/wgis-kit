import { defineConfig } from "vite-plus"
import { fileURLToPath } from "node:url"
import { leafletTests } from "../../scripts/leaflet-tests.mjs"

const resolveFile = (path) => fileURLToPath(new URL(path, import.meta.url))
const filenames = {
  es: "leaflet-picture-marker.mjs",
  cjs: "leaflet-picture-marker.js",
  umd: "leaflet-picture-marker.min.js",
}

export default defineConfig({
  server: { port: 3000 },
  build: {
    lib: {
      entry: resolveFile("./src/Leaflet.PictureMarker.js"),
      name: "leafletPictureMarker",
      formats: ["es", "cjs", "umd"],
      fileName: (format) => filenames[format],
    },
    minify: true,
    rolldownOptions: {
      external: ["leaflet"],
      output: { globals: { leaflet: "L" } },
    },
  },
  test: leafletTests(resolveFile("."), import.meta.resolve("leaflet-v1")),
})
