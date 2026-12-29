import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite-plus"
import { fileURLToPath } from "node:url"

const workspaceFile = (path) => fileURLToPath(new URL(path, import.meta.url))

/** @type { import("vite").UserConfig} */
export default defineConfig({
  base: "./",
  plugins: [vue()],
  resolve: {
    // Serve workspace source so clean checkouts and local edits work without a separate build.
    alias: [
      {
        find: /^leafletpicturemarker$/,
        replacement: workspaceFile("../leaflet-picture-marker/src/Leaflet.PictureMarker.js"),
      },
      {
        find: /^leaflet-geojson$/,
        replacement: workspaceFile("../leaflet-geojson-vt/src/index.js"),
      },
      {
        find: /^leaflet\.marker\.highlight\/style\.css$/,
        replacement: workspaceFile("../leaflet-marker-highlight/index.css"),
      },
      {
        find: /^leaflet\.marker\.highlight$/,
        replacement: workspaceFile("../leaflet-marker-highlight/index.js"),
      },
    ],
  },
  test: {
    environment: "jsdom",
    include: ["__tests__/**/*.test.js"],
    setupFiles: ["../../scripts/leaflet-test-setup.js"],
  },
})
