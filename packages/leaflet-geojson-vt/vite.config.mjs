import { copyFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite-plus"
import { leafletTests } from "../../scripts/leaflet-tests.mjs"

const packageRoot = fileURLToPath(new URL(".", import.meta.url))
const resolveFile = (path) => fileURLToPath(new URL(path, import.meta.url))
const filenames = {
  es: "leaflet-geojson-vt.mjs",
  cjs: "leaflet-geojson-vt.js",
  umd: "leaflet-geojson-vt.min.js",
}

export default defineConfig({
  root: resolveFile("./example"),
  server: { port: 3000 },
  build: {
    outDir: resolveFile("./dist"),
    emptyOutDir: true,
    minify: true,
    lib: {
      entry: resolveFile("./src/index.js"),
      name: "leafletGeojsonVt",
      formats: ["es", "cjs", "umd"],
      fileName: (format) => filenames[format],
    },
    rolldownOptions: {
      external: ["leaflet", "geojson-vt"],
      output: { globals: { leaflet: "L", "geojson-vt": "geojsonvt" } },
    },
  },
  plugins: [
    {
      name: "sync-example-bundle",
      apply: "build",
      closeBundle() {
        copyFileSync(
          resolveFile("./dist/leaflet-geojson-vt.min.js"),
          resolveFile("./example/leaflet-geojson-vt.min.js"),
        )
      },
    },
  ],
  test: leafletTests(packageRoot, import.meta.resolve("leaflet-v1")),
})
