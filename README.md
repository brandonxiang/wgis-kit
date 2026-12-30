# wgis-kit

English | [Chinese](README.CN.md)

WebGIS utilities for coordinate conversion, spatial analysis, file conversion and Leaflet map visualization.

[Website](https://brandonxiang.github.io/wgis-kit/) · [Playground](https://brandonxiang.github.io/wgis-kit/#/demo) · [MIT License](LICENSE)

## Features

- **Coordinate tools**: convert between WGS84, GCJ-02 and BD-09; pick all three coordinate types on the map.
- **Spatial analysis**: geometry intersections, point-in-polygon, distance, area, centroid, radius checks and simplification.
- **File I/O**: GeoJSON, SHP, CAD and lightweight formats.
- **Map visualization**: switch raster basemaps, load local data, draw and analyze geometry.
- **Leaflet plugins**: canvas picture markers, GeoJSON vector tiles and marker highlights.

## Quick start

```sh
pnpm install
pnpm dev
pnpm build
pnpm build:plugins
pnpm test
pnpm lint
```

`pnpm dev` and `pnpm build` target the Web application. `pnpm build:plugins` builds all three Leaflet plugins. `pnpm test` runs the core, plugin and Web regression tests once; CI runs the same command.

## Workspace

| Directory                                                                | Package                    | Purpose                                     |
| ------------------------------------------------------------------------ | -------------------------- | ------------------------------------------- |
| [`packages/kit`](packages/kit)                                           | `@wgis/kit`                | Coordinate and geometry utilities, file I/O |
| [`packages/web`](packages/web)                                           | `@wgis/web`                | VueLeaflet map application                  |
| [`packages/leaflet-picture-marker`](packages/leaflet-picture-marker)     | `leafletpicturemarker`     | Canvas picture markers                      |
| [`packages/leaflet-geojson-vt`](packages/leaflet-geojson-vt)             | `leaflet-geojson`          | GeoJSON vector tiles                        |
| [`packages/leaflet-marker-highlight`](packages/leaflet-marker-highlight) | `leaflet.marker.highlight` | Marker highlight effects                    |

## Core library

### Coordinate conversion

```js
import { wgs84togcj02, gcj02towgs84, gcj02tobd09, bd09togcj02 } from "@wgis/kit"

const gcj02 = wgs84togcj02(114.785156, 26.332807)
const wgs84 = gcj02towgs84(...gcj02)
const bd09 = gcj02tobd09(...gcj02)
const restoredGcj02 = bd09togcj02(...bd09)
```

| System | Typical use                |
| ------ | -------------------------- |
| WGS84  | GPS and international maps |
| GCJ-02 | Gaode and Tencent maps     |
| BD-09  | Baidu maps                 |

### GeoJSON utilities

```js
import { area, centroid, pointInPolygon } from "@wgis/kit"

const polygon = {
  type: "Polygon",
  coordinates: [
    [
      [0, 0],
      [10, 0],
      [10, 10],
      [0, 10],
      [0, 0],
    ],
  ],
}

console.log(pointInPolygon({ type: "Point", coordinates: [5, 5] }, polygon))
console.log(area(polygon))
console.log(centroid(polygon))
```

- `linestringsIntersect`: LineString intersections.
- `pointInPolygon`, `pointInMultiPolygon`: containment including holes.
- `drawCircle`, `destinationPoint`: geometry from a center or bearing.
- `pointDistance`, `geometryWithinRadius`: spherical distance and radius checks.
- `area`, `centroid`, `rectangleCentroid`: area and centers.
- `simplify`: Ramer–Douglas–Peucker point simplification.

## Website and playground

The Web entry is a bilingual introduction site, with English and dark mode as the defaults. Language and theme controls remember the visitor's preference in the browser. Open `/#/demo` for the interactive map, or use a package card to jump directly to its plugin demo. Hash routing works on static hosts such as GitHub Pages.

- **Plugin studio**: toggle picture markers, GeoJSON vector tiles and marker highlights; change marker counts, sample density and highlight modes; trigger timed highlights.
- **GIS tools**: retain file import/export, drawing, coordinate conversion and spatial analysis. Imported data also becomes available to the three plugins.
- **Map controls**: switch basemaps, reset the view and inspect coordinates. The default OpenStreetMap basemap requires no API key and adapts visually to the selected theme.

Vite uses workspace source aliases for the three plugins, so `pnpm dev`, `pnpm build` and tests work from a clean checkout without separately generating plugin bundles. The map and its WebGL drawing tools load only when entering the demo route.

## Leaflet versions and tooling

The Web application uses **vueleaflet 4.0.0-beta.2**, **Vue 3.6.0-rc.17** and **Leaflet 2.0.0-beta.6**. The workspace catalog pins Leaflet; an override keeps VueLeaflet's nested dependency on the same version. A pnpm patch adapts the existing L7 bridge's removed DOM helpers and mouse events to Leaflet 2 APIs.

All three plugins support Leaflet **1.9.4** and **2.0.0-beta.6**. Each plugin runs the same Vitest suite against both versions, using real Leaflet classes in jsdom. Development, builds, CSS minification and tests use **Vite+ (`vp`)**.

```sh
# Run one example at a time; each uses port 3000.
pnpm --filter leafletpicturemarker dev
pnpm --filter leaflet-geojson dev
pnpm --filter leaflet.marker.highlight dev

# Run a single package's tests; omit :run for watch mode.
pnpm --filter leafletpicturemarker test:run
pnpm --filter leaflet-geojson test:run
pnpm --filter leaflet.marker.highlight test:run
pnpm --filter @wgis/web test:run
```

See each package README for bilingual usage examples, API details and build outputs.

## Migration

Source and examples were imported directly into this monorepo, retaining the npm package names. All packages share the root MIT license and pnpm lockfile; no Git submodule initialization is needed.

| Original repository                                                                  | Imported commit | New directory                       |
| ------------------------------------------------------------------------------------ | --------------- | ----------------------------------- |
| [Leaflet.PictureMarker](https://github.com/brandonxiang/Leaflet.PictureMarker)       | `ee6a18a`       | `packages/leaflet-picture-marker`   |
| [leaflet-geojson-vt](https://github.com/brandonxiang/leaflet-geojson-vt)             | `038f20f`       | `packages/leaflet-geojson-vt`       |
| [leaflet.marker.highlight](https://github.com/brandonxiang/leaflet.marker.highlight) | `b874e9b`       | `packages/leaflet-marker-highlight` |

## License

[MIT](LICENSE) © Brandon Xiang. All packages share this root license.
