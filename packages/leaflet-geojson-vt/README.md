# leaflet-geojson-vt

> **Migrated to [wgis-kit](https://github.com/brandonxiang/wgis-kit). / 已迁移至 wgis-kit。**
>
> Source, examples, issues and pull requests are maintained in [`packages/leaflet-geojson-vt`](https://github.com/brandonxiang/wgis-kit/tree/master/packages/leaflet-geojson-vt).
> 源码、示例及后续维护已迁移至上述目录，请在 wgis-kit 提交 Issue 和 Pull Request。

A Leaflet canvas grid layer backed by [geojson-vt](https://github.com/mapbox/geojson-vt), inspired by [geojson-vt-leaflet](https://github.com/handygeospatial/geojson-vt-leaflet). This is the original project; [iamtekson/leaflet-geojson-vt](https://github.com/iamtekson/leaflet-geojson-vt) is a fork.

基于 geojson-vt 的 Leaflet Canvas 网格图层，灵感来自 geojson-vt-leaflet。本项目为原始实现，iamtekson/leaflet-geojson-vt 是其分支。

## Compatibility / 兼容性

Supports Leaflet **1.9.4** and **2.0.0-beta.6**. Both versions run the same unit tests. The npm package name remains `leaflet-geojson`.

支持 Leaflet **1.9.4** 与 **2.0.0-beta.6**，同一组单测会分别在两个版本运行。npm 包名仍为 `leaflet-geojson`。

## Usage / 使用

```js
import { Map } from "leaflet"
import "leaflet/dist/leaflet.css"
import { geojsonVt } from "leaflet-geojson"

const map = new Map("map").setView([22.59, 114.05], 14)
const data = { type: "FeatureCollection", features: [] }
const layer = geojsonVt(data, {
  maxZoom: 16,
  tolerance: 3,
  extent: 4096,
  tileSize: 256,
  style: {
    color: "#F2FF00",
    weight: 2,
    opacity: 0.5,
    fillColor: "#1EB300",
    fillOpacity: 0.5,
    fillRule: "evenodd",
  },
}).addTo(map)
```

`GeojsonVt` is also exported for `new GeojsonVt(data, options)`. Options combine [geojson-vt options](https://github.com/mapbox/geojson-vt#options), Leaflet GridLayer options and a `style` object. Point, MultiPoint, LineString, MultiLineString, Polygon and MultiPolygon are supported. Set `stroke: false` or `fill: false` in `style` to disable either operation.

也可通过导出的 `GeojsonVt` 类创建实例。配置包含 geojson-vt 参数、Leaflet GridLayer 参数及 `style` 样式对象。支持点、多点、线、多线、面和多面；在 `style` 中设置 `stroke: false` 或 `fill: false` 可分别禁用描边或填充。

With Leaflet's browser global build, the UMD bundle registers `L.geojsonVt`; Leaflet 1 also retains `L.gridLayer.geoJson`.

使用 Leaflet 浏览器全局版本时，UMD 产物注册 `L.geojsonVt`；Leaflet 1 还保留 `L.gridLayer.geoJson`。

## Development and tests / 开发与测试

Run these commands from the **wgis-kit repository root**. / 在 **wgis-kit 仓库根目录**运行：

```sh
pnpm install
pnpm --filter leaflet-geojson dev
pnpm --filter leaflet-geojson build
pnpm --filter leaflet-geojson test:run
pnpm --filter leaflet-geojson test
```

`vp dev` serves `example/`. `vp build` produces ESM, CommonJS and UMD bundles in `dist/` and updates the example's browser bundle. `vp test` uses Vitest, jsdom, real Leaflet classes and a real geojson-vt index; only the Canvas context is mocked.

`vp dev` 启动 `example/` 示例；`vp build` 在 `dist/` 生成 ESM、CommonJS、UMD 产物并同步示例的浏览器产物；`vp test` 使用 Vitest、jsdom、真实 Leaflet 类和 geojson-vt 索引，仅替换 Canvas 上下文。

Tests cover all supported geometry types, empty tiles, custom tile size and extent, default styles, fill rules, disabled fill/stroke and opacity including zero.

单测覆盖所有支持的几何类型、空瓦片、自定义尺寸与 extent、默认样式、填充规则、禁用描边/填充，以及包括零值在内的透明度。

## History and license / 历史与许可证

[Changelog / 更新日志](doc/changelog.md). The historical Leaflet 0.7 implementation is on the [leaflet0.7.7 branch](https://github.com/brandonxiang/leaflet-geojson-vt/tree/leaflet0.7.7).

历史 Leaflet 0.7 实现保留在上述分支中。

[MIT](../../LICENSE) © Brandon Xiang.
