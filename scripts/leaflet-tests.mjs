import { fileURLToPath } from "node:url"

export function leafletTests(root, legacyEntry) {
  return {
    root,
    environment: "jsdom",
    include: ["__tests__/**/*.test.js"],
    setupFiles: [fileURLToPath(new URL("./leaflet-test-setup.js", import.meta.url))],
    projects: [
      { extends: true, test: { name: "leaflet-2" } },
      {
        extends: true,
        resolve: { alias: [{ find: /^leaflet$/, replacement: fileURLToPath(legacyEntry) }] },
        test: { name: "leaflet-1" },
      },
    ],
  }
}
