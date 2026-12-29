# Leaflet.PictureMarker

> **Migrated to [wgis-kit](https://github.com/brandonxiang/wgis-kit). / 已迁移至 wgis-kit。**
>
> Source, examples, issues and pull requests are maintained in [`packages/leaflet-picture-marker`](https://github.com/brandonxiang/wgis-kit/tree/master/packages/leaflet-picture-marker).
> 源码、示例及后续维护已迁移至上述目录，请在 wgis-kit 提交 Issue 和 Pull Request。

Canvas picture markers for Leaflet. Each image is anchored at its bottom center and supports position updates and hit detection.

基于 Canvas 的 Leaflet 图片标记，以图片底部中心定位，支持坐标更新和点击命中检测。

## Compatibility / 兼容性

Supports Leaflet **1.9.4** and **2.0.0-beta.6**. Both versions run the same unit tests. The npm package name remains `leafletpicturemarker`.

支持 Leaflet **1.9.4** 与 **2.0.0-beta.6**，同一组单测会分别在两个版本运行。npm 包名仍为 `leafletpicturemarker`。

## Usage / 使用

Load Leaflet CSS and use an explicit Canvas renderer. Import the plugin's named exports instead of adding properties to the Leaflet ES module namespace.

加载 Leaflet 样式，并显式设置 Canvas 渲染器。通过插件的具名导出使用，无需修改 Leaflet 的 ES 模块命名空间。

```js
import { Canvas, Map, TileLayer } from "leaflet"
import "leaflet/dist/leaflet.css"
import { pictureMarker } from "leafletpicturemarker"

const map = new Map("map", { renderer: new Canvas() }).setView([37.77, -122.43], 5)
new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map)

const marker = pictureMarker([37.77, -122.43], { icon: "/marker.png" }).addTo(map)
marker.setLatLng([37.8, -122.4])
marker.on("click", () => console.log(marker.getLatLng()))
```

`PictureMarker` is also exported for `new PictureMarker(latlng, options)`. Images are cached per marker and redraw after loading. When using Leaflet's global browser build, `L.PictureMarker` and `L.pictureMarker` remain available after loading the UMD bundle.

也可使用导出的 `PictureMarker` 类创建实例。每个标记缓存一张图片，图片加载完成后自动重绘。使用 Leaflet 浏览器全局版本并加载 UMD 产物后，仍可使用 `L.PictureMarker` 和 `L.pictureMarker`。

## Development and tests / 开发与测试

Run these commands from the **wgis-kit repository root**. / 在 **wgis-kit 仓库根目录**运行：

```sh
pnpm install
pnpm --filter leafletpicturemarker dev
pnpm --filter leafletpicturemarker build
pnpm --filter leafletpicturemarker test:run
pnpm --filter leafletpicturemarker test
```

The development index links to single-marker and 1,000-marker examples. `vp build` produces ESM, CommonJS and UMD files in `dist/`; `vp test` uses Vitest and jsdom with real Leaflet classes and mocked image/canvas browser APIs.

开发首页包含单点及千点示例。`vp build` 在 `dist/` 生成 ESM、CommonJS 和 UMD 文件；`vp test` 使用 Vitest、jsdom 和真实 Leaflet 类，仅替换图片与 Canvas 等浏览器接口。

Tests cover coordinates, projection, bounds, hit detection, image loading, canvas drawing and offscreen culling.

单测覆盖坐标读写、投影、边界、点击命中、图片加载、Canvas 绘制及屏幕外裁剪。

## License / 许可证

[MIT](../../LICENSE) © Brandon Xiang.
