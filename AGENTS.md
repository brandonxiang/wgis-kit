# AGENTS.md - Coding Agent Instructions for wgis-kit

## Project Overview

wgis-kit is a WebGIS toolkit monorepo focused on coordinate transformation and map visualization.
Built with pnpm workspaces, it contains five packages:

- `@wgis/kit` - Core library for coordinate conversion and shapefile I/O
- `@wgis/web` - Leaflet-based web application for map visualization
- `leafletpicturemarker` - Canvas picture markers, in `packages/leaflet-picture-marker`
- `leaflet-geojson` - GeoJSON vector tiles, in `packages/leaflet-geojson-vt`
- `leaflet.marker.highlight` - Marker highlight effects, in `packages/leaflet-marker-highlight`

## Project Structure

```
wgis-kit/
├── packages/
│   ├── kit/                    # Core library
│   │   ├── src/
│   │   │   ├── index.js        # Main exports
│   │   │   ├── utils/          # Coordinate transforms
│   │   │   └── shapefile/      # SHP read/write
│   │   └── types/              # TypeScript declarations
│   ├── web/                    # Web application
│   │   ├── src/
│   │   │   ├── index.js        # App entry
│   │   │   ├── components/     # UI components
│   │   │   ├── config.js       # Leaflet config
│   │   │   └── background-layer.js  # Tile layers
│   │   └── demo-data/          # Sample GeoJSON/SHP files
│   ├── leaflet-picture-marker/    # Canvas picture marker plugin
│   ├── leaflet-geojson-vt/        # GeoJSON vector tile plugin
│   └── leaflet-marker-highlight/  # Marker highlight plugin
├── package.json                # Root workspace config
└── pnpm-lock.yaml
```

## Build/Dev Commands

```bash
# Install dependencies
pnpm install

# Start development server (web app)
pnpm dev

# Build for production
pnpm build

# Build all three imported Leaflet plugins with Vite+
pnpm build:plugins

# Run all unit and integration tests once
pnpm test

# Generate TypeScript declarations for @wgis/kit
pnpm --filter @wgis/kit run tsd

# Lint all source files
pnpm lint

# Format all source files
pnpm format

# Fix linting issues automatically
pnpm lint:fix

# Fix formatting issues automatically
pnpm format:fix
```

## Package-specific Commands

```bash
# Run commands in specific package
pnpm --filter @wgis/kit <command>
pnpm --filter @wgis/web <command>
```

## Testing

- Use Vitest through `vite-plus/test` and `vp test`.
- Place tests in `__tests__/` directories or `*.test.js` files.
- `pnpm test` runs all package suites once; CI uses the same command.
- Each Leaflet plugin tests both 1.9.4 and the workspace catalog's 2.0 beta via `scripts/leaflet-tests.mjs`.
- Use real Leaflet classes in jsdom; mock browser image/canvas APIs when needed.
- Use `vp dev` and `vp build` for plugin development and library builds.

## Leaflet Compatibility

- The workspace catalog pins Leaflet 2.0.0-beta.6; plugins also support Leaflet 1.9.4.
- Use named or namespace imports, native classes and constructors instead of removed factories or `Class.extend`.
- Use `Util.setOptions` / `Util.stamp` and native DOM `classList` / `remove()`.
- Do not mutate Leaflet ES module namespaces; export plugin classes and factory functions.
- Web uses vueleaflet 4.0.0-beta.2 and its required Vue 3.6 prerelease. Preserve a single shared Vue instance.
- `patches/@antv__l7-leaflet@1.0.2.patch` adapts the L7 bridge to Leaflet 2 DOM and pointer events.

## License

- Keep a single `LICENSE` at the repository root; do not add package-level license files.
- Package README license links should point to `../../LICENSE`.

## Web Frontend

- `src/router.js` uses Vue Router hash history: `/` for the introduction site and `/demo` for the lazy-loaded playground.
- Keep all website and playground controls bilingual. Preferences default to English and dark mode and persist through `src/preferences.js`.
- `src/demo-layers.js` connects the three workspace plugins to real Leaflet layers; Vite aliases these packages to workspace source for development, builds and tests.
- Use `toRaw` when retrieving native map instances from the VueLeaflet provider. Do not pass Vue proxies into imperative Leaflet or L7 APIs.
- Destroy the L7 scene before removing its DOM container. The L7 patch preserves maps owned by VueLeaflet during scene cleanup.
- `src/legacy-i18n.js` localizes the existing imperative GIS toolbox without recreating file inputs or resetting user data.

## Code Style Guidelines

### Language & Module System

- **JavaScript (ES Modules)** - All source files use `.js` extension with ESM
- **TypeScript declarations** - Manual `.d.ts` files in `types/` directory
- Target: ESNext

### Imports

```javascript
// External packages first
import { open } from "shapefile"

// Internal imports (relative paths with .js extension optional)
import { L } from "./config"
import { wgs84togcj02, gcj02tobd09 } from "@wgis/kit"

// Named exports preferred over default exports
export { functionA, functionB }
```

### Naming Conventions

| Type      | Convention               | Example                               |
| --------- | ------------------------ | ------------------------------------- |
| Functions | camelCase                | `readShapefile`, `wgs84togcj02`       |
| Constants | UPPER_SNAKE or camelCase | `TRANSFORM_TYPES`, `x_PI`             |
| Files     | kebab-case               | `coord-transform.js`, `file-panel.js` |
| Classes   | PascalCase               | `L.TileLayer`                         |

### Coordinate Function Naming

Follow the pattern: `{source}to{target}`

- `wgs84togcj02` - WGS84 to GCJ-02
- `gcj02tobd09` - GCJ-02 to BD-09
- `bd09togcj02` - BD-09 to GCJ-02

### Variable Declarations

```javascript
// Prefer const for immutable values
const PI = 3.1415926535897932384626
const features = []

// Use let only when reassignment is needed
let dlat = transformlat(lng - 105.0, lat - 35.0)
```

### Function Style

```javascript
// Named function expressions for exports
const functionName = function functionName(param1, param2) {
  // implementation
}

// Or async functions with export
export async function readShapefile(shpBuffer, dbfBuffer) {
  // implementation
}
```

### Documentation (JSDoc)

```javascript
/**
 * Brief description of the function
 * @param {Type} paramName - Parameter description
 * @param {Type} [optionalParam] - Optional parameter
 * @returns {ReturnType} Return value description
 */
```

### Error Handling

```javascript
// Throw descriptive errors
if (!transformFn) {
  throw new Error(`Unknown transform: ${transform}`)
}

// Use try-catch in async operations
try {
  const geojson = await readShapefileFromFiles(shpFile, dbfFile)
} catch (err) {
  console.error(err)
  status.textContent = `加载失败: ${err.message}`
}
```

### TypeScript Declarations

Place in `packages/kit/types/` mirroring `src/` structure:

```typescript
// types/shapefile/reader.d.ts
import type { FeatureCollection } from "geojson"

export function readShapefile(
  shpBuffer: ArrayBuffer,
  dbfBuffer?: ArrayBuffer,
): Promise<FeatureCollection>
```

### Formatting

- 2-space indentation
- No semicolons at end of statements (in some files) - be consistent with existing file
- Single quotes for strings
- Trailing commas in multi-line arrays/objects

## Dependencies

### @wgis/kit

- `shapefile` - Read SHP files
- `@mapbox/shp-write` - Write SHP files

### @wgis/web

- `leaflet` - Map rendering
- `vite` - Build tool
- `@wgis/kit` - Workspace dependency

## Important Patterns

### Coordinate Systems

| Code   | Name              | Usage                  |
| ------ | ----------------- | ---------------------- |
| WGS84  | GPS coordinates   | International standard |
| GCJ-02 | Mars coordinates  | Gaode, Tencent maps    |
| BD-09  | Baidu coordinates | Baidu maps             |

### GeoJSON Handling

Always return proper FeatureCollection structure:

```javascript
return {
    type: 'FeatureCollection',
    features: [...]
}
```

### Leaflet Integration

Access Leaflet via config:

```javascript
import { L } from "./config"

// Use L.DomUtil, L.DomEvent for DOM operations
L.DomEvent.disableClickPropagation(container)
```

## Common Tasks

### Adding a new coordinate transform

1. Add function in `packages/kit/src/utils/coord-transform.js`
2. Export from `packages/kit/src/index.js`
3. Add type declaration in `packages/kit/types/utils/coord-transform.d.ts`
4. Update `TRANSFORM_TYPES` in `geojson-transform.js` if applicable

### Adding a new tile layer

1. Add in `packages/web/src/background-layer.js`
2. Export and add to layer control in `packages/web/src/index.js`
