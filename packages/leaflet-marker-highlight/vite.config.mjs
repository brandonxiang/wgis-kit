import { copyFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite-plus"
import { leafletTests } from "../../scripts/leaflet-tests.mjs"

const packageRoot = fileURLToPath(new URL(".", import.meta.url))
const resolveFile = (path) => fileURLToPath(new URL(path, import.meta.url))
const filenames = {
  es: "leaflet-marker-highlight.mjs",
  cjs: "leaflet-marker-highlight.js",
  umd: "leaflet-marker-highlight.min.js",
}

export default defineConfig({
  root: resolveFile("./examples"),
  server: { port: 3000 },
  build: {
    outDir: resolveFile("./dist"),
    emptyOutDir: true,
    minify: true,
    cssMinify: true,
    lib: {
      entry: resolveFile("./index.js"),
      name: "leafletMarkerHighlight",
      formats: ["es", "cjs", "umd"],
      fileName: (format) => filenames[format],
      cssFileName: "leaflet-marker-highlight",
    },
    rolldownOptions: {
      external: ["leaflet"],
      output: { globals: { leaflet: "L" } },
    },
  },
  plugins: [
    {
      name: "sync-example-bundle",
      apply: "build",
      closeBundle() {
        for (const filename of [
          "leaflet-marker-highlight.min.js",
          "leaflet-marker-highlight.css",
        ]) {
          copyFileSync(resolveFile(`./dist/${filename}`), resolveFile(`./examples/${filename}`))
        }
      },
    },
  ],
  test: leafletTests(packageRoot, import.meta.resolve("leaflet-v1")),
})
