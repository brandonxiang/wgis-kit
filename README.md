# wgis-kit

WebGIS utilities for coordinate conversion, spatial analysis, file conversion and Leaflet map visualization.

WebGIS 工具集合，提供坐标转换、空间分析、文件转换及 Leaflet 地图可视化。

[Online demo / 在线演示](https://brandonxiang.github.io/wgis-kit/) · [MIT License / MIT 许可证](LICENSE)

## Features / 功能

- **Coordinate tools / 坐标工具**: convert between WGS84, GCJ-02 and BD-09; pick all three coordinate types on the map. / 三种坐标系互转，点击地图获取坐标。
- **Spatial analysis / 空间分析**: geometry intersections, point-in-polygon, distance, area, centroid, radius checks and simplification. / 交点、点面关系、距离、面积、中心点、半径判断及简化。
- **File I/O / 文件读写**: GeoJSON, SHP, CAD and lightweight formats. / 支持 GeoJSON、SHP、CAD 等格式的导入和转换。
- **Map visualization / 地图可视化**: switch raster basemaps, load local data, draw and analyze geometry. / 底图切换、本地数据加载、绘制及分析。
- **Leaflet plugins / Leaflet 插件**: canvas picture markers, GeoJSON vector tiles and marker highlights. / Canvas 图片标记、GeoJSON 矢量瓦片及标记高亮。

## Quick start / 快速开始

```sh
pnpm install
pnpm dev
pnpm build
pnpm build:plugins
pnpm test
pnpm lint
```

`pnpm dev` and `pnpm build` target the Web application. `pnpm build:plugins` builds all three Leaflet plugins. `pnpm test` runs the core, plugin and Web regression tests once; CI runs the same command.

`pnpm dev` 与 `pnpm build` 分别启动和构建 Web 应用；`pnpm build:plugins` 构建三个 Leaflet 插件；`pnpm test` 一次运行核心库、插件及 Web 回归测试，CI 使用相同命令。

## Workspace / 项目结构

| Directory / 目录                                                         | Package / 包名             | Purpose / 用途                                                         |
| ------------------------------------------------------------------------ | -------------------------- | ---------------------------------------------------------------------- |
| [`packages/kit`](packages/kit)                                           | `@wgis/kit`                | Coordinate and geometry utilities, file I/O / 坐标、几何工具及文件读写 |
| [`packages/web`](packages/web)                                           | `@wgis/web`                | VueLeaflet map application / VueLeaflet 地图应用                       |
| [`packages/leaflet-picture-marker`](packages/leaflet-picture-marker)     | `leafletpicturemarker`     | Canvas picture markers / Canvas 图片标记                               |
| [`packages/leaflet-geojson-vt`](packages/leaflet-geojson-vt)             | `leaflet-geojson`          | GeoJSON vector tiles / GeoJSON 矢量瓦片                                |
| [`packages/leaflet-marker-highlight`](packages/leaflet-marker-highlight) | `leaflet.marker.highlight` | Marker highlight effects / 标记高亮                                    |

## Core library / 核心库

### Coordinate conversion / 坐标转换

```js
import { wgs84togcj02, gcj02towgs84, gcj02tobd09, bd09togcj02 } from "@wgis/kit"

const gcj02 = wgs84togcj02(114.785156, 26.332807)
const wgs84 = gcj02towgs84(...gcj02)
const bd09 = gcj02tobd09(...gcj02)
const restoredGcj02 = bd09togcj02(...bd09)
```

| System / 坐标系 | Typical use / 常见用途                      |
| --------------- | ------------------------------------------- |
| WGS84           | GPS and international maps / GPS 与国际地图 |
| GCJ-02          | Gaode and Tencent maps / 高德、腾讯地图     |
| BD-09           | Baidu maps / 百度地图                       |

### GeoJSON utilities / GeoJSON 工具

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

- `linestringsIntersect`: LineString intersections / 线交点。
- `pointInPolygon`, `pointInMultiPolygon`: containment including holes / 点面关系，支持孔洞。
- `drawCircle`, `destinationPoint`: geometry from a center or bearing / 按中心点画圆，按方位角生成目标点。
- `pointDistance`, `geometryWithinRadius`: spherical distance and radius checks / 球面距离及半径判断。
- `area`, `centroid`, `rectangleCentroid`: area and centers / 面积及中心点。
- `simplify`: Ramer–Douglas–Peucker point simplification / 点数组简化。

## Website and playground / 官网与在线体验

The Web entry is a bilingual introduction site, with English and dark mode as the defaults. Language and theme controls remember the visitor's preference in the browser. Open `/#/demo` for the interactive map, or use a package card to jump directly to its plugin demo. Hash routing works on static hosts such as GitHub Pages.

Web 默认展示中英双语官网，首次访问使用英文和暗黑模式；语言与主题偏好会在浏览器中记忆。访问 `/#/demo` 进入交互地图，也可通过官网的工具包卡片直接打开对应插件。采用 Hash 路由，兼容 GitHub Pages 等静态托管。

- **Plugin studio / 插件工作室**: toggle picture markers, GeoJSON vector tiles and marker highlights; change marker counts, sample density and highlight modes; trigger timed highlights. / 切换三个插件，调整标记数量、示例密度与高亮模式，体验定时高亮。
- **GIS tools / GIS 工具**: retain file import/export, drawing, coordinate conversion and spatial analysis. Imported data also becomes available to the three plugins. / 保留文件导入导出、绘制、坐标转换与空间分析，导入的数据可直接交给三个插件展示。
- **Map controls / 地图控制**: switch basemaps, reset the view and inspect coordinates. The default OpenStreetMap basemap requires no API key and adapts visually to the selected theme. / 切换底图、重置视图并查看坐标；默认 OpenStreetMap 底图无需 API Key，随主题切换显示风格。

Vite uses workspace source aliases for the three plugins, so `pnpm dev`, `pnpm build` and tests work from a clean checkout without separately generating plugin bundles. The map and its WebGL drawing tools load only when entering the demo route.

Vite 直接引用三个插件的 workspace 源码，干净检出后即可运行 `pnpm dev`、`pnpm build` 和测试，无需预先构建插件。地图与 WebGL 绘制工具仅在进入 Demo 路由后加载。

## Leaflet versions and tooling / Leaflet 版本与工具链

The Web application uses **vueleaflet 4.0.0-beta.2**, **Vue 3.6.0-rc.17** and **Leaflet 2.0.0-beta.6**, the current npm beta. The workspace catalog pins Leaflet; an override keeps VueLeaflet's nested dependency on the same version. A pnpm patch adapts the existing L7 bridge's removed DOM helpers and mouse events to Leaflet 2 APIs.

Web 应用使用 **vueleaflet 4.0.0-beta.2**、**Vue 3.6.0-rc.17** 与当前 npm beta **Leaflet 2.0.0-beta.6**。workspace catalog 统一固定 Leaflet 版本，override 保证 VueLeaflet 内部使用同一版本；通过 pnpm 补丁将现有 L7 桥接层的旧 DOM 工具和鼠标事件适配至 Leaflet 2 接口。

All three plugins support Leaflet **1.9.4** and **2.0.0-beta.6**. Each plugin runs the same Vitest suite against both versions, using real Leaflet classes in jsdom. Development, builds, CSS minification and tests use **Vite+ (`vp`)**.

三个插件均支持 Leaflet **1.9.4** 与 **2.0.0-beta.6**，同一组 Vitest 测试分别在两个版本运行，使用 jsdom 和真实 Leaflet 类。开发、构建、CSS 压缩及测试统一使用 **Vite+ (`vp`)**。

```sh
# Run one example at a time; each uses port 3000.
# 每次启动一个插件示例，默认端口均为 3000。
pnpm --filter leafletpicturemarker dev
pnpm --filter leaflet-geojson dev
pnpm --filter leaflet.marker.highlight dev

# Run a single package's tests; omit :run for watch mode.
# 运行单个包的测试；去掉 :run 则进入监听模式。
pnpm --filter leafletpicturemarker test:run
pnpm --filter leaflet-geojson test:run
pnpm --filter leaflet.marker.highlight test:run
pnpm --filter @wgis/web test:run
```

See each package README for bilingual usage examples, API details and build outputs.

各插件 README 包含中英文使用示例、接口说明和构建产物说明。

## Migration / 仓库迁移

Source and examples were imported directly into this monorepo, retaining the npm package names. All packages share the root MIT license and pnpm lockfile; no Git submodule initialization is needed.

原仓库源码和示例已直接迁入本仓库，保留 npm 包名，所有包统一使用根目录的 MIT 许可证和 pnpm 锁文件，无需初始化 Git submodule。

| Original repository / 原仓库                                                         | Imported commit / 导入提交 | New directory / 新目录              |
| ------------------------------------------------------------------------------------ | -------------------------- | ----------------------------------- |
| [Leaflet.PictureMarker](https://github.com/brandonxiang/Leaflet.PictureMarker)       | `ee6a18a`                  | `packages/leaflet-picture-marker`   |
| [leaflet-geojson-vt](https://github.com/brandonxiang/leaflet-geojson-vt)             | `038f20f`                  | `packages/leaflet-geojson-vt`       |
| [leaflet.marker.highlight](https://github.com/brandonxiang/leaflet.marker.highlight) | `b874e9b`                  | `packages/leaflet-marker-highlight` |

## License / 许可证

[MIT](LICENSE) © Brandon Xiang. All packages share this root license. / 所有包统一使用根目录的许可证。
