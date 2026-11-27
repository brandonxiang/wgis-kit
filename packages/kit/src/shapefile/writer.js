import { download, zip } from "@mapbox/shp-write"

/**
 * 将 GeoJSON 导出为 SHP 并下载
 * @param {import('geojson').FeatureCollection} geojson
 * @param {string} [filename='export'] - 文件名
 */
export function downloadShapefile(geojson, filename = "export") {
  download(geojson, {
    folder: filename,
    outputType: "blob",
    compression: "DEFLATE",
  })
}

/**
 * 将 GeoJSON 导出为 SHP Blob
 * @param {import('geojson').FeatureCollection} geojson
 * @returns {Promise<Blob>}
 */
export async function writeShapefileToBlob(geojson) {
  return /** @type {Promise<Blob>} */ (zip(geojson, { outputType: "blob", compression: "DEFLATE" }))
}
