// Keep the existing imperative GIS tools localized without recreating file inputs or map state.
const translations = {
  工具箱: "Toolbox",
  折叠工具箱: "Collapse toolbox",
  展开工具箱: "Expand toolbox",
  数据管理: "Data management",
  文件导入: "Import files",
  其他: "Other",
  "点击或拖拽 GeoJSON 文件": "Click or drop a GeoJSON file",
  "支持 .json, .geojson": "Supports .json, .geojson",
  点击或拖拽轻量格式文件: "Click or drop a data file",
  "支持 .csv, .wkt, .kml, .gpx": "Supports .csv, .wkt, .kml, .gpx",
  未选择文件: "No file selected",
  "选择文件 (可选)": "Choose file (optional)",
  选择文件: "Choose file",
  "点击或拖拽 CAD 文件": "Click or drop a CAD file",
  "支持 .dxf, .dwg": "Supports .dxf, .dwg",
  偏移X: "X offset",
  偏移Y: "Y offset",
  缩放: "Scale",
  导入到地图: "Import to map",
  导出数据: "Export data",
  包含分析结果: "Include analysis results",
  导出当前图层: "Export current layer",
  空间分析: "Spatial analysis",
  图层概览: "Layer overview",
  总数: "Total",
  点: "Points",
  线: "Lines",
  面: "Polygons",
  "bbox：暂无图层": "bbox: No layers yet",
  "缩放到 bbox": "Fit to bounds",
  面分析: "Polygon analysis",
  "暂无 Polygon": "No polygons yet",
  标注面中心点: "Mark centroids",
  清空分析结果: "Clear analysis",
  空间关系: "Spatial relationships",
  暂无可分析数据: "No data to analyze",
  "半径(m)": "Radius (m)",
  点在面内: "Point in polygon",
  半径判断: "Within radius",
  线交点: "Line intersections",
  几何处理: "Geometry tools",
  "容差(m)": "Tolerance (m)",
  方位角: "Bearing",
  "距离(m)": "Distance (m)",
  按点击点画圆: "Circle at clicked point",
  简化首条线: "Simplify first line",
  生成目标点: "Create destination",
  坐标工具: "Coordinate tools",
  坐标转换: "Coordinate transform",
  源坐标: "Source CRS",
  目标坐标: "Target CRS",
  应用范围: "Apply on",
  导入时: "Import",
  导出时: "Export",
  导入和导出: "Import and export",
  坐标拾取: "Coordinate picker",
  点击地图获取: "Click the map",
  高德: "Gaode",
  百度: "Baidu",
  绘制点: "Draw point",
  绘制线: "Draw line",
  绘制面: "Draw polygon",
  绘制矩形: "Draw rectangle",
  绘制圆: "Draw circle",
  删除: "Delete drawings",
  "请选择 GeoJSON 文件": "Please choose a GeoJSON file",
  "请选择 CSV、WKT、KML 或 GPX 文件": "Please choose a CSV, WKT, KML or GPX file",
  文件解析失败: "Could not parse the file",
  轻量格式解析失败: "Could not parse the data file",
  "不支持的文件格式，仅支持 .dxf 和 .dwg": "Unsupported format. Choose .dxf or .dwg",
  CAD加载失败: "Could not load CAD",
  "正在加载...": "Loading…",
  "请先选择 GeoJSON 文件": "Choose a GeoJSON file first",
  请先选择轻量格式文件: "Choose a data file first",
  "请选择 .shp 文件": "Choose a .shp file",
  "请先选择 CAD 文件": "Choose a CAD file first",
  无属性: "No properties",
  加载失败: "Could not load the file",
  没有可导出的数据: "No data to export",
  已导出: "exported",
  "暂无可缩放的 bbox": "No bounds to fit",
  "暂无可标注的 Polygon": "No polygons to label",
  面中心点: "Polygon centroid",
  "需要至少 1 个点和 1 个面": "At least one point and one polygon are required",
  在面内或边界上: "Inside or on the boundary",
  不在面内: "Outside the polygon",
  点面关系已计算: "Containment calculated",
  请先点击地图并导入可分析几何: "Click the map and import geometry first",
  "需要至少 2 条线": "At least two lines are required",
  前两条线没有交点: "The first two lines do not intersect",
  "线：前两条 LineString": "Lines: first two LineStrings",
  "交点数：": "Intersections: ",
  "首个交点：无": "First intersection: none",
  "首个交点：": "First intersection: ",
  请先点击地图选择中心点: "Click the map to choose a center",
  暂无可简化的线: "No line to simplify",
  请先点击地图选择起点: "Click the map to choose a start point",
  分析结果已清空: "Analysis cleared",
  "面数量：": "Polygons: ",
  "总面积：": "Total area: ",
  "首个中心：": "First centroid: ",
  "点击点：": "Clicked point: ",
  "需要点、线或面数据": "Add point, line or polygon data",
  "坐标单位²": "coordinate units²",
  分析结果: "Analysis result",
  圆形缓冲区: "Circular buffer",
  线简化: "Simplified line",
  目标点: "Destination",
  "中心：": "Center: ",
  "半径：": "Radius: ",
  "完整包含：": "Fully contained: ",
  "结果：": "Result: ",
  "点：": "Point: ",
  "面：": "Polygon: ",
  "已生成目标点：": "Created destination: ",
  "已加载 ": "Loaded ",
  "已导入 ": "Imported ",
  "已标注 ": "Marked ",
  "已生成 ": "Created ",
  " 个轻量格式要素": " data features",
  " 个要素": " features",
  " 个面中心点": " polygon centroids",
  " 个线交点": " intersections",
  " 圆形面": " circle",
  "半径 ": "Radius ",
  " 内完整包含 ": " fully contains ",
  " 个几何": " geometries",
  "线已从 ": "Line simplified from ",
  " 点简化到 ": " to ",
  " 点": " points",
  "要素 ": "Feature ",
}
const phrases = Object.keys(translations)
  .filter((key) => key.length > 1)
  .sort((a, b) => b.length - a.length)

export function translateLegacyText(value, locale) {
  if (locale !== "en") return value
  if (translations[value.trim()]) return value.replace(value.trim(), translations[value.trim()])
  let result = value
  for (const phrase of phrases) result = result.split(phrase).join(translations[phrase])
  return result.replaceAll("bbox：", "bbox: ")
}

export function localizeLegacy(root, initialLocale = "en") {
  let locale = initialLocale
  const originals = new WeakMap()
  const attributes = new WeakMap()
  const apply = () => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode
      if (node.parentElement?.closest("style, script")) continue
      const previous = originals.get(node)
      const original = previous?.translated === node.nodeValue ? previous.original : node.nodeValue
      const isFilename =
        node.parentElement?.closest(".file-name-display, .file-trigger") &&
        !translations[original.trim()]
      const translated = isFilename ? original : translateLegacyText(original, locale)
      originals.set(node, { original, translated })
      if (node.nodeValue !== translated) node.nodeValue = translated
    }
    for (const element of root.querySelectorAll("[title], [aria-label], [placeholder]")) {
      const records = attributes.get(element) || {}
      for (const name of ["title", "aria-label", "placeholder"]) {
        const value = element.getAttribute(name)
        if (value === null) continue
        const previous = records[name]
        const original = previous?.translated === value ? previous.original : value
        const translated = translateLegacyText(original, locale)
        records[name] = { original, translated }
        if (value !== translated) element.setAttribute(name, translated)
      }
      attributes.set(element, records)
    }
  }
  apply()
  const observer = new MutationObserver(apply)
  observer.observe(root, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["title", "aria-label", "placeholder"],
  })
  return {
    setLocale(value) {
      locale = value
      apply()
    },
    disconnect() {
      observer.disconnect()
    },
  }
}
