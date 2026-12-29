# leaflet.marker.highlight

> **Migrated to [wgis-kit](https://github.com/brandonxiang/wgis-kit). / 已迁移至 wgis-kit。**
>
> Source, examples, issues and pull requests are maintained in [`packages/leaflet-marker-highlight`](https://github.com/brandonxiang/wgis-kit/tree/master/packages/leaflet-marker-highlight).
> 源码、示例及后续维护已迁移至上述目录，请在 wgis-kit 提交 Issue 和 Pull Request。

Temporary, permanent and timed highlight effects for Leaflet markers, including custom DivIcon markers.

为 Leaflet Marker 提供临时、永久和定时高亮效果，支持自定义 DivIcon 图标。

## Compatibility / 兼容性

Supports Leaflet **1.9.4** and **2.0.0-beta.6**. Both versions run the same unit tests. The npm package name remains `leaflet.marker.highlight`.

支持 Leaflet **1.9.4** 与 **2.0.0-beta.6**，同一组单测会分别在两个版本运行。npm 包名仍为 `leaflet.marker.highlight`。

## Usage / 使用

Import the plugin once to extend Marker, and load its stylesheet. / 导入插件以扩展 Marker，并加载插件样式：

```js
import { Map, Marker } from "leaflet"
import "leaflet/dist/leaflet.css"
import "leaflet.marker.highlight"
import "leaflet.marker.highlight/style.css"

const map = new Map("map").setView([51.505, -0.09], 13)
const marker = new Marker([51.5, -0.09], { highlight: "temporary" }).addTo(map)

marker.enablePermanentHighlight()
marker.disablePermanentHighlight()
marker.enableTemporaryHighlight()
marker.disableTemporaryHighlight()
marker.showTimerHighlight("permanent", 2000)
```

`temporary` appears on hover; `permanent` stays visible. `enableDynamicHighlight(className)` and `disableDynamicHighlight(className)` toggle custom CSS classes. `showTimerHighlight(className, duration)` removes its class after the requested duration (12,000 ms by default).

`temporary` 在鼠标悬停时显示，`permanent` 持续显示。`enableDynamicHighlight(className)` 和 `disableDynamicHighlight(className)` 切换自定义 CSS 类；`showTimerHighlight(className, duration)` 在指定时间后移除该类，默认持续 12,000 毫秒。

The plugin preserves Leaflet's native marker initialization, accessibility and positioning. Removing a marker cleans up its highlight and timers; replacing its icon keeps a single highlight.

插件保留 Leaflet 原生的图标初始化、无障碍属性和定位逻辑。移除标记时清理高亮与定时器，更换图标后只保留一个高亮元素。

## Development and tests / 开发与测试

Run these commands from the **wgis-kit repository root**. / 在 **wgis-kit 仓库根目录**运行：

```sh
pnpm install
pnpm --filter leaflet.marker.highlight dev
pnpm --filter leaflet.marker.highlight build
pnpm --filter leaflet.marker.highlight test:run
pnpm --filter leaflet.marker.highlight test
```

`vp dev` serves `examples/`. `vp build` produces ESM, CommonJS, UMD and minified CSS in `dist/`, and synchronizes the browser assets to `examples/`. No separate CSS minifier is required.

`vp dev` 启动 `examples/` 示例；`vp build` 在 `dist/` 生成 ESM、CommonJS、UMD 及压缩 CSS，并将浏览器资源同步到 `examples/`，无需单独的 CSS 压缩工具。

Tests mount real Leaflet maps and markers in jsdom and cover initialization, highlight modes, timers, movement, icons, shadows, removal and icon replacement. Fake timers avoid real waits.

单测在 jsdom 中创建真实 Leaflet 地图与标记，覆盖初始化、高亮模式、定时器、移动、图标、阴影、移除及图标替换；使用虚拟定时器避免实际等待。

[Historical Chinese article / 历史中文文章](README_CN.md).

## License / 许可证

[MIT](../../LICENSE) © Brandon Xiang.
